const toggleNav = document.querySelector('[aria-controls="primary-nav"]');
const doc = document.documentElement;

const toggleTheme = document.querySelector("#theme-toggle");

function toogleTheme() {
  const currentMood = document.documentElement.getAttribute("data-theme");

  currentMood === "dark"
    ? doc.setAttribute("data-theme", "light")
    : doc.setAttribute("data-theme", "dark");
}

toggleTheme.addEventListener("click", toogleTheme);

const primaryNav = document.querySelector("#primary-nav");

toggleNav.addEventListener("click", () => {
  const isExpanded = toggleNav.getAttribute("aria-expanded");

  if (isExpanded === "false") {
    toggleNav.setAttribute("aria-expanded", "true");
  } else {
    toggleNav.setAttribute("aria-expanded", "false");
  }
});

const resizeObserver = new ResizeObserver((entries) => {
  document.body.classList.add("resize-animation-stopper");

  // cleanup after animation
  requestAnimationFrame(() => {
    document.body.classList.remove("resize-animation-stopper");
  });
});

resizeObserver.observe(document.body);
