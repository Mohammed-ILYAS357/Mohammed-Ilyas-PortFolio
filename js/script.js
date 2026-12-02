// =========================================================
// Portfolio script - Mohammed Ilyas M
// Three small jobs: mobile menu, fade-in on scroll, footer year.
// =========================================================


// ---------- 1. Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// close the menu after tapping a link
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  });
});


// ---------- 2. Fade-in when a section scrolls into view ----------
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  // very old browsers: just show everything
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}


// ---------- 3. Footer year updates itself ----------
document.getElementById("year").textContent = new Date().getFullYear();
