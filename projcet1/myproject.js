let previousDiv = null; // Keep track of the previously clicked div

const divs = document.querySelectorAll("div");
const parentDiv = document.createElement("div");
parentDiv.className = "Main-div";


divs.forEach((div) => {
  parentDiv.appendChild(div);
});

document.body.appendChild(parentDiv);


divs.forEach((div) => {
  div.style.width = "200px";
  div.style.height = "200px";
  div.style.border = `2px solid ${div.id}`;
  div.style.display = "flex";
  div.style.flexDirection = "column";
  div.style.alignItems = "center";
  div.style.justifyContent = "center";
  div.style.cursor = "pointer";
  div.style.color = div.id;
  div.style.fontSize = "25px";

  div.addEventListener("click", (e) => {
    console.log(e.target);
    
    // Check if the clicked div is the same as the previously clicked div
    if (previousDiv === e.target) {
      // Reset background color and styles
      document.body.style.backgroundColor = "#212121";
      e.target.style.border = `2px solid ${e.target.id}`;
      e.target.style.color = e.target.id;
      previousDiv = null; // No div is selected now
    } else {
      // Reset the previously clicked div's styles if it exists
      if (previousDiv) {
        previousDiv.style.border = `2px solid ${previousDiv.id}`;
        previousDiv.style.color = previousDiv.id;
      }

      // Set styles for the currently clicked div
      document.body.style.backgroundColor = e.target.id;
      e.target.style.border = "2px solid #212121";
      e.target.style.color = "#fff";

      // Update previousDiv to the currently clicked div
      previousDiv = e.target;
    }
  });
});
