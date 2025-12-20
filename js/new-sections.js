// ============================================================================
// SECTIONS INTERACTIVES - FAQ, BLOG, etc
// ============================================================================

// ============================================================================
// 1. FAQ ACCORDION
// ============================================================================

class FAQAccordion {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.faqItems.forEach(item => {
            const button = item.querySelector('.faq-question');
            if (button) {
                button.addEventListener('click', () => this.toggleFAQ(item, button));
            }
        });
    }

    toggleFAQ(item, button) {
        const answer = item.querySelector('.faq-answer');
        const isExpanded = button.getAttribute('aria-expanded') === 'true';

        // Close all other items
        this.faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                const otherButton = otherItem.querySelector('.faq-question');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                if (otherButton && otherAnswer) {
                    otherButton.setAttribute('aria-expanded', 'false');
                    otherAnswer.hidden = true;
                }
            }
        });

        // Toggle current item
        button.setAttribute('aria-expanded', !isExpanded);
        if (isExpanded) {
            answer.hidden = true;
        } else {
            answer.hidden = false;
        }
    }
}

// ============================================================================
// 2. BLOG FILTRAGE
// ============================================================================

class BlogFilter {
    constructor() {
        this.blogCards = document.querySelectorAll('.blog-card');
        this.init();
    }

    init() {
        // Ajouter des boutons de filtrage dynamiquement
        this.createFilterButtons();
    }

    createFilterButtons() {
        const categories = new Set();
        this.blogCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (category) {
                categories.add(category);
            }
        });

        if (categories.size === 0) return;

        const filterContainer = document.createElement('div');
        filterContainer.className = 'blog-filters';
        filterContainer.style.cssText = `
            display: flex;
            justify-content: center;
            gap: 12px;
            margin-bottom: 32px;
            flex-wrap: wrap;
        `;

        // Bouton "Tous"
        const allButton = document.createElement('button');
        allButton.className = 'blog-filter-btn active';
        allButton.textContent = 'Tous';
        allButton.setAttribute('data-filter', 'all');
        allButton.style.cssText = `
            padding: 8px 16px;
            background: var(--color-design-primary);
            color: white;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            transition: all 0.3s ease;
        `;

        allButton.addEventListener('click', () => this.filterCards('all'));
        filterContainer.appendChild(allButton);

        // Boutons par catégorie
        categories.forEach(category => {
            const button = document.createElement('button');
            button.className = 'blog-filter-btn';
            button.textContent = category === 'design' ? '🎨 Design' : '💻 IT';
            button.setAttribute('data-filter', category);
            button.style.cssText = `
                padding: 8px 16px;
                background: rgba(124, 58, 237, 0.1);
                color: var(--color-design-light);
                border: 1px solid rgba(124, 58, 237, 0.2);
                border-radius: 20px;
                cursor: pointer;
                font-size: 14px;
                font-weight: 600;
                transition: all 0.3s ease;
            `;

            button.addEventListener('click', () => {
                this.filterCards(category);
                document.querySelectorAll('.blog-filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                    btn.style.background = 'rgba(124, 58, 237, 0.1)';
                    btn.style.color = 'var(--color-design-light)';
                    btn.style.borderColor = 'rgba(124, 58, 237, 0.2)';
                });
                button.classList.add('active');
                button.style.background = 'var(--color-design-primary)';
                button.style.color = 'white';
                button.style.borderColor = 'var(--color-design-primary)';
            });

            filterContainer.appendChild(button);
        });

        const blogSection = document.querySelector('.blog');
        if (blogSection) {
            const gridContainer = blogSection.querySelector('.blog-grid');
            if (gridContainer) {
                gridContainer.parentNode.insertBefore(filterContainer, gridContainer);
            }
        }
    }

    filterCards(category) {
        this.blogCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.style.display = '';
                // Trigger animation
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0.3';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// ============================================================================
// 3. SMOOTH SCROLL POUR BLOG
// ============================================================================

function setupBlogLinks() {
    document.querySelectorAll('.blog-read-more').forEach(link => {
        link.addEventListener('click', (e) => {
            // Placeholder pour futur développement
            // e.preventDefault();
            // Scroll smooth vers détail article
        });
    });
}

// ============================================================================
// 4. NEWSLETTER FORM
// ============================================================================

function setupNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value;

        // Validation simple
        if (!email || !email.includes('@')) {
            alert('Veuillez entrer une adresse email valide');
            return;
        }

        // Message de succès
        const button = form.querySelector('button');
        const originalText = button.textContent;
        button.textContent = '✓ Inscrit !';
        button.style.background = 'var(--color-success)';

        // Reset après 3 secondes
        setTimeout(() => {
            emailInput.value = '';
            button.textContent = originalText;
            button.style.background = '';
        }, 3000);
    });
}

// ============================================================================
// 5. INITIALISATION AU CHARGEMENT
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion
    new FAQAccordion();

    // Blog Filter
    new BlogFilter();

    // Blog Links
    setupBlogLinks();

    // Newsletter
    setupNewsletterForm();

    console.log('✓ Sections interactives initialisées');
});

