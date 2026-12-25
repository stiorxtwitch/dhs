// LOGO : colle ici le lien direct de ton image (ou laisse "logo.png")
const LOGO_URL = "https://i.imgur.com/S5N5Tpl.png";

// COLLE TON LIEN GOOGLE FORMS ENTRE LES GUILLEMETS
const LIEN_FORMULAIRE = "https://docs.google.com/forms/d/e/1FAIpQLSfRJPwQSYnenTg9PUQmsRsMm6YR8nQwUk9-oNXa9WDvw_7pUw/viewform";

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

// Applique le logo sur toute la page
document.querySelectorAll('img[src="logo.png"]').forEach(img => img.src = LOGO_URL);
const icone = document.querySelector('link[rel="icon"]');
if (icone) icone.href = LOGO_URL;
if (LOGO_URL !== "logo.png") {
  document.documentElement.style.setProperty("--logo", `url("${LOGO_URL}")`);
}
