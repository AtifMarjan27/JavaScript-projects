const INPUT = document.querySelector(".input-text");
const Toggle = document.querySelector(".toggle");
const Testing = document.querySelector(".testing");
const First = document.querySelector(".first");
const Second = document.querySelector(".second");
const Third = document.querySelector(".third");
const passcard = document.querySelector(".passcard");
const PasswordChecker = document.createElement('p');

let ShowPassword = false;

// Initially hide the testing div
Testing.style.display = "none";

INPUT.type = ShowPassword ? "text" : "password";

Toggle.addEventListener("click", () => {
  ShowPassword = !ShowPassword;

  if (ShowPassword) {
    INPUT.type = "text";
    Toggle.textContent = "HIDE";
  } else {
    INPUT.type = "password";
    Toggle.textContent = "SHOW";
  }

  console.log(ShowPassword);
  console.log(INPUT.type);
});

INPUT.addEventListener("input", () => {
  const specialChar = /[!@#$%^&*(),.?":{}|<>]/.test(INPUT.value);
  const upperCase = /[A-Z]/.test(INPUT.value);
  const digit = /\d/.test(INPUT.value);
  console.log(INPUT.value);

  if (INPUT.value) {
    Testing.style.display = "grid"; 
    passcard.appendChild(PasswordChecker)

    if (upperCase) {
      First.style.backgroundColor = "red";
      PasswordChecker.textContent = 'Password is Weak'
      PasswordChecker.style.color="red"

    }
    if (specialChar) {
      Second.style.backgroundColor = "orange";
        PasswordChecker.textContent = "Password is Medium";
        PasswordChecker.style.color = "orange";
    }
    if (digit) {
      Third.style.backgroundColor = "green";
        PasswordChecker.textContent = "Password is Strong";
        PasswordChecker.style.color = "green";
    }
  } else {
    Testing.style.display = "none"; // Hide the testing div
    // Reset the background colors if needed
    First.style.backgroundColor = "";
    Second.style.backgroundColor = "";
    Third.style.backgroundColor = "";
   PasswordChecker.textContent = "";

  }
});
