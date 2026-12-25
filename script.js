// COLLE TON LIEN GOOGLE FORMS ENTRE LES GUILLEMETS
const LIEN_FORMULAIRE = "";

const menu = document.getElementById("menu");
menu.addEventListener("click", () => {
  const open = document.querySelector("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

const zone = document.getElementById("form");
if (zone && LIEN_FORMULAIRE) {
  const url = new URL(LIEN_FORMULAIRE);
  url.searchParams.set("embedded", "true");
  const iframe = document.createElement("iframe");
  iframe.src = url.href;
  iframe.title = "Formulaire de candidature (Google Forms)";
  zone.replaceChildren(iframe);
}
