const birdParts = [
  {
    part: "Feather",
    hint: "It helps birds stay warm and take to the skies.",
  },
  {
    part: "Beak",
    hint: "Birds use this to pick up food or build nests.",
  },
  {
    part: "Claw",
    hint: "Birds of prey use these to grab onto their meals.",
  },
  {
    part: "Wing",
    hint: "Without this, birds wouldn't be able to soar through the air.",
  },
  {
    part: "Tail",
    hint: "Birds use this to steer while flying.",
  },
  {
    part: "Crest",
    hint: "This fancy feather feature is often seen in parrots and cockatoos.",
  },
];

const Word = document.querySelector(".word");
const HintWord = document.querySelector(".Hint");
const Time = document.querySelector(".Time");
const btn1 = document.querySelector(".btn1");
const btn2 = document.querySelector(".btn2");
const InputWord = document.querySelector(".InputWord");
const bodydiv = document.querySelector('.body-div')
const firstDiv = document.getElementsByTagName("div")[0];
const divs = document.getElementsByTagName("div");
const lastDiv = divs[divs.length - 1];
const message = document.querySelector(".message");








let TimeSecond = 30;
let currentWorld;
let showModal = false;

firstDiv.classList.add(showModal ? "Opacity-class" : "body-div");
lastDiv.classList.add(showModal ? "modals-content" : "modal-content");

function InitGame() {
  let RandomObject = birdParts[Math.floor(Math.random() * birdParts.length)];
  Time.textContent = TimeSecond;
  let splitword = RandomObject.part.split("");
  currentWorld = RandomObject.part.trim().toUpperCase(); 


  for (let i = splitword.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = splitword[i];
    splitword[i] = splitword[j];
    splitword[j] = temp;
  }

  Word.textContent = splitword.join("   ").toUpperCase();
  HintWord.textContent = `Hint: ${RandomObject.hint}`;
}

InitGame();

btn1.addEventListener("click", () => {
  InitGame();
});

// Function to update classes based on the showModal state
function updateModalClasses() {
  firstDiv.classList.toggle("Opacity-class", showModal);
  lastDiv.classList.toggle("modals-content", showModal);
}

// Call this function whenever the modal needs to be shown/hidden
function checkGuess() {
  let userGuess = InputWord.value.trim().toUpperCase();

  if (userGuess === currentWorld) {
    showModal = true;
    message.textContent = "You won";
    InputWord.value = "";
    InitGame();
  } else {
    showModal = true;
    message.textContent = "You Lost";
    InputWord.value = "";
  }

  // Update the modal classes when showModal changes
  updateModalClasses();
}

// Event listener for the button to check the guess
btn2.addEventListener("click", () => {
  checkGuess();
});

// Call updateModalClasses() to make sure classes are updated dynamically
