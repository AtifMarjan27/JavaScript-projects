const Customer = [
  {
    name: "Atif",
    LastName: "Khan",
    Age: 21,
  },
  {
    name: "Usama",
    LastName: "Khan",
    Age: 25,
  },
  {
    name: "Taimoor",
    LastName: "Khan",
    Age: 23,
  },
];

const List = document.querySelector(".list");
const SearchINPUT = document.querySelector("#searchInput");

// Function to render customers
function renderCustomers(customers) {
  List.innerHTML = ""; 

  customers.forEach((cst) => {
    const customerWrapper = document.createElement("div");
    customerWrapper.classList.add("listAll");

    const allUser = document.createElement("p");
    allUser.innerHTML = cst.name;

    const lastNAME = document.createElement("p");
    lastNAME.innerHTML = cst.LastName;

    const age = document.createElement("p");
    age.innerHTML = cst.Age;

    customerWrapper.appendChild(allUser);
    customerWrapper.appendChild(lastNAME);
    customerWrapper.appendChild(age);

    List.appendChild(customerWrapper);
  });
}

renderCustomers(Customer);

SearchINPUT.addEventListener("input", () => {
  const searchQuery = SearchINPUT.value.toLowerCase(); 
  const filteredCustomers = Customer.filter((cts) =>
    cts.name.toLowerCase().includes(searchQuery)
  );
  

  renderCustomers(filteredCustomers); 
});
