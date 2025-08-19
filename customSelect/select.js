const SelectOption = document.querySelector(".select-Option");
const showOption = document.querySelector(".arrow");
const Languages = document.querySelector(".lang");

const Options = Array.from(SelectOption.children)
console.log(Options);


showOption.addEventListener("click", () => {
  if (SelectOption.classList.contains("select-Option")) {
    showOption.innerHTML = '<i class="material-icons">expand_more</i>';

    SelectOption.classList.remove("select-Option");
    SelectOption.classList.add("show");
  } else {
    showOption.innerHTML = '<i class="material-icons">expand_less</i>';
    SelectOption.classList.remove("show");
    SelectOption.classList.add("select-Option");
  }
});

let SelectedOption = [];
Options.forEach((option)=>{
    option.addEventListener('click',()=>{
        const value = option.children[1]?option.children[1].innerHTML:null
        const Icon = option.children[0].querySelector('i');
        
        console.log(Icon);
        
      if (value && !SelectedOption.includes(value)){
        SelectedOption.push(value);
        Icon.classList.add("checked");
          Icon.classList.remove("Unchecked");
        Languages.textContent = `${SelectedOption.length} Selected`;
        
  
      }
      else{
    SelectedOption = SelectedOption.filter((op) => op !== value);
    console.log(SelectedOption);
    Icon.classList.remove("checked");
    Icon.classList.add("Unchecked");
    Languages.textContent = `${SelectedOption.length} Selected`;
  
        
      }
        
    })
    


})