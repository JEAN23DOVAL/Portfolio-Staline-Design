/* ============================================================================
   STALINE DESIGN - SCRIPTS INTERACTIFS
   ============================================================================ */

// ============================================================================// 0. ENREGISTREMENT SERVICE WORKER
// ============================================================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('✅ Service Worker enregistré avec succès:', registration);
                
                // Vérifier les mises à jour
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            console.log('🔄 Nouvelle version disponible. Rechargez la page.');
                            // Vous pouvez notifier l'utilisateur ici
                        }
                    });
                });
            })
            .catch((error) => {
                console.warn('❌ Erreur enregistrement Service Worker:', error);
            });

        // Vérifier les mises à jour toutes les heures
        setInterval(() => {
            navigator.serviceWorker.getRegistrations().then((registrations) => {
                registrations.forEach((registration) => {
                    registration.update();
                });
            });
        }, 3600000); // 1 heure
    });
}

// ============================================================================// 1. INITIALISATION AOS (Animations On Scroll)
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100,
        mirror: false
    });

    // ========================================================================
    // PARALLAX EFFECT POUR LA SECTION ABOUT - EFFET "WOW"
    // ========================================================================
    class AboutParallax {
        constructor() {
            this.aboutSection = document.querySelector('.about');
            this.aboutCards = document.querySelectorAll('.about-card');
            this.isDesktop = window.innerWidth > 768;
            
            if (this.aboutSection && this.isDesktop) {
                this.setupParallax();
                window.addEventListener('scroll', () => this.updateParallax(), { passive: true });
                window.addEventListener('resize', () => this.handleResize());
            }
        }

        setupParallax() {
            // Ajouter des variables CSS pour le parallax
            this.aboutSection.style.perspective = '1000px';
        }

        updateParallax() {
            if (!this.aboutSection) return;

            const rect = this.aboutSection.getBoundingClientRect();
            const scrolled = window.pageYOffset;
            const aboutTop = this.aboutSection.offsetTop;
            const windowHeight = window.innerHeight;

            // Vérifier si la section est visible
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Calcul du pourcentage de visibilité
                const visibilityPercent = Math.max(0, Math.min(1, 
                    (windowHeight - rect.top) / (windowHeight + rect.height)
                ));

                // Effet de profondeur - l'image se déplace moins que le scroll
                const parallaxOffset = (scrolled - aboutTop) * 0.3;
                const scale = 1 + visibilityPercent * 0.08;
                
                // Appliquer le style à l'overlay (pseudo-élément via transform parent)
                this.aboutSection.style.backgroundPosition = `center calc(50% + ${parallaxOffset * 0.5}px)`;
                
                // Animer légèrement les cartes au scroll
                this.aboutCards.forEach((card, index) => {
                    const delay = (index * 0.1) % 1;
                    const yOffset = Math.sin(visibilityPercent * Math.PI + delay) * 5;
                    card.style.transform = `translateY(${yOffset}px)`;
                });
            }
        }

        handleResize() {
            this.isDesktop = window.innerWidth > 768;
        }
    }

    new AboutParallax();
});

// ============================================================================
// 2. BURGER MENU MOBILE
// ============================================================================

class MobileMenu {
    constructor() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => this.toggleMenu());
        }

        // Fermer le menu au clic sur un lien
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Fermer le menu au redimensionnement (si largeur >= 769px)
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 769) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.navbar.classList.toggle('active');
        const isOpen = this.navbar.classList.contains('active');
        this.menuToggle.setAttribute('aria-expanded', isOpen);
    }

    closeMenu() {
        this.navbar.classList.remove('active');
        this.menuToggle.setAttribute('aria-expanded', false);
    }
}

new MobileMenu();

// ============================================================================
// 3. SCROLL NAVIGATION HIGHLIGHT
// ============================================================================

class ScrollNavigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section[id]');
        
        window.addEventListener('scroll', () => this.highlightNav());
    }

    highlightNav() {
        let current = '';
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'var(--color-design-primary)';
            } else {
                link.style.color = '';
            }
        });
    }
}

new ScrollNavigation();

// ============================================================================
// 4. SMOOTH SCROLL POUR LES ANCHORS
// ============================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================================================
// 5. COMPTEUR DE STATISTIQUES AVEC ANIMATION
// ============================================================================

class StatsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat h4');
        this.animated = false;
    }

    animateStats() {
        if (this.animated) return;
        this.animated = true;

        this.stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = Math.ceil(target / 50);
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = current + '+';
                }
            }, 30);
        });
    }

    checkScroll() {
        const statsSection = document.getElementById('about');
        if (!statsSection) return;

        const { top, bottom } = statsSection.getBoundingClientRect();
        if (top < window.innerHeight && bottom > 0 && !this.animated) {
            this.animateStats();
        }
    }
}

const statsCounter = new StatsCounter();
window.addEventListener('scroll', () => statsCounter.checkScroll());
window.addEventListener('load', () => statsCounter.checkScroll());

// ============================================================================
// 6. FILTRAGE PORTFOLIO
// ============================================================================

class PortfolioFilter {
    constructor() {
        this.filterBtns = document.querySelectorAll('.tab-btn');
        this.portfolioItems = document.querySelectorAll('.portfolio-item');
        
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.filterItems(e));
        });
    }

    filterItems(e) {
        const filter = e.target.getAttribute('data-filter');
        
        // Mettre à jour le bouton actif
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        // Filtrer les items
        this.portfolioItems.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });

        // Relancer AOS pour les nouvelles animations
        setTimeout(() => AOS.refresh(), 300);
    }
}

new PortfolioFilter();

// ============================================================================
// 7. ANIMATION DES BARRES DE COMPÉTENCES
// ============================================================================

class SkillsAnimation {
    constructor() {
        this.skillBars = document.querySelectorAll('.skill-progress');
        this.animated = false;
    }

    animateSkills() {
        if (this.animated) return;
        this.animated = true;

        this.skillBars.forEach((bar, index) => {
            const width = bar.style.width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                bar.style.width = width;
            }, index * 100);
        });
    }

    checkScroll() {
        const skillsSection = document.getElementById('skills');
        if (!skillsSection) return;

        const { top, bottom } = skillsSection.getBoundingClientRect();
        if (top < window.innerHeight && bottom > 0 && !this.animated) {
            this.animateSkills();
        }
    }
}

const skillsAnimation = new SkillsAnimation();
window.addEventListener('scroll', () => skillsAnimation.checkScroll());
window.addEventListener('load', () => skillsAnimation.checkScroll());

// ============================================================================
// 8. PARALLAX EFFECTS - GALERIE ÉPOUSTOUFLANTE
// ============================================================================

class GalleryParallax {
    constructor() {
        this.galleryItems = document.querySelectorAll('[data-parallax]');
        this.setupParallax();
    }

    setupParallax() {
        window.addEventListener('scroll', () => this.updateParallax(), { passive: true });
        window.addEventListener('mousemove', (e) => this.trackMouse(e), { passive: true });
    }

    updateParallax() {
        this.galleryItems.forEach(item => {
            const speed = parseFloat(item.getAttribute('data-parallax'));
            const rect = item.getBoundingClientRect();
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            
            if (scrollPercent >= -0.2 && scrollPercent <= 1.2) {
                const offset = (scrollPercent * 100 - 50) * speed;
                item.style.transform = `translateY(${offset}px) translateZ(0)`;
            }
        });
    }

    trackMouse(e) {
        const items = document.querySelectorAll('.gallery-image');
        items.forEach(item => {
            const rect = item.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            item.style.setProperty('--mouse-x', x + '%');
            item.style.setProperty('--mouse-y', y + '%');
        });
    }
}

new GalleryParallax();

// ============================================================================
// 9. GALERIE HOVER EFFECTS AVANCÉS
// ============================================================================

class GalleryHover {
    constructor() {
        this.items = document.querySelectorAll('.gallery-item');
        this.initHoverEffects();
    }

    initHoverEffects() {
        this.items.forEach(item => {
            item.addEventListener('mouseenter', (e) => {
                this.rippleEffect(e);
                item.style.zIndex = 10;
            });

            item.addEventListener('mouseleave', () => {
                item.style.zIndex = 1;
            });
        });
    }

