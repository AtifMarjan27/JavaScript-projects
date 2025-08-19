document.addEventListener("DOMContentLoaded", () => {
  const picture = document.querySelector(".virat-pic");
  const heart = document.querySelector(".hearticon");
  const likecount = document.getElementById("like-count");

  let count = 1;
  likecount.innerHTML = count;

  picture.addEventListener("dblclick", () => {
    heart.classList.add("show");
    count= count+1;
    likecount.innerHTML = count;
    console.log(count);
    
    setTimeout(() => {
      heart.classList.remove("show");
    }, 1000);
  });
});
