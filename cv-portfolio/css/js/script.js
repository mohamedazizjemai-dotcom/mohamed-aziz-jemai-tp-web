// Mode sombre / clair
const theme = document.querySelector("#theme");
theme.addEventListener("click", () => {
  const sombre = document.body.classList.toggle("sombre");
  theme.textContent = sombre ? "Mode clair" : "Mode sombre";
});

// Retour en haut
document.querySelector("#haut").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Validation du formulaire
const formulaire = document.querySelector("#formulaire");
formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = document.querySelector("#nom").value.trim();
  const email = document.querySelector("#email");
  const message = document.querySelector("#message").value.trim();
  const retour = document.querySelector("#retour");

  if (!nom || !message || !email.value.trim() || !email.validity.valid) {
    retour.textContent = "Remplissez tous les champs avec un e-mail valide.";
    return;
  }
  retour.textContent = "Merci, votre message est validé.";
  formulaire.reset();
});
