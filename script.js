let images = [];
let currentIndex = 0;

function openPopup(img) {
  images = Array.from(document.querySelectorAll(".gallery img"));
  currentIndex = images.indexOf(img);

  document.getElementById("popup").style.display = "flex";
  document.getElementById("popup-img").src = img.src;
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function changeImage(direction) {
  currentIndex += direction;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  document.getElementById("popup-img").src = images[currentIndex].src;
}

/* ===== MOBILE SWIPE SUPPORT ===== */
let startX = 0;
let endX = 0;

const popup = document.getElementById("popup");

popup.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

popup.addEventListener("touchend", e => {
  endX = e.changedTouches[0].clientX;
  let diff = startX - endX;

  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      changeImage(1);   // swipe left
    } else {
      changeImage(-1);  // swipe right
    }
  }
});