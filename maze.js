// Prevent arrow keys from scrolling the page
window.addEventListener("keydown", function(e) {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
  }
});

const mazeContainer = document.getElementById('maze');
const instructions = document.querySelector('.instructions');
const youFoundText = document.querySelector('.you-found-text');
const title = document.querySelector('.maze-title');

// Maze layout
const mazeGrid = [
  [0,0,1,0,0,0,0,1,0,0],
  [1,0,1,0,1,1,0,1,0,0],
  [0,0,0,0,0,1,0,0,0,1],
  [0,1,1,1,0,1,1,1,0,0],
  [0,0,0,1,0,0,0,1,0,0],
  [0,1,0,1,1,1,0,1,1,0],
  [0,1,0,0,0,0,0,0,1,0],
  [0,1,1,1,1,1,1,0,1,0],
  [0,0,0,0,0,0,1,0,0,0],
  [0,1,1,1,0,0,1,1,1,2]
];

let playerPos = { x: 0, y: 0 };

// Draw maze
function drawMaze() {
  mazeContainer.innerHTML = '';
  for (let y = 0; y < mazeGrid.length; y++) {
    for (let x = 0; x < mazeGrid[y].length; x++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      if (mazeGrid[y][x] === 1) cell.classList.add('wall');
      if (mazeGrid[y][x] === 2) cell.classList.add('goal');
      if (x === playerPos.x && y === playerPos.y) {
        cell.classList.add('player');
        cell.innerText = '❤️';
      }
      mazeContainer.appendChild(cell);
    }
  }
}

// Move player
function movePlayer(dx, dy) {
  const newX = playerPos.x + dx;
  const newY = playerPos.y + dy;

  if (newX < 0 || newX >= 10 || newY < 0 || newY >= 10) return;
  if (mazeGrid[newY][newX] === 1) return;

  playerPos.x = newX;
  playerPos.y = newY;

  drawMaze();
  checkWin();
}

// Win logic
function checkWin() {
  if (mazeGrid[playerPos.y][playerPos.x] === 2) {

    youFoundText.style.opacity = 1;

    setTimeout(() => {
      mazeContainer.classList.add('hidden');
      instructions.classList.add('hidden');
      youFoundText.classList.add('hidden');
      title.classList.add('hidden');

      setTimeout(showDumplingPopup, 1000);
    }, 2000);
  }
}

// Dumpling popup
function showDumplingPopup() {
  const popup = document.createElement('div');
  popup.id = 'dumpling-popup';

  popup.innerHTML = `
    <div id="question-text" style="font-family:'Parisienne',cursive;font-size:2rem;color:#ff4f79;margin-bottom:15px;">
      I have a question…
    </div>
    <div id="dumpling">🥟</div>
    <p class="dumpling-text">Click me</p>
  `;

  document.body.appendChild(popup);

  setTimeout(() => popup.style.opacity = 1, 50);

  popup.addEventListener('click', () => {
    popup.remove();
    startHearts();
    startRomanticFade();
  });
}

// Floating hearts
function startHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerText = '❤️';

    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.animationDuration = (3 + Math.random() * 2) + 's';
    heart.style.animationDelay = Math.random() * 1 + 's';

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }
}

// Romantic fade
function startRomanticFade() {
  const fade = document.createElement('div');
  fade.id = 'romantic-fade';
  document.body.appendChild(fade);

  setTimeout(() => fade.style.opacity = 1, 50);

  // Show popup after fade is visible
  setTimeout(showValentinePopup, 2200);
}

// Valentine popup
function showValentinePopup() {
  const valentine = document.createElement('div');
  valentine.id = 'valentine-popup';

  valentine.innerHTML = `
    <div id="valentine-text">Will you be my Valentine?</div>
    <button class="valentine-btn">Yes</button>
    <button class="valentine-btn">No</button>
  `;

  document.body.appendChild(valentine);

  setTimeout(() => valentine.style.opacity = 1, 50);

  const yesBtn = valentine.querySelectorAll('.valentine-btn')[0];
  const noBtn = valentine.querySelectorAll('.valentine-btn')[1];

  yesBtn.addEventListener('click', () => {
    const yesScreen = document.createElement('div');
    yesScreen.id = 'yes-screen';

    const yesText = document.createElement('div');
    yesText.id = 'yes-text';
    yesText.innerHTML = "❤️ YAY ❤️<br>I love you SOOO much!<br>Text Dumpling: Poop";


    yesScreen.appendChild(yesText);
    document.body.appendChild(yesScreen);

    setTimeout(() => yesScreen.style.opacity = 1, 50);
  });

noBtn.addEventListener('click', () => {
  const noScreen = document.createElement('div');
  noScreen.id = 'no-screen';
  document.body.appendChild(noScreen);

  // Fade in the blue gradient
  setTimeout(() => noScreen.style.opacity = 1, 50);

  // After blue animation, fade to black
  setTimeout(() => {
    noScreen.style.transition = "background 3s ease";
    noScreen.style.background = "black";
  }, 6000);

  // Show "Oh."
  const noText = document.createElement('div');
  noText.id = 'no-text';
  noText.innerText = "🥀Oh.🥀";
  noScreen.appendChild(noText);

  setTimeout(() => noText.style.opacity = 1, 7500);

  // Show apology
  const noSub = document.createElement('div');
  noSub.id = 'no-sub';
  noSub.innerText = "Sorry for wasting your time.";
  noScreen.appendChild(noSub);

  setTimeout(() => noSub.style.opacity = 1, 9500);

  // Fade everything out
  setTimeout(() => {
    noScreen.style.opacity = 0;
  }, 13000);

  // Attempt to close tab
  setTimeout(() => {
    window.close();
  }, 14500);
});


    
}

// Arrow keys for movement
document.addEventListener('keydown', (e) => {
  switch(e.key) {
    case 'ArrowUp': movePlayer(0, -1); break;
    case 'ArrowDown': movePlayer(0, 1); break;
    case 'ArrowLeft': movePlayer(-1, 0); break;
    case 'ArrowRight': movePlayer(1, 0); break;
  }
});

// Initial draw
drawMaze();
