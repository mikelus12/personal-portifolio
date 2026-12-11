(() => {
  // Mobile navigation toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && primaryNav) {
    const setMenuOpen = (isOpen) => {
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      primaryNav.classList.toggle("is-open", isOpen);
    };

    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  // Light / Dark theme toggle
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", "true");
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";

      if (nextTheme === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }

      themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
      localStorage.setItem("theme", nextTheme);
    });
  }

  // CV button feedback (replace with real PDF href when ready)
  const cvButton = document.getElementById("cv-button");
  const cvFeedback = document.getElementById("cv-feedback");

  if (cvButton && cvFeedback) {
    cvButton.addEventListener("click", () => {
      cvFeedback.textContent = "CV PDF not attached yet — link your file in index.html.";
    });
  }

  // Footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
