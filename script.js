window.addEventListener("load", () => {
  
  if (window.location.pathname.includes("home.html")) {
    alert("Welcome to my Portfolio! 👋");
  }
});


const menuIcon = document.querySelector('.menu-icon');
const navList = document.getElementById('navList');


menuIcon.addEventListener('click', () => {
  navList.classList.toggle('show');

  
  if (menuIcon.classList.contains('bx-menu')) {
    menuIcon.classList.replace('bx-menu', 'bx-x');
  } else {
    menuIcon.classList.replace('bx-x', 'bx-menu');
  }
});
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0, 0, 0, 0.8)";
    navbar.style.transition = "0.4s";
  } else {
    navbar.style.background = "transparent";
  }
});


const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Theme toggle
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
