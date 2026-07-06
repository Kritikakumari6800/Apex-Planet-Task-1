// ===========================
// Task 3: Add Basic JavaScript for Interactivity
// Objective: Implement simple interactions using JavaScript
// ===========================

// --- Alert Button Function ---
// Triggered when the user clicks the "Click Me!" button in index.html
function showAlert() {
  alert("🎉 Hello! JavaScript is working!\n\nYou just triggered an interactive event using JavaScript.");
}

// --- Bonus: Highlight nav links on scroll ---
window.addEventListener("scroll", function () {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.style.color = "#a8d8cc"; // reset
    if (link.getAttribute("href") === "#" + currentSection) {
      link.style.color = "white"; // highlight active
    }
  });
});

// --- Bonus: Log a welcome message in the browser console ---
console.log("✅ script.js loaded successfully! Welcome to Basics of Web Development.");
