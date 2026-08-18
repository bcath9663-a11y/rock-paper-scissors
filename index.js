// Elements
const buttons = document.querySelectorAll(".buttons button");
const playerHand = document.getElementById("player-hand");
const computerHand = document.getElementById("computer-hand");
const messageEl = document.getElementById("message");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const resetBtn = document.getElementById("reset");

let playerScore = 0;
let computerScore = 0;

// Emoji shown for each move
const emojis = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️",
};

// When a move button is clicked, start the "throw" sequence
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    throwHands(button.id);
  });
});

function throwHands(playerChoice) {
  buttons.forEach((b) => (b.disabled = true)); // no clicking mid-animation
  messageEl.textContent = "Rock... Paper... Scissors...";

  // both hands shake together, like actually throwing a move
  playerHand.classList.add("shake");
  computerHand.classList.add("shake");

  // after a short "throw" delay, reveal both choices
  setTimeout(() => {
    const computerChoice = computerPlay();
    revealResult(playerChoice, computerChoice);
  }, 1000);
}

function computerPlay() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function revealResult(playerChoice, computerChoice) {
  // stop shaking, show the actual emoji each side landed on
  playerHand.classList.remove("shake");
  computerHand.classList.remove("shake");
  playerHand.textContent = emojis[playerChoice];
  computerHand.textContent = emojis[computerChoice];

  playerHand.classList.add("reveal");
  computerHand.classList.add("reveal");
  setTimeout(() => {
    playerHand.classList.remove("reveal");
    computerHand.classList.remove("reveal");
  }, 300);

  messageEl.textContent = decideWinner(playerChoice, computerChoice);
  buttons.forEach((b) => (b.disabled = false));
}

function decideWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "It's a tie!";
  }

  const playerWins =
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper");

  if (playerWins) {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    return "You win! " + playerChoice + " beats " + computerChoice;
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    return "You lose! " + computerChoice + " beats " + playerChoice;
  }
}

resetBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  messageEl.textContent = "Pick a move to start";
  playerHand.textContent = "✊";
  computerHand.textContent = "✊";
});
