
// ====== Typing Text Animation ======
const text = "I’m Bereket Tilahun — a passionate Computer Science student at Wolaita Sodo University.";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing-text").textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 70);
  }
}
window.onload = typeEffect;

// ====== Responsive Menu Toggle ======
const menuToggle = document.getElementById("menu-toggle");
const navList = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("active");
  menuToggle.classList.toggle("open");
