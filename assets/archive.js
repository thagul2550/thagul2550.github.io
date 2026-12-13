const form = document.querySelector("#filters");
const search = document.querySelector("#search"),
  year = document.querySelector("#year"),
  topic = document.querySelector("#topic");
const buttons = [...form.querySelectorAll("[data-kind]")],
  groups = [...document.querySelectorAll(".year")],
  rows = [...document.querySelectorAll(".record")];
const params = new URLSearchParams(location.search);
let kind =
  buttons.find((b) => b.dataset.kind === params.get("type"))?.dataset.kind ||
  "all";
for (const select of [year, topic]) {
  if ([...select.options].some((o) => o.value === params.get(select.id)))
    select.value = params.get(select.id);
}
search.value = params.get("q") || "";
function apply(update = true) {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  buttons.forEach((b) =>
    b.setAttribute("aria-pressed", String(kind === b.dataset.kind)),
  );
  let count = 0;
  for (const row of rows) {
    const data = row.dataset;
    const text = [
      row.querySelector("h3").textContent,
      row.querySelector("p").textContent,
      ...Array.from(row.querySelectorAll(".tags span"), (el) => el.textContent),
      data.type,
      data.year,
      data.topic,
    ]
      .join(" ")
      .toLowerCase();
    row.hidden = !(
      (kind === "all" || data.type.split(" ").includes(kind)) &&
      (topic.value === "all" || data.topic.split(" ").includes(topic.value)) &&
      (year.value === "all" || data.year === year.value) &&
      words.every((w) => text.includes(w))
    );
    if (!row.hidden) count++;
  }
  for (const group of groups)
    group.hidden = !group.querySelector(".record:not([hidden])");
  form.querySelector("output").textContent = count
    ? count + " " + (count === 1 ? "entry" : "entries")
    : "No matches. Try another filter.";
  if (update) {
    const url = new URL(location.href);
    url.hash = "";
    for (const [key, value] of Object.entries({
      type: kind,
      topic: topic.value,
      year: year.value,
      q: search.value.trim(),
    })) {
      if (!value || value === "all") url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    }
    history.replaceState(null, "", url);
  }
}
form.hidden = false;
apply(false);
buttons.forEach((b) =>
  b.addEventListener("click", () => {
    kind = b.dataset.kind;
    apply();
  }),
);
form.addEventListener("input", () => apply());
form.addEventListener("submit", (e) => e.preventDefault());
form.addEventListener("reset", (e) => {
  e.preventDefault();
  kind = "all";
  year.value = topic.value = "all";
  search.value = "";
  apply();
  search.focus();
});
const dialog = document.querySelector("dialog"),
  image = dialog.querySelector("img");
for (const link of document.querySelectorAll(".cert")) {
  link.addEventListener("click", (e) => {
    if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || !dialog.showModal)
      return;
    e.preventDefault();
    const row = link.closest(".record");
    const title =
      link.dataset.certificateTitle ||
      row.querySelector("h3").textContent + " · " + row.dataset.year;
    dialog.querySelector("b").textContent = title;
    image.alt = title;
    dialog.querySelector(".preview-error").hidden = true;
    image.onload = () => {
      dialog.querySelector(".preview-error").hidden = true;
    };
    image.onerror = () => {
      dialog.querySelector(".preview-error").hidden = false;
    };
    const original = dialog.querySelector(".preview-open");
    original.href = link.href;
    original.hidden = false;
    image.src = link.href;
    dialog.showModal();
  });
}
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
