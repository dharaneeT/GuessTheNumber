"use strict";

const inputNumber = document.querySelector(".score-input");

let numberDisplay = document.querySelector(".question");
let scoreDisplay = document.querySelector(".score");
let highscoreDisplay = document.querySelector(".highscore");
let messageDisplay = document.querySelector(".message");

let secretNumber = () => {
  return Math.floor(Math.random() * 20) + 1;
};

let guessNumber = secretNumber();

let score = 0;
let highscore = 0;

document.querySelector(".check-button").addEventListener("click", function () {
  let number = Number(inputNumber.value);

  if (inputNumber.value === "") {
    messageDisplay.textContent = "Type Your Input";
    return;
  } else if (guessNumber === number) {
    numberDisplay.textContent = guessNumber;
    messageDisplay.textContent = "you are correct!";
    score++;
    scoreDisplay.textContent = score;
    if (score > highscore) {
      highscore = score;
      highscoreDisplay.textContent = highscore;
    }
    guessNumber = secretNumber();
    console.log(guessNumber);
    inputNumber.value = "";
    numberDisplay.textContent = "?";
    messageDisplay.textContent = "Guess next number!";
  } else if (guessNumber > number) {
    messageDisplay.textContent = "Too low";
    if (score > 0) {
      score--;
      scoreDisplay.textContent = score;
    }
  } else if (guessNumber < number) {
    messageDisplay.textContent = "Too high";
    if (score > 0) {
      score--;
      scoreDisplay.textContent = score;
    }
  }
});

document.querySelector(".again-button").addEventListener("click", function () {
  guessNumber = secretNumber(); // new number
});

console.log(guessNumber);
