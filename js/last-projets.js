// 1) Tableau d'images (10+ images)
const images = [
    "assets/images/projets-img/projet2.jpg",
    "assets/images/projets-img/projet4.jpg",
    "assets/images/projets-img/projet5.png",
    "assets/images/projets-img/projet6.png",
    "assets/images/projets-img/projet7.png",
    "assets/images/projets-img/projet8.png",
    "assets/images/projets-img/projet9.png",
    "assets/images/projets-img/projet10.jpg",
    "assets/images/projets-img/projet11.png",
    "assets/images/projets-img/projet12.png",
    "assets/images/projets-img/projet13.png",
    "assets/images/projets-img/projet14.png",
    "assets/images/projets-img/projet15.png",
    "assets/images/projets-img/projet17.png",
    "assets/images/projets-img/projet18.png",
    "assets/images/projets-img/projet21.png",
    "assets/images/projets-img/projet23.jpg",
    "assets/images/projets-img/projet24.png"
];

/* combien d'items visibles de chaque côté (ici 3 gauche + 3 droite) */
let SIDE_VISIBLE = 3;
/* interval autoplay en ms */
const AUTOPLAY_DELAY = 6000;

/* ========= RÉFÉRENCES DOM ========= */
const rail = document.querySelector(".projets-images");               // conteneur du carousel
const centerEl = rail.querySelector(".projets-item.center");         // l'élément central déjà présent en HTML
const centerImg = centerEl.querySelector("img");                     // <img> du centre
const btnPrev = document.querySelector(".projets-buttons .prev");    // bouton précédent
const btnNext = document.querySelector(".projets-buttons .next");    // bouton suivant
const btnPause = document.querySelector(".projets-buttons .pause");  // bouton pause

/* ========= ÉTAT ========= */
let currentIndex = 0;   // index de l'image centrale dans `images[]`
let autoTimer = null;   // handle pour setInterval
let isPaused = false;   // autoplay en pause ou non

/* ========= UTILITAIRES ========= */

/* retourne le nom de fichier (last segment) d'un chemin */
function filename(path) {
    return path.split("/").pop();
}

/* tente de deviner currentIndex en regardant l'image centrale déjà présente dans le HTML.
   Si la source de la center image correspond à une entrée du tableau images[], on initialise currentIndex.
   Sinon on garde currentIndex = 0 par défaut. */
(function detectInitialIndex() {
  const htmlSrc = centerImg.getAttribute("src") || "";
  if (!htmlSrc) {
    // pas d'image dans le HTML -> on place la première image du tableau
    centerImg.src = images[0];
    currentIndex = 0;
    return;
  }
  const base = filename(htmlSrc);
  const found = images.findIndex(p => filename(p) === base);
  if (found !== -1) {
    currentIndex = found;
  } else {
    // image du HTML non trouvée dans le tableau -> on remplace par la première
    centerImg.src = images[0];
    currentIndex = 0;
  }
})();

/* ========= RENDER ========= */

