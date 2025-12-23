import { PLAYER_ONE, PLAYER_TWO } from "../../constants/players.js";

let moneyActive = true;

// Load money from localStorage when the page loads
let moneyEarned = Number(localStorage.getItem("moneyEarned")) || 0;
updateEarnedMoney();

function showPlayerInfo(player) {
  const nameElement = document.querySelector(`#name${player.id}`);
  const imgElement = document.querySelector(`#img${player.id}`);

  nameElement.textContent = player.playerIdentifier;
  imgElement.src = player.imgSource;
}

function updateEarnedMoney() {
  document.querySelector("#moneyEarned").textContent = ` ${moneyEarned}`;
  localStorage.setItem("moneyEarned", moneyEarned);
}

showPlayerInfo(PLAYER_ONE);
showPlayerInfo(PLAYER_TWO);

function displayStats(player) {
  const cookieElement = document.querySelector(`#cookies${player.id}`);
  const greenElement = document.querySelector(`#green${player.id}`);
  const redElement = document.querySelector(`#red${player.id}`);

  cookieElement.textContent = `Total Cookies: ${player.totalScore}`;

  let healthPercentage = player.totalHealth;
  if (healthPercentage > 100) healthPercentage = 100;
  if (healthPercentage < 0) healthPercentage = 0;

  let totalCookies = player.totalScore;
  if (totalCookies < 0) totalCookies = 0;

  greenElement.style.width = `${healthPercentage}%`;
  redElement.style.width = `${100 - healthPercentage}%`;
}

function bake(player) {
  player.updateScore(5);
  if (moneyActive) moneyEarned += 1;

  displayStats(player);
  updateEarnedMoney();
  gameOver();
}

function smack(player) {
  player.loseHealth(15);
  if (moneyActive) moneyEarned += 2;

  displayStats(player);
  updateEarnedMoney();
  gameOver();
}

function consume(player) {
  const costToConsume = 10;

  if (player.totalScore >= costToConsume) {
    player.gainHealth(10);
    player.totalScore -= costToConsume;

    if (player.totalHealth > 100) player.totalHealth = 100;
    if (moneyActive) moneyEarned += 5;
  } else {
    alert(`${player.id} doesn't have enough cookies to consume!`);
  }

  displayStats(player);
  updateEarnedMoney();
  gameOver();
}

function gameOver() {
  let winner = null;
  let reason = "";

  if (PLAYER_ONE.totalHealth <= 0) {
    winner = PLAYER_TWO.playerIdentifier;
    reason = `${PLAYER_ONE.playerIdentifier}'s health reached 0.`;
  } else if (PLAYER_TWO.totalHealth <= 0) {
    winner = PLAYER_ONE.playerIdentifier;
    reason = `${PLAYER_TWO.playerIdentifier}'s health reached 0.`;
  } else if (
    PLAYER_ONE.totalScore >= 5 &&
    PLAYER_TWO.totalScore >= 3 * PLAYER_ONE.totalScore
  ) {
    winner = PLAYER_TWO.playerIdentifier;
    reason = `${winner} has more than 3 times ${PLAYER_ONE.playerIdentifier}'s cookies.`;
  } else if (
    PLAYER_TWO.totalScore >= 5 &&
    PLAYER_ONE.totalScore >= 3 * PLAYER_TWO.totalScore
  ) {
    winner = PLAYER_ONE.playerIdentifier;
    reason = `${winner} has more than 3 times ${PLAYER_TWO.playerIdentifier}'s cookies.`;
  }

  if (winner !== null) {
    moneyActive = false;
    const gameOverElement = document.querySelector("#gameOver");
    const gameOverText = document.querySelector("#gameOverText");
    const gameOverDetails = document.querySelector("#gameOverDetails");

    gameOverText.textContent = `${winner} WINS! 🎉`;
    gameOverDetails.textContent = reason;
    gameOverElement.style.display = "flex";
  }
}

document
  .querySelector("#bakeP1")
  .addEventListener("click", () => bake(PLAYER_ONE));
document
  .querySelector("#smackP1")
  .addEventListener("click", () => smack(PLAYER_TWO));
document
  .querySelector("#consumeP1")
  .addEventListener("click", () => consume(PLAYER_ONE));
document
  .querySelector("#bakeP2")
  .addEventListener("click", () => bake(PLAYER_TWO));
document
  .querySelector("#smackP2")
  .addEventListener("click", () => smack(PLAYER_ONE));
document
  .querySelector("#consumeP2")
  .addEventListener("click", () => consume(PLAYER_TWO));

$("#go-back").on("click", () => {
  window.location.href = "../main-menu/main-menu.html";
});
