const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
const mq = window.matchMedia("(max-width: 719px)");

if (toggle && links) {
  const setClosed = () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menú";
    links.hidden = mq.matches;
  };

  const openMenu = () => {
    links.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.textContent = "Cerrar";
    requestAnimationFrame(() => links.classList.add("is-open"));
  };

  setClosed();
  mq.addEventListener("change", setClosed);

  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) setClosed();
  });

  toggle.addEventListener("click", () => {
    if (links.classList.contains("is-open")) setClosed();
    else openMenu();
  });
}
