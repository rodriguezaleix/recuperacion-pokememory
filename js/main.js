import { checkEmailExists, registerUser, updateUser, getUser, getRankings } from './api.js';
import { renderRanking, showModal } from './ui.js';
import { startGame } from './game.js';
import { setGameUser } from './game.js';

const userView = document.getElementById('user-view');
const gameView = document.getElementById('game');
const userForm = document.getElementById('user-form');
const logoutBtn = document.getElementById('logout-btn');
const gameForm = document.getElementById('game-form');
const cardsNumberInput = document.getElementById('cards-number');
const playBtn = document.getElementById('play-btn');
const gameBoard = document.getElementById('game-board');
const timerDisplay = document.getElementById('timer');

document.getElementById('modal-close').addEventListener('click', () => {
  document.getElementById('modal').close();
});

async function init() {
  const userId = sessionStorage.getItem('user');
  
  if (userId) {
    const userObj = await getUser(userId);
    if (userObj) {
      showGameView(userId, userObj);
    } else {
      sessionStorage.removeItem('user');
      showUserView();
    }
  } else {
    showUserView();
  }
}

function showUserView() {
  userView.style.display = 'block';
  gameView.style.display = 'none';
  logoutBtn.style.display = 'none';
}

function showGameView(userId, userObj) {
  userView.style.display = 'none';
  gameView.style.display = 'block';
  logoutBtn.style.display = 'block';
  
  setGameUser(userId, userObj);
  loadRankings();
}

async function loadRankings() {
  const rankings = await getRankings();
  renderRanking(rankings);
}

userForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  
  if (!username || !email) return;
  
  let userObj = await checkEmailExists(email);
  let userId;
  
  if (userObj) {
    userId = userObj.id;
    if (userObj.username !== username) {
      await updateUser(userId, username);
      userObj.username = username;
    }
  } else {
    userId = await registerUser(username, email);
    userObj = { username, email };
  }
  
  if (userId) {
    sessionStorage.setItem('user', userId);
    showGameView(userId, userObj);
  }
});

logoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem('user');
  location.reload();
});

gameForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const numCards = parseInt(cardsNumberInput.value, 10);
  
  if (isNaN(numCards) || numCards <= 0 || numCards % 2 !== 0) {
    showModal('El número de cartas debe ser positivo y par.');
    return;
  }
  
  playBtn.textContent = 'Volver a jugar';
  startGame(numCards, gameBoard, timerDisplay);
});

// Run init on load
init();
// App initialization
