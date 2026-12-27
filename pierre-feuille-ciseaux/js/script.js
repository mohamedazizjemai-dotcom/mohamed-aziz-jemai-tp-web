var choixPossibles = ["pierre", "feuille", "ciseaux"];
var scoreJoueur = 0;
var scoreOrdi = 0;
var message = document.getElementById("message");

function afficherScores() {
  document.getElementById("score-joueur").textContent = scoreJoueur;
  document.getElementById("score-ordi").textContent = scoreOrdi;
}

function jouer(joueur) {
  var ordi = choixPossibles[Math.floor(Math.random() * 3)];
  var resultat;
  if (joueur === ordi) {
    resultat = "Égalité !";
  } else if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    resultat = "Gagné !";
    scoreJoueur++;
  } else {
    resultat = "Perdu !";
    scoreOrdi++;
  }
  message.textContent = "L'ordinateur a choisi " + ordi + ". " + resultat;
  afficherScores();
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  message.textContent = "Choisissez pour commencer.";
  afficherScores();
}

document.getElementById("pierre").onclick = function () { jouer("pierre"); };
document.getElementById("feuille").onclick = function () { jouer("feuille"); };
document.getElementById("ciseaux").onclick = function () { jouer("ciseaux"); };
document.getElementById("reinitialiser").onclick = reinitialiser;
