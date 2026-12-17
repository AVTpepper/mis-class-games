'use strict';

const choice=(p,o,a)=>({p,o,a,t:'choice'});
const num=(p,a)=>({p,a,t:'num'});
const order=(p,o,a)=>({p,o,a,t:'order'});
const chart='<svg viewBox="0 0 420 125" role="img" aria-label="Delivery-time box plot in hours: minimum 2, lower quartile 4, median 6, upper quartile 8, maximum 10"><path d="M50 54H370 M50 38V70 M370 38V70" stroke="#163947" stroke-width="3"/><rect x="130" y="33" width="160" height="42" fill="#b9e2e8" stroke="#163947" stroke-width="3"/><path d="M210 33V75 M50 93H370" stroke="#163947" stroke-width="3"/><g text-anchor="middle" fill="#132f3d" font-size="16"><text x="50" y="114">2</text><text x="130" y="114">4</text><text x="210" y="114">6</text><text x="290" y="114">8</text><text x="370" y="114">10</text></g></svg>';
const stations=[
{name:'Supply depot',brief:'Route the wool blankets from their source to the market.',hint:'Start where goods are made. The wholesaler supplies shops, and the customer comes last.',why:'A supply chain links the people who make, move, sell, and use goods. Getting goods from another place is importing from the buyer’s point of view.',qs:[order('Repair the supply chain by setting the order from first to last.',['Wholesaler','Wool producer','Customer','Market retailer'],[1,0,3,2]),choice('North Harbor buys oranges grown in another country. From North Harbor’s point of view, what is happening?',['It is exporting oranges.','It is producing oranges.','It is importing oranges.'],2),choice('Demand for gloves rises during the cold snap while the number of gloves for sale stays the same. What is likely to happen to the price?',['It could rise.','It must fall.','Demand and supply can never affect prices.'],0)]},
{name:'Market ledger',brief:'Calculate the stock and sale prices before opening the stalls. Enter numbers only.',hint:'Find 10% first, then double it for 20%. For a ratio, scale both parts by the same factor.',why:'20% of 150 is 30. A 2:3 ratio scales to 10:15. A $6 discount takes $30 down to $24.',qs:[num('20% of the 150 oranges were lost in transit. How many oranges were lost?',30),num('The ratio of blue to red scarves is 2:3. There are 10 blue scarves. How many are red?',15),num('A $30 blanket is discounted by 20%. What is its sale price in dollars?',24)]},
{name:'Sled dispatch',brief:'The courier needs four exact values. Enter numbers only.',hint:'Line up decimal points for addition and subtraction. For division, you can scale both numbers by 100.',why:'8.75 − 2.40 + 1.65 = 8.00. Four loads of 2.35 kg weigh 9.40 kg. Dividing 7.50 by 1.25 gives six strips.',qs:[num('A sled carries 8.75 kg. You unload 2.40 kg. How many kilograms remain?',6.35),num('Then you add 1.65 kg. What is the new weight in kilograms?',8),num('Another sled takes four crates, each weighing 2.35 kg. What is their total weight in kilograms?',9.4),num('You cut 7.50 m of rope into strips of 1.25 m. How many strips do you get?',6)]},
{name:'Evidence room',brief:'The patrol timed a sample of sled trips. Use the box plot and select the best source for a local road closure claim.',extra:chart+'<p class="fine">Delivery time (hours). The plot shows the spread, not the number of trips.</p>',hint:'The line inside the box is the median. Subtract the left edge of the box from the right edge for the IQR. For a road closure, check who published it and how recently.',why:'The median is 6 hours; the middle half spans 4 to 8 hours, so the IQR is 4 hours. The dated road authority update is directly relevant and traceable.',qs:[num('What is the median delivery time in hours?',6),num('What is the interquartile range (IQR) in hours?',4),choice('Which source is best for checking whether Harbor Road is closed today?',['An undated comment saying the road looks icy','A ski resort brochure from last winter','Today’s road authority bulletin listing closures and update times'],2)]},
{name:'Inquiry council',brief:'Connect the evidence to Sharing the Planet. Choose a group central idea, narrow it to one student’s line of inquiry, then match three conceptual questions.',extra:'<p class="source"><strong>IB key concept prompts:</strong> Form (What is it like?), Function (How does it work?), Causation (Why is it as it is?), Change (How is it transforming?), Connection (How is it linked?), Perspective (What are the points of view?), Responsibility (What should we do?).</p>',hint:'A central idea is a transferable statement, while a line of inquiry narrows the focus. Form describes features; Connection explores links; Responsibility asks about choices and duties.',why:'The central idea can transfer beyond this market. The line of inquiry narrows it to transport choices. The questions explore Form, Connection, and Responsibility without relying on one fact.',qs:[choice('Which is the strongest group central idea?',['What is a winter market?','The choices communities make about how they trade can affect people and the environment.','North Harbor received 150 oranges.'],1),choice('Which is a focused line of inquiry that could help one student explore that central idea?',['An inquiry into how transportation choices in supply chains affect the environment','An inquiry into everything people sell','An inquiry into whether markets are always good'],0),order('Match the questions to the required sequence: Form, Connection, Responsibility.',['How are shoppers’ choices linked to producers’ decisions?','What responsibilities do sellers have when choosing how goods are transported?','What features are common to local markets?'],[2,0,1])]}
];
const questionHints = [
  [
    "Start with whoever makes the raw material. Then think: who sells in bulk, and who sells to the shopper?",
    "Imagine an arrow showing where the oranges travel. From North Harbor’s point of view, do they come in or go out?",
    "Demand means how much people want to buy. Supply means how much is available. If more people want the same number of gloves, think about who has more choice: shoppers or sellers."
  ],
  [
    "To find a percent of an amount, divide the percent by 100 and multiply by the total.",
    "Both parts of a ratio scale by the same number. Find what you multiply 2 by to reach the number of blue scarves, then apply it to the red side.",
    "Sale price = original price − discount. Discount = original price × (percent ÷ 100)."
  ],
  [
    "Unloading means subtracting. Line up the decimal points and start from the hundredths column.",
    "Adding another load means addition. Use the amount left after unloading as your starting point, then line up the decimal points.",
    "Total weight = number of crates × weight per crate. The decimal weight has two digits after the decimal point.",
    "Number of strips = total rope length ÷ length of one strip. Multiply both lengths by the same power of ten to divide using whole numbers."
  ],
  [
    "The median is the line drawn inside the box. Trace straight down from that line to the scale.",
    "IQR = upper quartile − lower quartile. Read the right and left edges of the box and find the difference.",
    "Ask two things: who is responsible for closing roads, and which source was updated recently enough to answer a question about today?"
  ],
  [
    "A central idea is a broad statement you can investigate in more than one place. Look for an idea that connects trade to its effects, not a single fact or a question.",
    "A line of inquiry is one manageable part of a big idea. Look for a specific choice and something that choice could affect.",
    "Form asks about features. Connection asks how choices or people are linked. Responsibility asks about duties or what people should do."
  ]
];
const key = 'mis-winter-market-v4';
const gatedKey = 'mis-winter-market-v3';
const previousKey = 'mis-winter-market-v2';
const legacyKey = 'mis-winter-market-v1';
const game = document.querySelector('#game');
const trail = document.querySelector('#trail');
const reset = document.querySelector('#reset');
const keep = document.querySelector('#keep');
const resetText = document.querySelector('#resetText');
const arcadePanel = document.querySelector('#arcade');
const arcadeHome = document.querySelector('#arcade-home');
const arcadeTabs = Array.from(arcadePanel.querySelectorAll('[data-game]'));
const first = () => ({ at: 0, q: 0, breaking: false });
const arcadeChooser = arcadePanel.querySelector('.arcade-tabs');
const practiceLink = document.querySelector('#arcade-link');
const gateChoices = [[0,4], [1], [2], [3,5]];
const gateNames = ['Winter Memory', 'Checkmate on Ice', 'Would you rather?', 'Four in a Row', 'Rock Paper Scissors', 'Tic-Tac-Toe'];
let activeGateGame = -1;
const gateRules = ['Find all six pairs.', 'Find the move that delivers checkmate.', 'Pick one answer and tell your team why.', 'Finish a match against the computer. A win, loss, or draw counts.', 'Play three turns. Ties count.', 'Finish a board. A win, loss, or draw counts.'];
const stationArt = ['depot', 'ledger', 'sled', 'evidence', 'council'];
const illustration = (name) =>
  '<img class="station-art" src="./art/'+name+'.webp" width="320" height="320" alt="" decoding="async">';

