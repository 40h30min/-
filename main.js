function tileToString(id) {
  if (id <= 8) return `${id + 1}m`;
  if (id <= 17) return `${id - 8}p`;
  if (id <= 26) return `${id - 17}s`;
  return ['東','南','西','北','白','發','中'][id - 27];
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function createWall() {
  const wall = [];
  for (let i = 0; i < 34; i++) {
    for (let j = 0; j < 4; j++) wall.push(i);
  }
  shuffle(wall);
  return wall;
}

// ===== 和了判定 =====
function handToCounts(hand) {
  const counts = Array(34).fill(0);
  for (const t of hand) counts[t]++;
  return counts;
}

function canFormMelds(counts) {
  let i = counts.findIndex(c => c > 0);
  if (i === -1) return true;

  if (counts[i] >= 3) {
    counts[i] -= 3;
    if (canFormMelds(counts)) return true;
    counts[i] += 3;
  }

  if (i <= 26 && i % 9 <= 6) {
    if (counts[i] && counts[i + 1] && counts[i + 2]) {
      counts[i]--;
      counts[i + 1]--;
      counts[i + 2]--;
      if (canFormMelds(counts)) return true;
      counts[i]++;
      counts[i + 1]++;
      counts[i + 2]++;
    }
  }
  return false;
}

function isAgari(hand) {
  if (hand.length !== 14) return false;
  const counts = handToCounts(hand);

  for (let i = 0; i < 34; i++) {
    if (counts[i] >= 2) {
      counts[i] -= 2;
      if (canFormMelds(counts)) {
        counts[i] += 2;
        return true;
      }
      counts[i] += 2;
    }
  }
  return false;
}

// ===== ゲーム =====
let wall = createWall();
let playerHand = [];
let cpuHand = [];
let cpuDiscard = [];

for (let i = 0; i < 13; i++) {
  playerHand.push(wall.pop());
  cpuHand.push(wall.pop());
}

function renderHand() {
  const handDiv = document.getElementById('hand');
  handDiv.innerHTML = '';
  playerHand.forEach((tile, index) => {
    const div = document.createElement('div');
    div.className = 'tile';
    div.textContent = tileToString(tile);
    div.onclick = () => playerDiscard(index);
    handDiv.appendChild(div);
  });
}

function renderCpuDiscard() {
  const area = document.getElementById('cpu-discard');
  area.innerHTML = '';
  cpuDiscard.forEach(tile => {
    const div = document.createElement('div');
    div.className = 'tile cpu-tile';
    div.textContent = tileToString(tile);
    area.appendChild(div);
  });
}

function playerDiscard(index) {
  playerHand.splice(index, 1);

  if (wall.length > 0) {
    playerHand.push(wall.pop());
    if (isAgari(playerHand)) {
      alert('ツモ和了！');
      return;
    }
  }

  cpuTurn();
  renderHand();
  renderCpuDiscard();
}

function cpuTurn() {
  if (wall.length === 0) return;
  cpuHand.push(wall.pop());

  if (isAgari(cpuHand)) {
    alert('CPU 和了');
    return;
  }

  const idx = Math.floor(Math.random() * cpuHand.length);
  cpuHand.splice(idx, 1);
}

renderHand();
renderCpuDiscard();
