'use strict';

const arcade = document.querySelector('#arcade');
const tabs = Array.from(arcade.querySelectorAll('[data-game]'));
const completeGame = index => arcade.dispatchEvent(new CustomEvent('arcade-complete', { detail: index }));
const games = Array.from(arcade.querySelectorAll('[data-panel]'));
function selectGame(index) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    games[i].hidden = i !== index;
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectGame(i));
  tab.addEventListener('keydown', (event) => {
    const n = tabs.length;
    const target = { ArrowRight: (i+1)%n, ArrowLeft: (i+n-1)%n, Home: 0, End: n-1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectGame(target);
    tabs[target].focus();
  });
});

const memorySymbols = [
  ['🧤','mitten'], ['🛷','sled'], ['🦊','fox'],
  ['⛄','snowman'], ['☕','hot chocolate'], ['🎿','skis'],
];
const cards = document.querySelector('#memory-grid');
const memoryStatus = document.querySelector('#memory-status');
let deck, revealed, matched, tries, memoryTimer;
function shuffled(items) {
  const copy = items.slice();
  for (let i=copy.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}
function paintCard(i) {
  const button = cards.children[i];
  const open = revealed.includes(i) || matched.has(i);
  const [symbol,name] = memorySymbols[deck[i]];
  button.textContent = open ? symbol : '❄';
  button.setAttribute('aria-label', 'Card '+(i+1)+': '+(open ? name+(matched.has(i)?', matched':'') : 'face down'));
  button.dataset.state = matched.has(i)?'matched':open?'up':'down';
  button.setAttribute('aria-disabled', String(matched.has(i)||revealed.includes(i)));
}
function flipCard(i) {
  if (revealed.length === 2 || revealed.includes(i) || matched.has(i)) return;
  revealed.push(i);
  paintCard(i);
  const name = memorySymbols[deck[i]][1];
  if (revealed.length === 1) {
    memoryStatus.textContent = 'You found '+name+'. Turn over another card.';
    return;
  }
  tries++;
  const [a,b] = revealed;
  if (deck[a] === deck[b]) {
    matched.add(a); matched.add(b);
    revealed = [];
    paintCard(a); paintCard(b);
    memoryStatus.textContent = matched.size === deck.length
      ? 'All six pairs found in '+tries+' turns!'
      : 'A pair of '+name+' cards! '+matched.size/2+' of 6 pairs found.';
    if (matched.size === deck.length) completeGame(0);
  } else {
    memoryStatus.textContent = name+' and '+memorySymbols[deck[a]][1]+'. Not a match.';
    memoryTimer = setTimeout(() => {
      revealed = [];
      paintCard(a); paintCard(b);
      memoryStatus.textContent = 'Try another pair. '+matched.size/2+' of 6 pairs found.';
    },1100);
  }
}
function resetMemory() {
  clearTimeout(memoryTimer);
  deck = shuffled(memorySymbols.flatMap((_,i)=>[i,i]));
  revealed = [];
  matched = new Set();
  tries = 0;
  cards.replaceChildren(...deck.map((_,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click',()=>flipCard(i));
    return button;
  }));
  deck.forEach((_,i)=>paintCard(i));
  memoryStatus.textContent = 'Find the six matching pairs.';
}
document.querySelector('#memory-reset').addEventListener('click',resetMemory);
resetMemory();

const chessBoard = document.querySelector('#chess-board');
const chessPieces = { f6:'♔',g6:'♕',h8:'♚' };
for (let row=0; row<8; row++) {
  for (let col=0; col<8; col++) {
    const square = document.createElement('span');
    const coordinate = 'abcdefgh'[col]+(8-row);
    square.className = 'square '+((row+col)%2?'dark':'light');
    square.textContent = chessPieces[coordinate] || '';
    if (col === 0 || row === 7) {
      if(col===0) square.dataset.rank=String(8-row);
      if(row===7) square.dataset.file='abcdefgh'[col];
    }
    if (coordinate === 'h8') square.classList.add('defender');
    chessBoard.append(square);
  }
}
const chessFeedback = document.querySelector('#chess-status');
document.querySelectorAll('[data-chess]').forEach(button => button.addEventListener('click',()=>{
  const move = button.dataset.chess;
  chessFeedback.textContent = {
    h6:'Check, but it isn’t mate. The black king can escape to g8.',
    e8:'Check, but it isn’t mate. The black king can escape to h7.',
    g7:'Checkmate! Your queen covers h8, h7, and g8. Your king on f6 protects the queen on g7.',
  }[move];
  if (move === 'g7') completeGame(1);
}));

const dilemmas = [
  ['Have a pet penguin that can do your homework','Have a pet reindeer that insists on marking your homework'],
  ['Wear skis to school for a week','Wear enormous fluffy slippers in every PE lesson'],
  ['Drink hot chocolate that tells terrible jokes','Eat a gingerbread cookie that rates your dancing'],
  ['Have a snowball that always comes back to you','Build a snowman that keeps challenging you to races'],
  ['Run a market stall selling invisible hats','Run a market stall selling mittens that clap by themselves'],
  ['Speak only in snowman noises for a day','Have dramatic sleigh bells play every time you enter a room'],
  ['Get to school in a sled drawn by one giant hamster','Get to school on a tiny train run by twelve penguins'],
  ['Have snow instead of hair for a week','Sneeze one tiny ice cube every morning'],
];
let dilemma = 0;
const dilemmaOptions = Array.from(document.querySelectorAll('[data-dilemma]'));
const dilemmaStatus = document.querySelector('#dilemma-status');
function showDilemma(){
  dilemmaOptions.forEach((button,i)=>{
    button.textContent = dilemmas[dilemma][i];
    button.setAttribute('aria-pressed','false');
  });
  document.querySelector('#dilemma-number').textContent = 'Question '+(dilemma+1)+' of '+dilemmas.length;
  dilemmaStatus.textContent = 'Pick a side, then give your team one reason.';
}
dilemmaOptions.forEach(button => button.addEventListener('click',()=>{
  dilemmaOptions.forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
  dilemmaStatus.textContent = 'You picked: '+button.textContent+'. Defend it in ten seconds!';
  completeGame(2);
}));
document.querySelector('#dilemma-next').addEventListener('click',()=>{
  dilemma=(dilemma+1)%dilemmas.length;
  showDilemma();
  dilemmaOptions[0].focus();
});
showDilemma();

const rows=6, cols=7;
const preference=[3,2,4,1,5,0,6];
function freeRow(board,col) {
  for(let row=rows-1;row>=0;row--) if(board[row][col]===0) return row;
  return -1;
}
function findFour(board,row,col,player) {
  for(const [dy,dx] of [[0,1],[1,0],[1,1],[1,-1]]) {
    const sequence=[[row,col]];
    for(const direction of [-1,1]) {
      let y=row+direction*dy, x=col+direction*dx;
      while(y>=0&&y<rows&&x>=0&&x<cols&&board[y][x]===player) {
        sequence.push([y,x]);
        y+=direction*dy; x+=direction*dx;
      }
    }
    if(sequence.length>=4) return sequence;
  }
  return [];
}
function winningDrop(board,col,player) {
  const row=freeRow(board,col);
  if(row<0) return false;
  board[row][col]=player;
  const won=Boolean(findFour(board,row,col,player).length);
  board[row][col]=0;
  return won;
}
function computerColumn(board) {
  const legal=preference.filter(col=>freeRow(board,col)>=0);
  const win=legal.find(col=>winningDrop(board,col,2));
  if(win!==undefined) return win;
  const block=legal.find(col=>winningDrop(board,col,1));
  if(block!==undefined) return block;
  // Avoid setting up an immediate win for the next player when possible.
  return legal.find(col=>{
    const row=freeRow(board,col);
    board[row][col]=2;
    const unsafe=legal.some(reply=>winningDrop(board,reply,1));
    board[row][col]=0;
    return !unsafe;
  }) ?? legal[0];
}

const fourBoard=document.querySelector('#four-board');
const fourButtons=document.querySelector('#four-columns');
const fourStatus=document.querySelector('#four-status');
let board,ended,computerTurn,fourTimer,winningCells;
const discs = Array.from({length:rows*cols},()=>{
  const slot=document.createElement('span');
  slot.className='disc';
  return slot;
});
fourBoard.append(...discs);
const columns=Array.from({length:cols},(_,i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.textContent=String(i+1);
  button.addEventListener('click',()=>yourMove(i));
  fourButtons.append(button);
  return button;
});
function paintBoard() {
  discs.forEach((disc,i)=>{
    const y=Math.floor(i/cols), x=i%cols;
    disc.dataset.piece=board[y][x];
    disc.classList.toggle('winner',winningCells.some(([wy,wx])=>wy===y&&wx===x));
  });
  columns.forEach((button,col)=>{
    const stack=board.map(row=>row[col]).filter(Boolean).map(piece=>piece===1?'you':'computer').reverse();
    button.setAttribute('aria-label','Column '+(col+1)+': '+(stack.length ? stack.join(', ')+' from bottom' : 'empty'));
    button.setAttribute('aria-disabled',String(ended||computerTurn||freeRow(board,col)<0));
  });
}
function drop(col,player) {
  const row=freeRow(board,col);
  board[row][col]=player;
  winningCells=findFour(board,row,col,player);
  ended=winningCells.length>0 || board[0].every(Boolean);
  if(ended) fourStatus.textContent=winningCells.length
    ? (player===1?'Four in a row! You win.':'Four in a row for the computer. Try a rematch!')
    : 'Draw! The board is full.';
  if (ended) completeGame(3);
}
function yourMove(col) {
  if(ended||computerTurn||freeRow(board,col)<0) return;
  drop(col,1);
  if(ended) { paintBoard(); return; }
  computerTurn=true;
  fourStatus.textContent='Computer is choosing a column…';
  paintBoard();
  fourTimer=setTimeout(()=>{
    const col=computerColumn(board);
    drop(col,2);
    computerTurn=false;
    if(!ended) fourStatus.textContent='Computer played column '+(col+1)+'. Your turn.';
    paintBoard();
  },300);
}
function resetFour() {
  clearTimeout(fourTimer);
  board=Array.from({length:rows},()=>Array(cols).fill(0));
  ended=false;
  computerTurn=false;
  winningCells=[];
  fourStatus.textContent='Your turn. Choose a column.';
  paintBoard();
}
document.querySelector('#four-reset').addEventListener('click',resetFour);
resetFour();
