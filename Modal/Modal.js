const Btn = document.querySelector(".btnopn");
const Modal = document.querySelector(".Modal");
const ModalContent = document.querySelector(".ModalContent");

// Open the modal
Btn.addEventListener("click", () => {
  Modal.style.display = "flex";
  Modal.style.opacity = "0.5";
  Modal.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
});

Modal.addEventListener("click", (event) => {
  
  if (!ModalContent.contains(event.target)) {
    Modal.style.display = "none";
    console.log(event.target);
    
  }
});
