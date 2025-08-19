const CheckBoxdiv = document.querySelector(".checkbox-div");
const hobbies = ["Cricket", "Football", "Cooking"];
let selectCheckbox = [];

function handleCheckboxChange(e, hobby) {
  if (e.target.checked) {
    selectCheckbox.push(hobby);
  } else {
    selectCheckbox = selectCheckbox.filter((item) => item !== hobby);
  }
}

hobbies.forEach((hobby) => {
  const Rowdiv = document.createElement("div");
  Rowdiv.classList.add("check-div");
  const checkbox = document.createElement("input");
  const label = document.createElement("label");
  checkbox.type = "checkbox";
  checkbox.value = hobby;
  label.innerText = hobby;
  Rowdiv.appendChild(checkbox);
  Rowdiv.appendChild(label);
  CheckBoxdiv.appendChild(Rowdiv);

  checkbox.addEventListener("change", (e) => {
    handleCheckboxChange(e, hobby);
  });
});
