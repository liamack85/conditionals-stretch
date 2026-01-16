const numberAnswer = 7;
const userInput = prompt(`Guess a number between 1 and 10`);
const userAnswer = Number(userInput);

if (Number.isNaN(userAnswer)) {
  alert("You must enter a number.");
} else if (userAnswer < 1 || userAnswer > 10) {
  alert("Your number must be between 1 and 10.");
} else {
  if (userAnswer < 7) {
    alert("Your number is too low.");
  } else if (userAnswer > 7) {
    alert("Your answer is too high.");
  } else {
    alert("You have guessed correctly, the number is 7");
  }
}
