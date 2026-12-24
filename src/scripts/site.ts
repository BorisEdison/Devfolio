const root = document.documentElement;
const themeKey = "theme";

const navbar = document.querySelector<HTMLElement>("[data-navbar]");
const menuButton = document.querySelector<HTMLButtonElement>("[data-menu-button]");
const backToTop = document.querySelector<HTMLElement>("[data-back-to-top]");
const themeToggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");

function onScroll(): void {
  const offset = window.scrollY;
  navbar?.classList.toggle("is-scrolled", offset >= 50);
  backToTop?.classList.toggle("is-visible", offset > 500);
}

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if (navbar && menuButton) {
  const setOpen = (open: boolean): void => {
    navbar.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  };
  const isOpen = (): boolean => menuButton.getAttribute("aria-expanded") === "true";

  menuButton.hidden = false;
  menuButton.addEventListener("click", () => {
    setOpen(!isOpen());
  });
  for (const link of navbar.querySelectorAll("#nav-menu a")) {
    link.addEventListener("click", () => {
      setOpen(false);
    });
  }
  navbar.addEventListener("focusout", (event) => {
    if (isOpen() && !navbar.contains(event.relatedTarget as Node | null)) {
      setOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      menuButton.focus();
    }
  });
  window.matchMedia("(min-width: 62em)").addEventListener("change", (event) => {
    if (event.matches) {
      setOpen(false);
    }
  });
}

if (themeToggle) {
  const currentTheme = (): "light" | "dark" => (root.dataset.theme === "light" ? "light" : "dark");
  const showLabel = (): void => {
    const { labelToDark = "", labelToLight = "" } = themeToggle.dataset;
    themeToggle.setAttribute("aria-label", currentTheme() === "dark" ? labelToLight : labelToDark);
  };

  showLabel();
  themeToggle.hidden = false;
  themeToggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(themeKey, next);
    } catch {}
    showLabel();
  });
}
