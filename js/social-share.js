// ============================================================================
// SOCIAL SHARING - SYSTÈME DE PARTAGE MULTI-RÉSEAUX
// ============================================================================

class SocialShare {
    constructor() {
        this.currentUrl = window.location.href;
        this.title = document.title;
        this.description = document.querySelector('meta[name="description"]')?.content || this.title;
        this.image = 'https://stalinedesign.netlify.app/assets/logos/LOGO-STALINE4.webp';
        
        this.initShareButtons();
        this.setupShareAPI();
    }

    // ========================================================================
    // INIT - Initialiser les boutons de partage
    // ========================================================================

    initShareButtons() {
        document.addEventListener('click', (e) => {
            const shareBtn = e.target.closest('[data-share]');
            if (shareBtn) {
                const network = shareBtn.dataset.share;
                this.share(network);
            }
        });
    }

    // ========================================================================
    // WEB SHARE API (Natif - Mobile)
    // ========================================================================

    setupShareAPI() {
        if (navigator.share) {
            console.log('✅ Web Share API disponible');
            
            // Ajouter attribut pour activer bouton natif
            document.querySelectorAll('[data-share="native"]').forEach(btn => {
                btn.style.display = 'inline-flex';
                btn.addEventListener('click', async (e) => {
                    e.preventDefault();
                    try {
                        await navigator.share({
                            title: this.title,
                            text: this.description,
                            url: this.currentUrl
                        });
                        console.log('✅ Partagé avec succès');
                    } catch (error) {
                        if (error.name !== 'AbortError') {
                            console.error('Erreur partage:', error);
                        }
                    }
                });
            });
        } else {
            console.log('⚠️ Web Share API non supportée');
        }
    }

    // ========================================================================
    // PARTAGE MANUEL - Tous les réseaux
    // ========================================================================

    share(network) {
        const encodedUrl = encodeURIComponent(this.currentUrl);
        const encodedTitle = encodeURIComponent(this.title);
        const encodedDesc = encodeURIComponent(this.description);
        const encodedImage = encodeURIComponent(this.image);

        const shareUrls = {
            // WhatsApp
            whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
            
            // Facebook
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`,
            
            // Twitter / X
            twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}&hashtags=design,IT,portfolio`,
            
            // LinkedIn
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
            
            // Instagram (redirect vers app)
            instagram: `instagram://web/?utm_source=stalinedesign&utm_medium=referral`,
            
            // Email
            email: `mailto:?subject=${encodedTitle}&body=${encodedDesc}%0A%0A${encodedUrl}`,
            
            // Telegram
            telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
            
            // Pinterest
            pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedDesc}`,
            
            // Reddit
            reddit: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
            
            // LinkedIn (Article)
            linkedin_article: `https://www.linkedin.com/feed/?shareActive=true&text=${encodedTitle}`
        };

        const url = shareUrls[network];
        
        if (url) {
            this.openShareWindow(url, network);
            this.logShare(network);
        } else {
            console.warn(`❌ Réseau non supporté: ${network}`);
        }
    }

    // ========================================================================
    // OUVERTURE FENÊTRE DE PARTAGE
    // ========================================================================

    openShareWindow(url, network) {
        const width = 600;
        const height = 400;
        const left = (window.innerWidth - width) / 2;
        const top = (window.innerHeight - height) / 2;

        // Pour email, utiliser directement
        if (network === 'email') {
            window.location.href = url;
            return;
        }

        // Pour Instagram, ouvrir en nouveau tab
        if (network === 'instagram') {
            window.open('https://instagram.com/nanfackstaline', '_blank');
            return;
        }

        // Ouvrir fenêtre popup
        window.open(
            url,
            `share-${network}`,
            `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
        );
    }

    // ========================================================================
    // LOGGING & ANALYTICS
    // ========================================================================

    logShare(network) {
        console.log(`📤 Partagé sur: ${network}`);
        
        // Envoyer analytics (optionnel)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'share', {
                method: network,
                content_type: 'portfolio'
            });
        }
    }

    // ========================================================================
    // COPIE LIEN
    // ========================================================================

    copyLink() {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(this.currentUrl)
                .then(() => {
                    this.showNotification('✅ Lien copié!', 2000);
                    console.log('✅ Lien copié au presse-papiers');
                })
                .catch(err => {
                    console.error('Erreur copie:', err);
                    this.fallbackCopy();
                });
        } else {
            this.fallbackCopy();
        }
    }

    fallbackCopy() {
        const textarea = document.createElement('textarea');
        textarea.value = this.currentUrl;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        this.showNotification('✅ Lien copié!', 2000);
    }

    // ========================================================================
    // PARTAGE DYNAMIQUE PAR ÉLÉMENT
    // ========================================================================

    shareElement(elementId, customTitle = null, customDesc = null) {
        const element = document.getElementById(elementId);
        if (!element) {
            console.error(`❌ Élément #${elementId} non trouvé`);
            return;
        }

        // Créer URL avec paramètre d'ancre
        const customUrl = `${this.currentUrl}#${elementId}`;
        
        // Récupérer titre/desc custom ou du DOM
        const title = customTitle || element.querySelector('h3')?.textContent || this.title;
        const desc = customDesc || element.querySelector('p')?.textContent || this.description;

        const encoded = {
            url: encodeURIComponent(customUrl),
            title: encodeURIComponent(title),
            desc: encodeURIComponent(desc)
        };

        return {
            whatsapp: `https://wa.me/?text=${encoded.title}%20${encoded.url}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encoded.url}`,
            twitter: `https://twitter.com/intent/tweet?url=${encoded.url}&text=${encoded.title}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded.url}`,
            email: `mailto:?subject=${encoded.title}&body=${encoded.desc}%0A%0A${encoded.url}`
        };
    }

    // ========================================================================
    // NOTIFICATION TOAST
    // ========================================================================

    showNotification(message, duration = 3000) {
        const toast = document.createElement('div');
        toast.className = 'share-toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #7C3AED;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    // ========================================================================
    // SHARE COUNT (optionnel - nécessite API backend)
    // ========================================================================

    async getShareStats() {
        try {
            const response = await fetch(`/api/share-stats?url=${encodeURIComponent(this.currentUrl)}`);
            if (response.ok) {
                return await response.json();
            }
        } catch (error) {
            console.warn('⚠️ Impossible de récupérer les stats de partage');
        }
        return null;
    }
}

// ============================================================================
// INITIALISATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    window.socialShare = new SocialShare();
    console.log('🌐 Système de partage social initialisé');
});

// Ajouter styles pour animations
const shareStyles = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    [data-share] {
        cursor: pointer;
        transition: all 0.2s ease;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
    }

    [data-share]:hover {
        transform: scale(1.05);
        opacity: 0.9;
    }

    [data-share]:active {
        transform: scale(0.95);
    }

    .share-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 16px;
    }

    @media (max-width: 768px) {
        .share-toast {
            bottom: 16px !important;
            right: 16px !important;
            left: 16px !important;
            max-width: calc(100% - 32px) !important;
        }
    }
`;

if (document.head) {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = shareStyles;
    document.head.appendChild(styleSheet);
}
