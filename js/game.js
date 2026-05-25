import { saveRanking, getRankings } from './api.js';
import { renderRanking, formatTime } from './ui.js';

let timerInterval;
let secondsElapsed = 0;
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let pairsFound = 0;
let totalPairs = 0;
let cardsData = [];
let currentUserId = null;
let currentUserObj = null;

export function setGameUser(id, userObj) {
  currentUserId = id;
  currentUserObj = userObj;
}

export function startGame(numCards, boardElement, timerElement) {
  stopTimer();
  secondsElapsed = 0;
  timerElement.textContent = '0m 0s';
  boardElement.innerHTML = '';
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  pairsFound = 0;
  totalPairs = numCards / 2;

  // Generate random pairs ensuring distinct IDs
  const pokemons = [];
  const usedIds = new Set();
  for (let i = 0; i < totalPairs; i++) {
    let randomId;
    do {
      randomId = Math.floor(Math.random() * 150) + 1;
    } while (usedIds.has(randomId));
    usedIds.add(randomId);
    pokemons.push(randomId);
    pokemons.push(randomId);
  }
  
  // Shuffle array
  pokemons.sort(() => 0.5 - Math.random());
  cardsData = pokemons;

  // Render cards
  cardsData.forEach((pokemonId) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('data-id', pokemonId);
    
    // Use raw sprite URL directly for immediate loading, or fetch API if strictly necessary.
    // The requirement says "utilitzant l'API pokeapi", fetch is slow for many cards but we can just use the known URL structure of PokeAPI.
    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
    
    card.addEventListener('click', () => flipCard(card, imgUrl));
    boardElement.appendChild(card);
  });

  startTimer(timerElement);
}

function startTimer(timerElement) {
  timerInterval = setInterval(() => {
    secondsElapsed++;
    timerElement.textContent = formatTime(secondsElapsed);
  }, 1000);
}

export function stopTimer() {
  clearInterval(timerInterval);
}

function flipCard(card, imgUrl) {
  if (lockBoard) return;
  if (card === firstCard) return;
  if (card.classList.contains('matched')) return;

  card.classList.add('flipped');
  card.style.backgroundImage = `url(${imgUrl})`;

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.id === secondCard.dataset.id;

  if (isMatch) {
    disableCards();
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.classList.add('matched');
  secondCard.classList.add('matched');
  
  pairsFound++;
  resetBoard();

  if (pairsFound === totalPairs) {
    stopTimer();
    handleWin();
  }
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove('flipped');
    firstCard.style.backgroundImage = 'none';
    secondCard.classList.remove('flipped');
    secondCard.style.backgroundImage = 'none';
    resetBoard();
  }, 1000);
}

function resetBoard() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

async function handleWin() {
  if (!currentUserId || !currentUserObj) return;
  
  const timeSecs = secondsElapsed;
  const cardsNumber = totalPairs * 2;
  
  const newId = await saveRanking(
    currentUserId,
    currentUserObj.username,
    currentUserObj.email,
    timeSecs,
    cardsNumber
  );

  const rankings = await getRankings();
  renderRanking(rankings, newId);
}
// Core game loop