    rippleEffect(e) {
        const item = e.target.closest('.gallery-item');
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(124, 58, 237, 0.6), transparent);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 3;
            animation: rippleExpand 0.8s ease-out;
        `;
        
        item.appendChild(ripple);
        setTimeout(() => ripple.remove(), 800);
    }
}

if (document.querySelector('.gallery-item')) {
    new GalleryHover();
}

// Animation ripple keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleExpand {
        from {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax léger sur scroll
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
    }

    update() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            document.querySelectorAll('.hero-card').forEach(card => {
                const yPos = scrolled * 0.5;
                card.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
}

const parallax = new ParallaxEffect();
parallax.update();

// ============================================================================
// 9. FORMULAIRE DE CONTACT
// ============================================================================

class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const name = this.form.querySelector('input[type="text"]').value;
        const email = this.form.querySelector('input[type="email"]').value;
        const message = this.form.querySelector('textarea').value;

        // Message WhatsApp
        const whatsappMessage = encodeURIComponent(
            `Bonjour Staline,\n\n${message}\n\nCordialement,\n${name}\n${email}`
        );

        // Ouvrir WhatsApp
        window.open(`https://wa.me/237677374175?text=${whatsappMessage}`, '_blank');

        // Réinitialiser le formulaire
        this.form.reset();
        
        // Feedback visuel
        this.showFeedback();
    }

    showFeedback() {
        const btn = this.form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '✓ Message envoyé !';
        btn.style.background = 'var(--color-success)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 3000);
    }
}

new ContactForm();

// ============================================================================
// 10. INTERSECTION OBSERVER POUR ANIMATIONS AVANCÉES
// ============================================================================

class IntersectionAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            this.observerOptions
        );

        document.querySelectorAll('.service-item, .about-card, .testimonial-card').forEach(el => {
            this.observer.observe(el);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }
}

new IntersectionAnimations();

// ============================================================================
// 11. GESTION DES INTERACTIONS TACTILES MOBILE
// ============================================================================

class TouchInteractions {
    constructor() {
        this.setupSwipeDetection();
    }

    setupSwipeDetection() {
        let touchStartX = 0;
        let touchEndX = 0;

        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
    }

    handleSwipe(start, end) {
        const distance = start - end;
        
        if (Math.abs(distance) > 50) {
            if (distance > 0) {
                // Swipe vers la gauche
                this.navigateNext();
            } else {
                // Swipe vers la droite
                this.navigatePrev();
            }
        }
    }

    navigateNext() {
        // Navigation vers la prochaine section
        const currentScroll = window.pageYOffset;
        const nextSection = document.querySelector('section');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    navigatePrev() {
        // Navigation vers la section précédente
        window.scrollBy({ top: -window.innerHeight, behavior: 'smooth' });
    }
}

new TouchInteractions();

// ============================================================================
// 12. DÉTECTEUR DE MODE SOMBRE (SYSTÈME)
// ============================================================================

class ThemeDetector {
    constructor() {
        this.detectSystemTheme();
        
        // Écouter les changements de thème système
        window.matchMedia('(prefers-color-scheme: dark)').addListener(() => {
            this.detectSystemTheme();
        });
    }

    detectSystemTheme() {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        
        if (prefersDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else if (prefersLight) {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    }
}

new ThemeDetector();

// ============================================================================
// 13. LAZY LOADING OPTIMISÉ
// ============================================================================

class LazyLoader {
    constructor() {
        if ('IntersectionObserver' in window) {
            this.setupLazyLoading();
        }
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

new LazyLoader();

// ============================================================================
// 14. GESTION DE LA PERFORMANCE - DEBOUNCE
// ============================================================================

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Appliquer debounce au resize
window.addEventListener('resize', debounce(() => {
    AOS.refresh();
}, 250));

// ============================================================================
// 15. OPTIMISATION DES RESSOURCES - LAZY LOADING AVANCÉ
// ============================================================================

class ResourceOptimizer {
    constructor() {
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        // Lazy load pour les images avec loading="lazy"
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
}

new ResourceOptimizer();

// ============================================================================
// 16. INDICATEUR DE PROGRESSION DE SCROLL
// ============================================================================

class ScrollIndicator {
    constructor() {
        this.createIndicator();
    }

    createIndicator() {
        const indicator = document.createElement('div');
        indicator.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--color-design-primary), var(--color-tech-primary));
            z-index: 1000;
            transition: width 0.1s ease-out;
        `;
        document.body.appendChild(indicator);

        window.addEventListener('scroll', () => {
            const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            indicator.style.width = scrollPercentage + '%';
        });
    }
}

new ScrollIndicator();

// ============================================================================
// 17. GESTION DES ÉTATS DE CHARGEMENT
// ============================================================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animation des éléments au chargement
    document.querySelectorAll('[data-aos]').forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
        }, index * 50);
    });
});

// ============================================================================
// 18. LOGGING & PERFORMANCE
// ============================================================================

// Log de succès au chargement
console.log('🎨 Staline Design - Portfolio chargé avec succès !');