function restore() {
  try {
    const raw = localStorage.getItem(key) ?? localStorage.getItem(gatedKey) ?? localStorage.getItem(previousKey);
    if (raw !== null) {
      const item = JSON.parse(raw);
      if (item && Number.isInteger(item.at) && item.at >= 0 && item.at <= stations.length &&
          Number.isInteger(item.q) && item.q >= 0 &&
          (item.at === stations.length ? item.q === 0 : item.q < stations[item.at].qs.length)) {
        return {
          at: item.at,
          q: item.q,
          breaking: item.breaking === true && item.at > 0 && item.at < stations.length && item.q === 0,
          gateGame: (gateChoices[item.at - 1] ?? []).includes(item.gateGame) ? item.gateGame : undefined,
        };
      }
    }
  } catch {}
  try {
    const at = Number(localStorage.getItem(legacyKey));
    if (Number.isInteger(at) && at >= 0 && at <= stations.length) return { ...first(), at };
  } catch {}
  return first();
}

let progress = restore();

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
    localStorage.setItem(gatedKey, JSON.stringify(progress));
    localStorage.setItem(previousKey, JSON.stringify(progress));
    localStorage.setItem(legacyKey, String(progress.at));
  } catch {}
}

function formFields(q) {
  if (q.t === 'choice') {
    return q.o.map((label, j) => '<label class="choice"><input type="radio" name="answer" value="'+j+'" required>'+label+'</label>').join('');
  }
  if (q.t === 'num') {
    return '<label for="answer" class="fine">Your answer</label><input id="answer" name="answer" inputmode="decimal" type="text" required autocomplete="off">';
  }
  const options = '<option value="">Choose…</option>'+q.o.map((item,k) => '<option value="'+k+'">'+item+'</option>').join('');
  return q.o.map((_,j) => '<label>'+ (j+1)+'. <select name="step'+j+'" required>'+options+'</select></label>').join('');
}

