const formdata = {
  name: "",
  lastName: "",
  country:"",
  favLanguage: "",
  hobbies: "",
};
const AddBtn = document.querySelector(".add-btn");
const from = document.querySelector('form')
AddBtn.addEventListener('click',()=>{
    from.style.display = 'flex'
})
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name-input").value;
  const lastName = document.getElementById("lastname-input").value;
  const country = document.getElementById("cars").value;

  const favLanguage = document.querySelector(
    'input[name="fav_language"]:checked'
  )?.value;

  if (
    !name ||
    !lastName ||
    !country ||
    !favLanguage ||
    selectCheckbox.length === 0
  ) {
    alert("Please fill in all fields!");
    return;
  }

  console.log("Name:", name);
  console.log("Last Name:", lastName);
  console.log("Country:", country);
  console.log("Favorite Language:", favLanguage);
  console.log("Hobbies:", selectCheckbox.join(", "));

  formdata.name = name
  formdata.lastName = lastName
  formdata.country = country
  formdata.favLanguage = favLanguage
  formdata.hobbies = selectCheckbox
  localStorage.setItem('formdata',JSON.stringify(formdata))
  console.log(formdata);

  from.style.display = "none"
  this.reset();
  selectCheckbox = [];
  
});

const countries = ["Pakistan", "Bangladesh", "India", "Afghanistan"];

const Options = document.getElementById("cars");
countries.forEach((country) => {
  const option = document.createElement("option");
  option.value = country;
  option.textContent = country;
  Options.appendChild(option);
});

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
