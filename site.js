const menu = document.querySelector("nav button");
const links = document.querySelector("#links");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  links.hidden = !open;
}
menu.addEventListener("click", () => toggleMenu(links.hidden));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !links.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});
const strip = document.querySelector(".strip");
const copy = strip.firstElementChild.cloneNode(true);
copy.setAttribute("aria-hidden", "true");
strip.append(copy);
