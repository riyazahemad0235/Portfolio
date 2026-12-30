const root = document.documentElement;
const themeButton = document.getElementById("theme");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch {}

setTheme(
  saved ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
);

themeButton.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch {}
});

const filterButtons = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll("[data-type]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((other) =>
      other.setAttribute("aria-pressed", String(other === button)),
    );
    projects.forEach((project) => {
      project.hidden = filter !== "all" && project.dataset.type !== filter;
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
