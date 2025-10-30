// 🎯 High-Low Number Guessing Game Starter
// You will use prompt(), alert(), and confirm() to make an interactive guessing game!

function playHighLowGame() {
  // Welcome message
  window.alert("🎮 Welcome to the High-Low Number Guessing Game!");
  window.alert("I'm thinking of a number between 1 and 100...");

  // TODO: Create a random number between 1 and 100 and store it in a variable called targetNumber
  const targetNumber = Math.floor(Math.random() * 100) + 1;

  // TODO: Create a variable to track how many guesses the player has made
  let guessCount = 0;

  // Create a variable to store the player's current guess
  let guessattempt = null;

  // TODO: Create a loop that keeps asking the player for a guess until they guess correctly
  // Use window.prompt() to ask for a number
while (guessattempt !== targetNumber) {
  guessattempt = parseInt(window.prompt("Enter your guess (1-100):"));

  // Check if the guess is too high, too low, or correct
  if (guessattempt < targetNumber) {
    window.alert("Too low! Try again.");
  } else if (guessattempt > targetNumber) {
    window.alert("Too high! Try again.");
  } else {
    window.alert("Congratulations! You guessed the number!");
  }

  // Count the number of attempts
  guessCount++;
}

  // - Alert players that they won and show how many attempts it took
  window.alert(`You guessed the number ${targetNumber} in ${guessCount} attempts!`);
  // - Asks players if they want to play again using window.confirm()
  const playAgain = window.confirm("Do you want to play again?");
  // - If yes, call playHighLowGame() again
  if (playAgain) {   
    playHighLowGame();
  } else {
    window.alert("Thanks for playing!");
  }
}

// 🚀 Call the function to start the game
playHighLowGame();