function isCorrect(q, data) {
  if (q.t === 'choice') return data.get('answer') === String(q.a);
  if (q.t === 'order') return q.a.every((a,j) => data.get('step'+j) === String(a));
  const value = String(data.get('answer') ?? '').trim();
  return /^\d+(?:[.,]\d+)?$/.test(value) && Number(value.replace(',','.')) === q.a;
}

function advance() {
  const count = stations[progress.at].qs.length;
  const finalInStation = progress.q + 1 === count;
  const at = progress.at + Number(finalInStation);
  progress = { at, q: finalInStation ? 0 : progress.q + 1, breaking: finalInStation && at < stations.length };
  save();
  render(true);
}

function showBreak() {
  const { at } = progress;
  const gate = at - 1;
  const choices = gateChoices[gate];
  const initialGame = choices.includes(progress.gateGame) ? progress.gateGame : choices[0];
  const choose = choices.length === 2;
  game.classList.add('break-stage');
  game.innerHTML = '<div class="break-intro"><small class="badge">Arcade game '+at+' of 4</small>'+
    '<h2 tabindex="-1">'+(choose?'Choose one arcade game':'Play '+gateNames[initialGame])+'</h2>'+
    '<p><strong>Next station: '+stations[at].name+'</strong></p>'+
    '<details><summary>Review your station</summary><p>'+stations[gate].why+'</p></details>'+
    (choose?'<div class="actions gate-options" role="group" aria-label="Choose a game">'+choices.map(i=>
      '<button class="hint" type="button" aria-pressed="false" data-gate-game="'+i+'">'+gateNames[i]+'</button>').join('')+'</div>':'')+
    '<p id="gate-rule"></p></div><div id="break-arcade"></div>'+
    '<div id="gate-finish"><p id="gate-status" role="status">Finish one game to unlock the next station.</p>'+
    '<button type="button" class="continue-mission" disabled>Go to '+stations[at].name+' →</button></div>';
  game.querySelector('#break-arcade').append(arcadePanel);
  function openGame(index) {
    if (!progress.breaking || index === activeGateGame) return;
    if (index === 0) resetMemory();
    if (index === 1) chessFeedback.textContent = 'Try a move. Think about the king’s escape squares.';
    if (index === 2) { dilemma = 0; showDilemma(); }
    if (index === 3) resetFour();
    if (index === 4) resetRps();
    if (index === 5) resetTic();
    activeGateGame = index;
    progress.gateGame = index;
    save();
    arcadeTabs[index].click();
    game.querySelector('#gate-rule').textContent = gateRules[index];
    game.querySelectorAll('[data-gate-game]').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.gateGame) === index));
    });
  }
  game.querySelectorAll('[data-gate-game]').forEach(button => button.addEventListener('click', () => {
    openGame(Number(button.dataset.gateGame));
  }));
  activeGateGame = -1;
  openGame(initialGame);
  game.querySelector('.continue-mission').addEventListener('click', () => {
    if (!progress.breaking) render(true);
  });
}

