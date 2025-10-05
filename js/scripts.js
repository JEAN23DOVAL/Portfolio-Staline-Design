document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");
  for (let i = 0; i < 25; i++) {
    const bubble = document.createElement("span");
    bubble.classList.add("bubble");
    const size = Math.random() * 80 + 20;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${8 + Math.random() * 12}s`;
    bubble.style.animationDelay = `${Math.random() * 5}s`;
    const drift = Math.random() * 300 - 150;
    bubble.style.setProperty("--drift-x", `${drift}px`);
    hero.appendChild(bubble);
  }
});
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
    setTimeout(erase, 3000);
  } else {
    setTimeout(type, 100);
  }
}
function erase() {
  letter = currentText.slice(0, --index);
  textElement.textContent = letter;
  if (letter.length === 0) {
    count++;
    setTimeout(type, 500); 
  } else {
    setTimeout(erase, 50); 
  }
}
type(); 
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
const sliderAbout = document.querySelector('.slider-about');
const aboutSubtitle = document.querySelector('.about-subtitle');
const aboutSubtititleWord = document.querySelector('.subtitle-word');
const aboutText = document.querySelector('.about-text');
function showSlider(index) {
    sliderAbout.innerHTML = '';
    const picture = document.createElement('picture');
    const imgPath = slides[index].img.replace('.png', '.png');
    const webpPath = slides[index].img.replace('.png', '.webp');
    const source = document.createElement('source');
    source.srcset = webpPath;
    source.type = 'image/webp';
    const img = document.createElement('img');
    img.src = imgPath;
    img.alt = 'À propos Staline';
    img.className = 'about-image';
    img.loading = 'lazy';
    picture.appendChild(source);
    picture.appendChild(img);
    sliderAbout.appendChild(picture);
    aboutSubtitle.innerHTML =
      `${slides[index].subtitle} <span class="subtitle-word">${slides[index].titleWord}</span>`;
    aboutText.textContent = slides[index].Text;
}
let currentSlide = 0; 
showSlider(currentSlide); 

setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length; 
    showSlider(currentSlide); 
}, 15000);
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
const images = [
    "assets/images/projets-img/projet2.jpg",
    "assets/images/projets-img/projet4.jpg",
    "assets/images/projets-img/projet5.png",
    "assets/images/projets-img/projet6.png",
    "assets/images/projets-img/projet8.png",
    "assets/images/projets-img/projet11.png",
    "assets/images/projets-img/projet13.png",
    "assets/images/projets-img/projet17.png",
    "assets/images/projets-img/projet18.png",
];
let SIDE_VISIBLE = 3;
const AUTOPLAY_DELAY = 6000;
const rail = document.querySelector(".projets-images");               
const centerEl = rail.querySelector(".projets-item.center");        
const centerImg = centerEl.querySelector("img");                     
const btnPrev = document.querySelector(".projets-buttons .prev");    
const btnNext = document.querySelector(".projets-buttons .next");    
const btnPause = document.querySelector(".projets-buttons .pause"); 
let currentIndex = 0;   
let autoTimer = null;   
let isPaused = false; 
function filename(path) {
    return path.split("/").pop();
}
(function detectInitialIndex() {
  const htmlSrc = centerImg.getAttribute("src") || "";
  if (!htmlSrc) {
    centerImg.src = images[0];
    currentIndex = 0;
    return;
  }
  const base = filename(htmlSrc);
  const found = images.findIndex(p => filename(p) === base);
  if (found !== -1) {
    currentIndex = found;
  } else {
    centerImg.src = images[0];
    currentIndex = 0;
  }
})();
function renderCarousel() {
  const oldSides = rail.querySelectorAll(".projets-item.side");
  oldSides.forEach(n => n.remove());
  const railW = rail.clientWidth;
  const spacing = Math.max(120, Math.min(240, railW * 0.12)); 
  const total = images.length;
  const centerSrc = images[((currentIndex % total) + total) % total];
  const centerPicture = document.createElement('picture');
  const centerWebp = document.createElement('source');
  centerWebp.srcset = centerSrc.replace(/\.(jpg|png)$/i, '.webp');
  centerWebp.type = 'image/webp';
  const centerImgTag = document.createElement('img');
  centerImgTag.src = centerSrc;
  centerImgTag.alt = `Projet ${currentIndex + 1}`;
  centerImgTag.loading = 'lazy';
  centerPicture.appendChild(centerWebp);
  centerPicture.appendChild(centerImgTag);
  centerEl.innerHTML = '';
  centerEl.appendChild(centerPicture);
  for (let i = -SIDE_VISIBLE; i <= SIDE_VISIBLE; i++) {
    if (i === 0) continue;
    const idx = (currentIndex + i + total) % total;
    const item = document.createElement("div");
    item.className = "projets-item side";        
    item.dataset.offset = i;                     
    item.dataset.index = idx; 
  const pic = document.createElement('picture');
  const srcWebp = document.createElement('source');
  srcWebp.srcset = images[idx].replace(/\.(jpg|png)$/i, '.webp');
  srcWebp.type = 'image/webp';
  const img = document.createElement('img');
  img.src = images[idx];
  img.alt = `Projet ${idx + 1}`;
  img.loading = 'lazy';
  pic.appendChild(srcWebp);
  pic.appendChild(img);
  item.appendChild(pic);
    const x = i * spacing;
    const absI = Math.abs(i);
    let scale = 1 - 0.12 * absI;                 
    if (i === -1 || i === 1) scale = 0.95;  
    let opacity = 1 - 0.18 * absI;              
    opacity = Math.max(0.25, opacity);
    const z = 200 - absI;
    const yShift = 12 * absI;
    item.style.transform = `translateX(${x}px) translateY(calc(-50% + ${yShift}px)) scale(${scale})`;
    item.style.opacity = opacity;
    item.style.zIndex = z;
    item.addEventListener("click", (e) => {
      const newIndex = parseInt(item.dataset.index, 10);
      currentIndex = newIndex;
      renderCarousel(); 
      restartAuto();     
    });
    rail.appendChild(item);
  }
}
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
btnNext.addEventListener("click", () => {
  nextSlide();
  restartAuto();
});
btnPrev.addEventListener("click", () => {
  prevSlide();
  restartAuto();
});
btnPause.addEventListener("click", () => {
  if (isPaused) startAuto();
  else pauseAuto();
});
rail.addEventListener("mouseenter", pauseAuto);
rail.addEventListener("mouseover", restartAuto);
rail.addEventListener("mouseleave", () => {
  if (!isPaused) startAuto(); 
});
renderCarousel();
startAuto();
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { nextSlide(); restartAuto(); }
  if (e.key === "ArrowLeft")  { prevSlide(); restartAuto(); }
});
function sendWhatsAppMessage(event) {
  event.preventDefault();
  const textarea = document.querySelector('.whatsapp-input');
  const feedback = document.querySelector('.whatsapp-feedback');
  const message = encodeURIComponent(textarea.value.trim());
  if (!message) return false;
  if (feedback) {
    feedback.style.display = 'block';
  }
  setTimeout(() => {
    const url = `https://wa.me/237677374175?text=${message}`;
    window.open(url, '_blank');
    textarea.value = '';
    if (feedback) feedback.style.display = 'none';
  }, 800); 
  return false;
}
function contactGmail() {
  window.open('mailto:nanfackstaline4@gmail.com', '_blank');
}
function contactFacebook() {
  window.open('https://facebook.com/TON_PAGE_ICI', '_blank');
}
function contactInstagram() {
  window.open('https://instagram.com/@nanfackstaline', '_blank');
}
const gmailCard = document.querySelector('.social-card.gmail');
const facebookCard = document.querySelector('.social-card.facebook');
const instagramCard = document.querySelector('.social-card.instagram');
if (gmailCard) gmailCard.addEventListener('click', contactGmail);
if (facebookCard) facebookCard.addEventListener('click', contactFacebook);
if (instagramCard) instagramCard.addEventListener('click', contactInstagram);
const heroSocialLinks = document.querySelectorAll('.hero .social a');
if (heroSocialLinks.length >= 3) {
  heroSocialLinks[0].addEventListener('click', function(e) {
    e.preventDefault();
    const textarea = document.querySelector('.whatsapp-input');
    window.open('https://wa.me/237677374175', '_blank');
  });
  heroSocialLinks[1].addEventListener('click', function(e) {
    e.preventDefault();
    contactFacebook();
  });
  heroSocialLinks[2].addEventListener('click', function(e) {
    e.preventDefault();
    contactInstagram();
  });
}
const footerAuthor = document.getElementById('footer-author');
const footerCopy = document.getElementById('footer-copy');
const footerPopup = document.getElementById('footer-popup');
const footerClose = document.getElementById('footer-popup-close');
const footerForm = document.getElementById('footer-whatsapp-form');
const footerInput = document.getElementById('footer-whatsapp-input');
function showFooterPopup() {
  if (footerPopup) footerPopup.style.display = 'block';
}
function hideFooterPopup() {
  if (footerPopup) footerPopup.style.display = 'none';
}
if (footerAuthor) {
  footerAuthor.addEventListener('mouseenter', showFooterPopup);
}
if (footerCopy) {
  footerCopy.addEventListener('mouseenter', showFooterPopup);
}
if (footerAuthor) {
  footerAuthor.addEventListener('mouseleave', () => {});
}
if (footerCopy) {
  footerCopy.addEventListener('mouseleave', () => {});
}
if (footerClose) {
  footerClose.addEventListener('click', hideFooterPopup);
}
if (footerForm) {
  footerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const message = encodeURIComponent(footerInput.value.trim());
    if (!message) return;
    const url = `https://wa.me/237620919504?text=${message}`;
    window.open(url, '_blank');
    footerInput.value = '';
    hideFooterPopup();
  });
}