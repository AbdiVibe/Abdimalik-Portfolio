////////////////////////////////////////////////////
// Dark / Light Theme Toggle + Save Preference
////////////////////////////////////////////////////
const themeBtn = document.getElementById("theme-toggle");
const icon = themeBtn.querySelector("i");
const savedTheme = localStorage.getItem("theme");

// Apply saved theme on load
if (savedTheme === "light") {
  document.body.classList.add("light-mode");
  icon.classList.replace("fa-moon", "fa-sun");
} else {
  icon.classList.replace("fa-sun", "fa-moon");
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  localStorage.setItem("theme", isLight ? "light" : "dark");

  // Animate icon swap
  icon.classList.add("fade");
  setTimeout(() => {
    icon.classList.remove("fa-moon", "fa-sun");
    icon.classList.add(isLight ? "fa-sun" : "fa-moon");
    icon.classList.remove("fade");
  }, 200);
});

////////////////////////////////////////////////////
// Mobile Navigation Menu
////////////////////////////////////////////////////
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuBtn.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuBtn.classList.remove("active");
  });
});

////////////////////////////////////////////////////
// Typing Animation
////////////////////////////////////////////////////
const typing = document.getElementById("typing-text");
const roles = [
  "Software Engineering Student",
  "Cybersecurity Enthusiast",
  "Future Software Engineer",
  "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
  const current = roles[roleIndex];

  if (!deleting) {
    typing.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) {
      deleting = true;
      setTimeout(typingEffect, 1500);
      return;
    }
  } else {
    typing.textContent = current.substring(0, charIndex--);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typingEffect, deleting ? 40 : 90);
}
typingEffect();

////////////////////////////////////////////////////
// Scroll Reveal Animation
////////////////////////////////////////////////////
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Trigger on load