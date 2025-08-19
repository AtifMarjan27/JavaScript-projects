const UserInput = document.getElementById("guessField");
const submitButton = document.getElementById("subit");
const preGuess = document.querySelector(".guesses");
const guessNum = document.querySelector(".guessesNumber");
const remain = document.querySelector(".Remainingguesses");

let PrevGuess = [];
const randomGuess = Math.round(Math.random() * 100 + 1);
console.log(randomGuess);

let Guesses = 1;
const maxGuesses = 5; // Limit the number of guesses

function SubmitGuess() {
  submitButton.addEventListener("click", (e) => {
    e.preventDefault();

    const guess = parseInt(UserInput.value); // Convert the input to a number

    // Check if the guess is valid and within the remaining tries
    if (ValidateGuess(guess) && Guesses <= maxGuesses) {
      CheckGuess(guess);
      PrevGuess.push(guess);
      CountGuess();
      preGuess.innerHTML = PrevGuess.join(", "); // Show all guesses
    }

    UserInput.value = "";
  });
}

function ValidateGuess(guess) {
  if (isNaN(guess) || guess === "") {
    alert("Please enter a valid number");
    return false;
  }
  return true;
}

function CountGuess() {
  guessNum.innerHTML = Guesses;
  Guesses++;
  remain.innerHTML = `${maxGuesses - Guesses + 1}`;

  // Check if the user is out of guesses
  if (Guesses > maxGuesses) {
    alert(`You've run out of guesses. The correct number was ${randomGuess}`);
    resetGame(); // Reset the game after losing
  }
}

function CheckGuess(guess) {
  if (guess === randomGuess) {
    alert("You guessed it right!");
    resetGame(); // Reset the game after winning
  } else if (guess < randomGuess) {
    alert("The number you entered is too low");
  } else if (guess > randomGuess) {
    alert("The number you entered is too high");
  }
}

function resetGame() {
  // Reset variables and UI elements to start a new game
  PrevGuess = [];
  Guesses = 1;
  preGuess.innerHTML = "";
  guessNum.innerHTML = 0;
  remain.innerHTML = maxGuesses;
  UserInput.value = "";

  // Generate a new random number
  const newRandomGuess = Math.round(Math.random() * 100 + 1);
  console.log("New random number:", newRandomGuess);
  randomGuess = newRandomGuess; // Update the random number
}

SubmitGuess();
