document.addEventListener('DOMContentLoaded', function() {
  const openMenu = document.querySelector('.openMenu');
  const closeMenu = document.querySelector('.closeMenu');
  const navMenu = document.querySelector('.nav-menu');

  //Evènement pour ouvrir le menu
  openMenu.addEventListener('click', (e) =>{
    navMenu.classList.add('active');
    openMenu.style.display = 'none';
    closeMenu.style.display = 'inline-block';
    document.body.style.overflow = 'hidden';
  })

  //Evènement pour fermer le menu
  closeMenu.addEventListener('click', (e) => {
    navMenu.classList.remove('active');
    openMenu.style.display = 'inline-block';
    closeMenu.style.display = 'none';
    document.body.style.overflow = '';
  })

  /**
   * Fonction pour fermer le menu si l'on clique sur un lien dans la navbar
   */
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      if(window.innerWidth <= 768) {
        navMenu.classList.remove('active');
        openMenu.style.display = 'inline-block';
        closeMenu.style.display = 'none';
        document.body.style.overflow = '';
      }
    })
  })

  /**
   * Fonction pour afficher et masquer les icones hamburger menu pour afficher le menu et l'icone croix pour masquer le menu lorsqu'il est ouvert.
   * 
   */

  function updateMenuIcons() {
    if(window.innerWidth <= 768) {
      openMenu.style.display = navMenu.classList.contains('active') ? 'none' : 'inline-block';
      closeMenu.style.display = navMenu.classList.contains('active') ? 'inline-block' : 'none';
    } 
    else {
      openMenu.style.display = 'none';
      closeMenu.style.display = 'none';
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
  window.addEventListener('resize', updateMenuIcons);
  updateMenuIcons();
})