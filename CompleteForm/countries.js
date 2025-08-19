const countries = ["Pakistan", "Bangladesh", "India", "Afghanistan"];

const Options = document.getElementById("cars");
countries.forEach((country) => {
  const option = document.createElement("option");
  option.value = country;
  option.textContent = country;
  Options.appendChild(option);
});
