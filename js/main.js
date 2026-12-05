// Akos Shito House: shared scripts for every page
// 1. Mobile menu toggle
// 2. Dark mode that is saved between visits
// 3. Current year in the footer

// ---------- 1. Mobile menu toggle ----------
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  const toggleLabel = navToggle.querySelector(".visually-hidden");

  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    toggleLabel.textContent = open ? "Close menu" : "Open menu";
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
  });
}

