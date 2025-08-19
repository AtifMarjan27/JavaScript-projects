const IMAGES = [
  {
    story:
      "https://cdn.pixabay.com/photo/2021/11/05/12/27/woman-6771288_1280.jpg",
    dp: "https://cdn.pixabay.com/photo/2021/11/05/12/27/woman-6771288_1280.jpg",
  },
  {
    story:
      "https://cdn.pixabay.com/photo/2021/07/21/04/35/woman-6482214_1280.jpg",
    dp: "https://cdn.pixabay.com/photo/2021/07/21/04/35/woman-6482214_1280.jpg",
  },
  {
    story:
      "https://cdn.pixabay.com/photo/2017/08/06/15/13/woman-2593366_1280.jpg",
    dp: "https://cdn.pixabay.com/photo/2017/08/06/15/13/woman-2593366_1280.jpg",
  },
  {
    story:
      "https://cdn.pixabay.com/photo/2015/09/03/08/04/photographer-920128_1280.jpg",
    dp: "https://cdn.pixabay.com/photo/2015/09/03/08/04/photographer-920128_1280.jpg",
  },
  {
    story:
      "https://cdn.pixabay.com/photo/2015/09/03/08/04/photographer-920128_1280.jpg",
    dp: "https://cdn.pixabay.com/photo/2015/09/03/08/04/photographer-920128_1280.jpg",
  },
];


const createStor = document.querySelector(".story-div");
const storydiv = document.querySelector(".story-main");
const fullSizeImg = document.querySelector(".full-img");

const handleImageClick = (imgsrc) =>{
  fullSizeImg.src = imgsrc;
  fullSizeImg.style.display = "block";
  createStor.style.display = "none";

  setTimeout(() => {
    fullSizeImg.style.display = "none";
    createStor.style.display = "flex";
  }, 1000); 
}

IMAGES.forEach((story)=>{
   const images = document.createElement('img')
   images.classList.add("story-img");
   images.src = story.story;
 
   images.alt = 'photo'
   createStor.appendChild(images)

   images.addEventListener('click',()=>{
   handleImageClick(images.src)
   })

    
})