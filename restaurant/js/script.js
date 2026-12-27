// Menu hamburger
const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
burger.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  burger.setAttribute("aria-expanded", ouvert);
});

// Validation de la réservation
const formulaire = document.querySelector("#formulaire");
formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = document.querySelector("#nom").value.trim();
  const date = document.querySelector("#date").value;
  const personnes = Number(document.querySelector("#personnes").value);
  const retour = document.querySelector("#retour");
  const aujourdhui = new Date().toLocaleDateString("en-CA");

  if (!nom || date < aujourdhui || !Number.isInteger(personnes) || personnes < 1 || personnes > 20) {
    retour.textContent = "Vérifiez le nom, la date et le nombre (1 à 20).";
    return;
  }
  retour.textContent = `Merci ${nom}, votre réservation est validée.`;
  formulaire.reset();
});
