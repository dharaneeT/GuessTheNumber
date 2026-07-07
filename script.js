"use strict";

const body = document.body;
const inputNumber = document.querySelector(".score-input");

let numberDisplay = document.querySelector(".question");
let scoreDisplay = document.querySelector(".score");
let highscoreDisplay = document.querySelector(".highscore");
let messageDisplay = document.querySelector(".message");
let againbutton = document.querySelector(".again-button");
let checkbutton = document.querySelector(".check-button");

let score = 20;
let highscore = 0;
let isplaying = true;

let secretNumber = () => {
  return Math.floor(Math.random() * 20) + 1;
};
let guessNumber = secretNumber();

function gameplay() {
  if (!isplaying) {
    return;
  }
  let number = Number(inputNumber.value);

  if (inputNumber.value === "") {
    messageDisplay.textContent = "Type Your Input";
    return;
  } else if (guessNumber === number) {
    body.classList.add("win");
    numberDisplay.textContent = guessNumber;
    messageDisplay.textContent = "you are correct!";
    scoreDisplay.textContent = score;
    if (score > highscore) {
      highscore = score;
      highscoreDisplay.textContent = highscore;
    }

    setTimeout(() => {
      guessNumber = secretNumber();
      console.log(guessNumber);
      inputNumber.value = "";
      numberDisplay.textContent = "?";
      messageDisplay.textContent = "Guess next number!";
      body.classList.remove("win");
    }, 1500);
  } else {
    if (score > 1) {
      messageDisplay.textContent =
        number > guessNumber ? "Too high" : "Too low";
      score--;
      scoreDisplay.textContent = score;
    } else {
      numberDisplay.textContent = "Game Over";
      messageDisplay.textContent = "Try again";
      isplaying = false;
    }
  }
}

checkbutton.addEventListener("click", gameplay);

againbutton.addEventListener("click", () => {
  isplaying = true;
  guessNumber = secretNumber();
  console.log(guessNumber);
  score = 20;
  scoreDisplay.textContent = 20;
  highscore = 0;
  highscoreDisplay.textContent = 0;
  inputNumber.value = "";
  numberDisplay.textContent = "?";
  messageDisplay.textContent = "Start guessing...";
});

console.log(guessNumber);
