// Fonction pour envoyer un message WhatsApp depuis le formulaire contact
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
  }, 800); // petit délai pour voir le feedback
  return false;
}

// Fonction pour ouvrir Gmail (à compléter avec l'adresse)
function contactGmail() {
  window.open('mailto:nanfackstaline4@gmail.com', '_blank');
}

// Fonction pour ouvrir Facebook (à compléter avec le lien)
function contactFacebook() {
  window.open('https://facebook.com/TON_PAGE_ICI', '_blank');
}

// Fonction pour ouvrir Instagram (à compléter avec le lien)
function contactInstagram() {
  window.open('https://instagram.com/@nanfackstaline', '_blank');
}

// Ajout des listeners sur les cartes réseaux sociaux
const gmailCard = document.querySelector('.social-card.gmail');
const facebookCard = document.querySelector('.social-card.facebook');
const instagramCard = document.querySelector('.social-card.instagram');
if (gmailCard) gmailCard.addEventListener('click', contactGmail);
if (facebookCard) facebookCard.addEventListener('click', contactFacebook);
if (instagramCard) instagramCard.addEventListener('click', contactInstagram);

// Ajout des listeners sur les icônes du hero
const heroSocialLinks = document.querySelectorAll('.hero .social a');
if (heroSocialLinks.length >= 3) {
  heroSocialLinks[0].addEventListener('click', function(e) {
    e.preventDefault();
    const textarea = document.querySelector('.whatsapp-input');
    // Si on veut ouvrir WhatsApp sans message, juste le numéro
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