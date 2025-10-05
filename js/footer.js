// Gestion de la popup WhatsApp du footer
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