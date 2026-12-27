// Valeur de chaque unité par rapport à l'unité de base (m ou kg)
var facteurs = {
  longueur: { m: 1, km: 1000, cm: 0.01 },
  masse: { kg: 1, g: 0.001, tonne: 1000 }
};
var unites = {
  longueur: ["m", "km", "cm"],
  masse: ["kg", "g", "tonne"],
  temperature: ["°C", "°F", "K"]
};

var categorie = document.getElementById("categorie");
var valeur = document.getElementById("valeur");
var depart = document.getElementById("depart");
var arrivee = document.getElementById("arrivee");
var resultat = document.getElementById("resultat");

// Remplit les deux listes selon la catégorie choisie
function remplirUnites() {
  var liste = unites[categorie.value];
  var options = "";
  for (var i = 0; i < liste.length; i++) {
    options += "<option>" + liste[i] + "</option>";
  }
  depart.innerHTML = options;
  arrivee.innerHTML = options;
  arrivee.selectedIndex = 1;
  convertir();
}

function convertirTemperature(n, de, vers) {
  var celsius = n;
  if (de === "°F") { celsius = (n - 32) * 5 / 9; }
  if (de === "K") { celsius = n - 273.15; }
  if (vers === "°F") { return celsius * 9 / 5 + 32; }
  if (vers === "K") { return celsius + 273.15; }
  return celsius;
}

function convertir() {
  var texte = valeur.value.trim().replace(",", ".");
  var n = Number(texte);
  resultat.className = "";
  if (texte === "" || !isFinite(n)) {
    resultat.className = "erreur";
    resultat.textContent = "Saisissez un nombre.";
    return;
  }
  var r;
  if (categorie.value === "temperature") {
    r = convertirTemperature(n, depart.value, arrivee.value);
  } else {
    var f = facteurs[categorie.value];
    r = n * f[depart.value] / f[arrivee.value];
  }
  // Au maximum 6 chiffres après la virgule
  resultat.textContent = Number(r.toFixed(6)) + " " + arrivee.value;
}

function inverser() {
  var ancien = depart.value;
  depart.value = arrivee.value;
  arrivee.value = ancien;
  convertir();
}

categorie.onchange = remplirUnites;
valeur.oninput = convertir;
depart.onchange = convertir;
arrivee.onchange = convertir;
document.getElementById("inverser").onclick = inverser;

remplirUnites();
