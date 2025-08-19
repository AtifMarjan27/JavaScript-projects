const page = document.querySelector(".pagination");
const click = document.getElementsByClassName("p-tag")[0];
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

const TotalLength = 20;
let currentPage = 1;
const pagination = Array.from({ length: TotalLength });

pagination.forEach((_, index) => {
  const button = document.createElement("button");
  button.innerText = index + 1;
  click.innerHTML = 1;
 

  index === 0 ? button.classList.add("active") : button.classList.add("add");
  button.addEventListener('click',()=>{
    setpage(index+1)
    click.innerHTML = index+1
  })
    page.appendChild(button);
});

function setpage(pageNumber) {
  currentPage = pageNumber;
    const buttons = page.children;
   const childpagination =  Array.from(buttons)
   
    childpagination.forEach((btn,index)=>{

   pageNumber===index+1?btn.classList.add('active'):btn.classList.remove('active')
    })
    
    
}

    next.addEventListener('click',()=>{
        if(currentPage < TotalLength){
            setpage(currentPage+1)
            click.innerHTML = currentPage
        }
    })

    prev.addEventListener('click',()=>{
        if(currentPage > 0){
            setpage(currentPage-1)
            
            click.innerHTML = currentPage
        }
        
    })
