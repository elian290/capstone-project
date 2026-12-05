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

  // Close the menu with the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setMenu(false);
      navToggle.focus();
    }
  });

  // Close the menu if the screen gets wide enough for the full nav
  window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

// ---------- 2. Saved dark mode ----------
const THEME_KEY = "akos-theme";
const themeButton = document.querySelector(".theme-toggle");

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null; // storage can be blocked, so just use the default
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // ignore: the theme still changes for this visit
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);

  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
    themeButton.querySelector(".theme-label").textContent = isDark ? "Light mode" : "Dark mode";
  }
}

// Use the saved choice, or follow the device setting on a first visit
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(getSavedTheme() || (prefersDark ? "dark" : "light"));

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });
}

// ---------- 3. Footer year ----------
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
