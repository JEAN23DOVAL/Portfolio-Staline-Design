document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");

  // Générer 25 bulles
  for (let i = 0; i < 25; i++) {
    const bubble = document.createElement("span");
    bubble.classList.add("bubble");

    // Taille aléatoire (20px à 100px)
    const size = Math.random() * 80 + 20;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;

    // Position horizontale aléatoire
    bubble.style.left = `${Math.random() * 100}%`;

    // Durée & délai aléatoires
    bubble.style.animationDuration = `${8 + Math.random() * 12}s`; // 8s à 20s
    bubble.style.animationDelay = `${Math.random() * 5}s`;

    // Trajectoire courbe aléatoire (déviation gauche/droite)
    const drift = Math.random() * 300 - 150; // entre -150px et +150px
    bubble.style.setProperty("--drift-x", `${drift}px`);

    // Ajout dans le Hero
    hero.appendChild(bubble);
  }
});

/**
 * Elle fait dans la conception et impréssion des flyers, logos, banderoles, bâche et plein d'autres encore.
 * Et aussi elle fait de la maintenance informatique en reparent des ordinateurs et autres. 
 * 
 */

const texts = ["DESIGNER GRAPHIQUE", "TECHNICIENNE INFORMATIQUE"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

const textElement = document.querySelector(".typing .text");

function type() {
  if (count === texts.length) {
    count = 0;
  }

  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  textElement.textContent = letter;

  if (letter.length === currentText.length) {
    setTimeout(erase, 3000); // pause avant effacement
  } else {
    setTimeout(type, 100); // vitesse écriture
  }
}

function erase() {
  letter = currentText.slice(0, --index);
  textElement.textContent = letter;

  if (letter.length === 0) {
    count++;
    setTimeout(type, 500); // pause avant mot suivant
  } else {
    setTimeout(erase, 50); // vitesse effacement
  }
}

type(); // lancer l’animation