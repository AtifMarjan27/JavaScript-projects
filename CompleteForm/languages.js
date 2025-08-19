const languages = ["Javascript", "Java", "Python", "C#"];

const FormsInputs = document.querySelector(".form-inputs");
languages.forEach((language) => {
  const input = document.createElement("input");
  const label = document.createElement("label");
  input.value = language;
  input.name = "fav_language";
  input.type = "radio";
  label.innerText = language;
  FormsInputs.appendChild(input);
  FormsInputs.appendChild(label);
});
