const images = document.querySelectorAll(".carimg");
let currentIndex = 0;

function showNextImage() {
  // Hide all images
  images.forEach((img) => (img.style.display = "none"));

  // Show the next image
  currentIndex = (currentIndex + 1) % images.length; // Cycle back to 0 after the last image
  images[currentIndex].style.display = "block";
}

// Initially show the first image
images[0].style.display = "block";

// Set interval to cycle through images every 2 seconds
setInterval(showNextImage, 2000);
