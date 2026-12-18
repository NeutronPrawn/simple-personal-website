// Personal site — tiny progressive-enhancement script.
// 1) Toggles the [info] details boxes next to each project.
// 2) Fills in the current year in the footer.

document.addEventListener("click", (event) => {
  const toggle = event.target.closest(".info-toggle");
  if (!toggle) return;

  const details = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!details) return;

  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  toggle.textContent = expanded ? "[info]" : "[close]";
  details.hidden = expanded;
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
