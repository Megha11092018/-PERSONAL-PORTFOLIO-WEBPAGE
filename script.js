// Typing Effect
const typingText = document.querySelector(".typing");
const words = ["Web Developer", "Designer", "Problem Solver", "Tech Enthusiast"];
let i = 0, j = 0, isDeleting = false;

function typeEffect() {
  if(!typingText) return;
  let current = words[i];
  if (isDeleting) {
    typingText.textContent = current.substring(0, j--);
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  } else {
    typingText.textContent = current.substring(0, j++);
    if (j > current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 100 : 150);
}
typeEffect();

// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-links");

hamburger?.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  hamburger.classList.toggle("active");
});

// Contact Form (Demo Only)
const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("form-status");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  statusMsg.textContent = "Sending...";
  setTimeout(() => {
    statusMsg.textContent = "✅ Message sent successfully!";
    form.reset();
  }, 2000);
});
