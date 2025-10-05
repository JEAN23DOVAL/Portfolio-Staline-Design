// Tableau contenant les informations des slides
const slides = [
    {
        img: "../assets/images/about-img/IMG-20231201-WA0014_2-removebg-preview.png",
        subtitle: "JE SUIS DISPONIBLE POUR UN PROJET DE",
        titleWord: "DESIGN GRAPHIQUE",
        Text: `Je crée des identités visuelles fortes : logos, flyers, affiches et supports sur-mesure pour donner vie à votre marque. Chaque projet est pensé pour capter l’attention et marquer les esprits.`
    },
    {
        img: "../assets/images/about-img/IMG-20250428-WA0017-removebg-preview.png",
        subtitle: "JE SUIS DISPONIBLE POUR UN PROJET DE",
        titleWord: "MAINTENANCE INFORMATIQUE",
        Text: `J’assure la réparation, l’optimisation et la sécurité de vos équipements informatiques. Un service fiable et réactif pour garantir la performance et la tranquillité de votre entreprise.`
    }
]

// Récupération des éléments du DOM
const aboutImage = document.querySelector('.about-image');
const aboutSubtitle = document.querySelector('.about-subtitle');
const aboutSubtititleWord = document.querySelector('.subtitle-word');
const aboutText = document.querySelector('.about-text');

/* Créons une fonctions qui devra nous permettre de changer les slides en  
    * changeant l'attribut src de l'image
    * En remplacant le texte du sous-titre et du travail
    * En remplacant le contenu du paragraphe
*/

function showSlider(index) {
    aboutImage.src = slides[index].img;
    // On génère le h2 avec un span à l'intérieur
    aboutSubtitle.innerHTML =
    `${slides[index].subtitle} <span class="subtitle-word">${slides[index].titleWord}</span>`;
    aboutText.textContent = slides[index].Text;
}

let currentSlide = 0; // L'index du slide actuel
showSlider(currentSlide); // Afficher le premier slide

setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length; // Passer au slide suivant
    showSlider(currentSlide); // Afficher le slide actuel
}, 15000); // Changer de slide toutes les 4 secondes

// Compteur animé pour la section stats
function animateStats() {
  const stats = document.querySelectorAll('.about-card .card-number');
  stats.forEach(stat => {
    const target = +stat.getAttribute('data-target');
    let count = 0;
    const increment = Math.ceil(target / 80);
    function update() {
      count += increment;
      if (count < target) {
        stat.textContent = count.toLocaleString();
        requestAnimationFrame(update);
      } else {
        stat.textContent = target.toLocaleString();
      }
    }
    update();
  });
}
let statsAnimated = false;
window.addEventListener('scroll', () => {
  const statsSection = document.getElementById('about-me');
  if (!statsAnimated && statsSection) {
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      animateStats();
      statsAnimated = true;
    }
  }
});