/*
  renderCarousel()
  - supprime les anciens éléments "side"
  - crée 3 éléments à gauche et 3 à droite autour du currentIndex
  - positionne chaque élément avec translateX, scale, opacity et z-index pour créer l'effet d'empilement
*/
function renderCarousel() {
  // enlever les anciennes vignettes latérales (on garde le centerEl)
  const oldSides = rail.querySelectorAll(".projets-item.side");
  oldSides.forEach(n => n.remove());

  // taille / espacement adaptatif : calcule un espacement horizontal en px
  const railW = rail.clientWidth;
  const spacing = Math.max(120, Math.min(240, railW * 0.12)); 
  // - spacing minimal 120px, max 240px, sinon basé sur la largeur du rail (responsive)

  // Mettre à jour l'image centrale (toujours dans le centerEl)
  const total = images.length;
  const centerSrc = images[((currentIndex % total) + total) % total];
  centerImg.src = centerSrc;
  centerImg.alt = `Projet ${currentIndex + 1}`;

  // Créer éléments pour i = -SIDE_VISIBLE ... -1  (gauche), puis 1 ... SIDE_VISIBLE (droite)
  for (let i = -SIDE_VISIBLE; i <= SIDE_VISIBLE; i++) {
    if (i === 0) continue; // skip center, déjà dans le DOM

    // calcul de l'index réel dans le tableau images
    const idx = (currentIndex + i + total) % total;

    // créer le bloc
    const item = document.createElement("div");
    item.className = "projets-item side";        // 'side' pour styles partagés
    item.dataset.offset = i;                     // position relative au centre
    item.dataset.index = idx;                    // index réel dans le tableau

    // créer l'image et l'ajouter
    const img = document.createElement("img");
    img.src = images[idx];
    img.alt = `Projet ${idx + 1}`;
    item.appendChild(img);

    // calcul visuel : x = i * spacing
    const x = i * spacing;

    // échelle selon la distance au centre (plus loin => plus petit)
    const absI = Math.abs(i);
    let scale = 1 - 0.12 * absI;                 // 0 -> 1, 1 -> 0.88, 2 -> 0.76, 3 -> 0.64
    if (i === -1 || i === 1) scale = 0.95;      // un peu plus grand pour voisins immédiats

    // opacité décroissante
    let opacity = 1 - 0.18 * absI;              // 1, 0.82, 0.64, 0.46
    opacity = Math.max(0.25, opacity);

    // profondeur (z-index) : centre le + haut, ensuite selon distance
    const z = 200 - absI;

    // Décalage vertical léger pour effet perspective (les plus éloignés sont plus bas)
    const yShift = 12 * absI;

    // on applique le transform (translateX en px relatif au center left:50%)
    item.style.transform = `translateX(${x}px) translateY(calc(-50% + ${yShift}px)) scale(${scale})`;
    item.style.opacity = opacity;
    item.style.zIndex = z;

    // clique sur la vignette : la porter au centre
    item.addEventListener("click", (e) => {
      const newIndex = parseInt(item.dataset.index, 10);
      currentIndex = newIndex;
      renderCarousel(); // réafficher autour du nouveau centre
      restartAuto();     // recommence le timer si autoplay
    });

    // insérer dans le rail (avant/after centre vis à vis du DOM n'est pas critique car z-index gère l'empilement)
    rail.appendChild(item);
  }
}

/* ========= ACTIONS (navigation + autoplay) ========= */

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  renderCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  renderCarousel();
}

function startAuto() {
  if (autoTimer) return;
  autoTimer = setInterval(() => {
    nextSlide();
  }, AUTOPLAY_DELAY);
  isPaused = false;
  btnPause.querySelector('.pause-icon').textContent = "pause";
  btnPause.setAttribute('aria-label', 'Pause');
}

function pauseAuto() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
  }
  isPaused = true;
  btnPause.querySelector('.pause-icon').textContent = "play_arrow";
  btnPause.setAttribute('aria-label', 'Reprendre');
}

function restartAuto() {
  pauseAuto();
  startAuto();
}

/* ========= BOUTONS / INTERACTIONS ========= */

// prev / next
btnNext.addEventListener("click", () => {
  nextSlide();
  restartAuto();
});
btnPrev.addEventListener("click", () => {
  prevSlide();
  restartAuto();
});

// pause / play
btnPause.addEventListener("click", () => {
  if (isPaused) startAuto();
  else pauseAuto();
});

// pause autoplay on hover to permettre lecture manuelle
rail.addEventListener("mouseenter", pauseAuto);
rail.addEventListener("mouseover", restartAuto);
rail.addEventListener("mouseleave", () => {
  if (!isPaused) startAuto(); // seulement si l'utilisateur n'a pas cliqué "Pause"
});

/* ========= INITIALISATION ========= */
renderCarousel();
startAuto();

/* Optional: keyboard controls left / right */
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { nextSlide(); restartAuto(); }
  if (e.key === "ArrowLeft")  { prevSlide(); restartAuto(); }
});