arcadePanel.addEventListener('arcade-complete', event => {
  if (!progress.breaking || event.detail !== activeGateGame) return;
  progress.breaking = false;
  save();
  game.querySelector('#gate-status').textContent = 'Game finished! The next station is unlocked.';
  game.querySelector('.continue-mission').disabled = false;
  game.querySelectorAll('[data-gate-game]').forEach(button => { button.disabled = true; });
});

function showQuestion() {
  const { at, q } = progress;
  const station = stations[at];
  const question = station.qs[q];
  game.innerHTML = '<div class="station-banner" data-station="'+stationArt[at]+'"><div>'+
    '<small class="badge question-count">Station '+(at+1)+' of '+stations.length+' · Question '+(q+1)+' of '+station.qs.length+'</small>'+
    '<h2 tabindex="-1">'+station.name+'</h2><p>'+station.brief+'</p></div>'+illustration(stationArt[at])+'</div>'+(station.extra||'')+
    '<form><fieldset><legend>'+question.p+'</legend>'+formFields(question)+'</fieldset>'+
    '<div class="actions"><button type="submit">Check answer</button><button type="button" class="hint" id="hint">Show hint</button></div>'+
    '<p id="feedback" role="status"></p><p id="tip" role="status" tabindex="-1" hidden></p></form>';
  const form = game.querySelector('form');
  const revealHint = () => {
    const tip = game.querySelector('#tip');
    tip.hidden = false;
    tip.textContent = 'Hint: '+questionHints[at][q];
    tip.focus();
  };
  game.querySelector('#hint').onclick = revealHint;
  form.onsubmit = (event) => {
    event.preventDefault();
    if (isCorrect(question, new FormData(form))) advance();
    else {
      game.querySelector('#feedback').textContent = 'Not quite. Read the hint, then try again. Your answer is still here.';
      revealHint();
    }
  };
}

function render(move = false) {
  // Put the one shared arcade back before replacing any mission markup.
  if (arcadePanel.parentElement !== arcadeHome) arcadeHome.append(arcadePanel);
  activeGateGame = -1;
  const finished = progress.at === stations.length;
  arcadeHome.hidden = !finished;
  practiceLink.hidden = !finished;
  arcadeChooser.hidden = !finished;
  game.classList.remove('break-stage');
  trail.innerHTML = stations.map((station, i) => '<span class="stamp '+(i<progress.at?'earned':i===progress.at?'active':'')+'"'+(i===progress.at?' aria-current="step"':'')+'>'+(i<progress.at?'✓ ':'')+(i+1)+'. '+station.name+'</span>').join('');
  if (progress.at === stations.length) {
    game.innerHTML = '<div class="station-banner" data-station="council"><div><h2 tabindex="-1">The market is open!</h2><p>You restored all five stations.</p></div>'+illustration('council')+'</div><p><strong>Last stamp:</strong> '+stations.at(-1).why+
      '</p><h3>Exit task on paper</h3><ol><li>As a group, write a transferable central idea about how trade can affect people or the environment.</li><li>Each student writes one different line of inquiry and three open concept questions: one Form question and two from other IB key concepts.</li><li>Compare your questions: which source or evidence would help you investigate one of them?</li></ol><p>Ready for a snow break? <a href="#arcade">Visit the winter arcade.</a> Use Reset game below to replay the mission.</p>';
  } else if (progress.breaking) showBreak();
  else showQuestion();
  if (move) game.querySelector('h2').focus();
}

function cancelReset() {
  resetText.hidden = true;
  keep.hidden = true;
}

reset.onclick = () => {
  if (resetText.hidden) {
    resetText.hidden = false;
    keep.hidden = false;
    return;
  }
  progress = first();
  save();
  cancelReset();
  render(true);
};
keep.onclick = () => {
  cancelReset();
  reset.focus();
};
render();
