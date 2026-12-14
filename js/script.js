const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open or close the menu on phones
menuToggle.addEventListener("click", function () {
  const open = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(open));
});

// Close the menu after picking a section
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
