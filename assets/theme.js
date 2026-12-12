const themeButton = document.querySelector("[data-theme-toggle]");

function updateThemeButton() {
  if (!themeButton) return;
  const dark = document.documentElement.dataset.theme === "dark";
  const thai = document.documentElement.lang === "th";
  const label = dark
    ? thai ? "เปลี่ยนเป็นโหมดสว่าง" : "Switch to light mode"
    : thai ? "เปลี่ยนเป็นโหมดมืด" : "Switch to dark mode";
  themeButton.setAttribute("aria-label", label);
  themeButton.title = label;
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.querySelector("span").textContent = dark ? "☀" : "☾";
}

updateThemeButton();
themeButton?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  updateThemeButton();
});

document.querySelectorAll("[data-language-toggle]").forEach((button) => {
  button.addEventListener("click", () => requestAnimationFrame(updateThemeButton));
});
