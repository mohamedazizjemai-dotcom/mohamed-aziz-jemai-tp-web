// Les tâches enregistrées, ou un tableau vide la première fois
var taches = JSON.parse(localStorage.getItem("taches")) || [];
var champ = document.getElementById("tache");
var liste = document.getElementById("liste");
var erreur = document.getElementById("erreur");

function enregistrer() {
  localStorage.setItem("taches", JSON.stringify(taches));
  afficher();
}

function creerLigne(i) {
  var ligne = document.createElement("li");

  var caseCocher = document.createElement("input");
  caseCocher.type = "checkbox";
  caseCocher.checked = taches[i].terminee;
  caseCocher.setAttribute("aria-label", "Terminer : " + taches[i].texte);
  caseCocher.onchange = function () {
    taches[i].terminee = caseCocher.checked;
    enregistrer();
  };

  var texte = document.createElement("span");
  texte.textContent = taches[i].texte;
  if (taches[i].terminee) {
    texte.className = "terminee";
  }

  var bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Supprimer";
  bouton.onclick = function () {
    taches.splice(i, 1);
    enregistrer();
  };

  ligne.appendChild(caseCocher);
  ligne.appendChild(texte);
  ligne.appendChild(bouton);
  return ligne;
}

function afficher() {
  var restantes = 0;
  liste.innerHTML = "";
  for (var i = 0; i < taches.length; i++) {
    liste.appendChild(creerLigne(i));
    if (!taches[i].terminee) {
      restantes++;
    }
  }
  document.getElementById("restantes").textContent = "Tâches restantes : " + restantes;
}

// Se déclenche avec le bouton ou la touche Entrée
document.getElementById("formulaire").onsubmit = function (event) {
  event.preventDefault();
  var texte = champ.value.trim();
  if (texte === "") {
    erreur.textContent = "Écrivez une tâche avant d'ajouter.";
    return;
  }
  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false });
  champ.value = "";
  enregistrer();
};

afficher();
