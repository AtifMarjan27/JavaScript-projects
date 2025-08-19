const signupForm = document.getElementById("signupForm");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("passwordError");
const username = document.getElementById("username");
const email = document.getElementById("email");

let passwordValidation = {
  length: false,
  specialChar: false,
  upperCase: false,
  digit: false,
};

function validatePassword(password) {
  passwordValidation.upperCase = /[A-Z]/.test(password);
  passwordValidation.digit = /\d/.test(password);
  passwordValidation.specialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  passwordValidation.length = password.length > 8;

 
  passwordError.innerHTML = "";

 
  const messages = [
    {
      condition: passwordValidation.upperCase,
      text: "Must contain at least one uppercase letter.",
    },
    {
      condition: passwordValidation.digit,
      text: "Must contain at least one digit.",
    },
    {
      condition: passwordValidation.specialChar,
      text: "Must contain at least one special character.",
    },
    {
      condition: passwordValidation.length,
      text: "Must be at least 8 characters long.",
    },
  ];

  messages.forEach((message) => {
    const messageElement = document.createElement("p");
    messageElement.textContent = message.text;
    messageElement.classList.add(message.condition ? "valid" : "invalid");
    passwordError.appendChild(messageElement);
  });


}

// Add event listener for form submission
signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const password = passwordInput.value;
  const userName = username.value;
  const userEmail = email.value;

 
  if (!validatePassword(password)) {
    event.preventDefault(); 
  } else {
   
    console.log("Username:", userName);
    console.log("Email:", userEmail);
    console.log("Password:", password);

    // Clear the input fields
    passwordInput.value = "";
    username.value = "";
    email.value = "";
  }
});

// Add event listener for real-time password validation
passwordInput.addEventListener("input", function () {
  validatePassword(passwordInput.value);
});
