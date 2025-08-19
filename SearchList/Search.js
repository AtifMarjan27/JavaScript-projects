
const listItems = document.querySelectorAll("li");
//const array = Array.from(listItems)
const array = [...listItems]
const Ul = document.querySelector('ul');
const SearchInput = document.querySelector(".search");







SearchInput.addEventListener('input',()=>{
   
    let SearchQuery = SearchInput.value.toLowerCase();
    console.log(SearchQuery);
    
    let FilterList = array.filter((itm) =>
      itm.textContent.toLowerCase().includes(SearchQuery)
    );
        console.log(FilterList);
        
    GetFilterList(FilterList)
   
})

function GetFilterList (list){
     Ul.innerHTML = "";
    list.forEach((item)=>{
      const li = document.createElement("li");
      li.textContent = item.textContent; 
      Ul.appendChild(li); 
    })
}