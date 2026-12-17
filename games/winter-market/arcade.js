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

let memorySymbols = [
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
const winterCards = memorySymbols;
const marketCards = [['🍎','apple'],['🥕','carrot'],['🍞','bread'],['🧀','cheese'],['🫐','berries'],['🌽','corn']];
document.querySelector('#memory-theme').addEventListener('change', event => {
  memorySymbols = event.target.value === 'market' ? marketCards : winterCards;
  resetMemory();
});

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
    const open = preference.filter(c => freeRow(board,c)>=0);
    const col = document.querySelector('#four-mode').value === 'easy'
      ? open[Math.floor(Math.random()*open.length)] : computerColumn(board);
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

const rpsMoves = Array.from(document.querySelectorAll('[data-rps]'));
const rpsLabels = ['rock', 'paper', 'scissors'];
const rpsStatus = document.querySelector('#rps-status');
let rpsTurns, rpsStudent, rpsComputer;
function resetRps() {
  rpsTurns = rpsStudent = rpsComputer = 0;
  rpsMoves.forEach(button => { button.disabled = false; });
  rpsStatus.textContent = 'Turn 1 of 3: choose rock, paper, or scissors.';
}
rpsMoves.forEach(button => button.addEventListener('click', () => {
  if (rpsTurns >= 3) return;
  const student = Number(button.dataset.rps);
  const computer = Math.floor(Math.random()*3);
  const outcome = (student-computer+3)%3;
  rpsTurns++;
  rpsStudent += Number(outcome === 1);
  rpsComputer += Number(outcome === 2);
  const result = ['Tie.', 'You won this turn.', 'The computer won this turn.'][outcome];
  rpsStatus.textContent = 'Turn '+rpsTurns+' of 3: computer chose '+rpsLabels[computer]+'. '+result+
    (rpsTurns === 3 ? ' Round finished: you '+rpsStudent+', computer '+rpsComputer+'.' : ' Pick again.');
  if (rpsTurns === 3) {
    rpsMoves.forEach(move => { move.disabled = true; });
    completeGame(4);
  }
}));
document.querySelector('#rps-reset').addEventListener('click', resetRps);
resetRps();

const ticGrid = document.querySelector('#tic-grid');
const ticStatus = document.querySelector('#tic-status');
const ticLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let ticBoard, ticOver;
const ticCells = Array.from({length:9}, (_,i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.addEventListener('click', () => playTic(i));
  ticGrid.append(button);
  return button;
});
function resetTic() {
  ticBoard = Array(9).fill('');
  ticOver = false;
  ticStatus.textContent = 'Your turn: choose an empty square.';
  paintTic();
}
function paintTic() {
  ticCells.forEach((button, i) => {
    button.textContent = ticBoard[i] || '·';
    button.setAttribute('aria-label', 'Row '+(Math.floor(i/3)+1)+', column '+(i%3+1)+': '+(ticBoard[i] || 'empty'));
    button.setAttribute('aria-disabled', String(ticOver || Boolean(ticBoard[i])));
  });
}
function ticWon(mark) {
  return ticLines.some(line => line.every(i => ticBoard[i] === mark));
}
function ticOpportunity(mark) {
  for (const line of ticLines) {
    const blanks = line.filter(i => !ticBoard[i]);
    if (blanks.length === 1 && line.filter(i => ticBoard[i] === mark).length === 2) return blanks[0];
  }
}
function ticCheck(mark) {
  if (!ticWon(mark) && ticBoard.includes('')) return false;
  ticOver = true;
  ticStatus.textContent = ticWon(mark) ? (mark === 'X' ? 'You win!' : 'The computer wins!') : 'The board is full: a draw!';
  paintTic();
  completeGame(5);
  return true;
}
function playTic(i) {
  if (ticOver || ticBoard[i]) return;
  ticBoard[i] = 'X';
  if (ticCheck('X')) return;
  const computer = ticOpportunity('O') ?? ticOpportunity('X') ?? [4,0,2,6,8,1,3,5,7].find(j => !ticBoard[j]);
  ticBoard[computer] = 'O';
  if (ticCheck('O')) return;
  ticStatus.textContent = 'Computer played row '+(Math.floor(computer/3)+1)+', column '+(computer%3+1)+'. Your turn.';
  paintTic();
}
document.querySelector('#tic-reset').addEventListener('click', resetTic);
resetTic();
