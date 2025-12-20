// ============================================================================
// SERVICE WORKER - STRATÉGIE DE CACHE INTELLIGENT
// ============================================================================

const CACHE_NAME = 'staline-design-v1';
const STATIC_CACHE = 'staline-static-v1';
const DYNAMIC_CACHE = 'staline-dynamic-v1';
const IMAGE_CACHE = 'staline-images-v1';

// Assets critiques à mettre en cache au démarrage
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/styles.css',
    '/js/scripts.js',
    '/css/reset.css',
    '/css/global.css',
    '/css/variables.css',
];

// Fonts à mettre en cache
const FONT_URLS = [
    'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Syne:wght@700;800&family=Inter:wght@400;600;700&display=swap',
    'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&display=swap',
];

// ============================================================================
// 1. INSTALLATION - Pré-cacher les assets critiques
// ============================================================================

self.addEventListener('install', (event) => {
    console.log('🔧 Service Worker : Installation en cours...');
    
    event.waitUntil(
        Promise.all([
            // Cache static assets
            caches.open(STATIC_CACHE).then((cache) => {
                console.log('📦 Mise en cache des assets statiques');
                return cache.addAll(STATIC_ASSETS);
            }),
            
            // Cache fonts
            caches.open(FONT_URLS[0]).then((cache) => {
                console.log('🔤 Mise en cache des fonts');
                return cache.addAll(FONT_URLS);
            }),
        ])
        .then(() => {
            console.log('✅ Service Worker installé avec succès');
            return self.skipWaiting();
        })
        .catch((error) => {
            console.error('❌ Erreur lors de l\'installation :', error);
        })
    );
});

// ============================================================================
// 2. ACTIVATION - Nettoyer les anciens caches
// ============================================================================

self.addEventListener('activate', (event) => {
    console.log('🚀 Service Worker : Activation en cours...');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (
                        cacheName !== STATIC_CACHE &&
                        cacheName !== DYNAMIC_CACHE &&
                        cacheName !== IMAGE_CACHE &&
                        !FONT_URLS.includes(cacheName)
                    ) {
                        console.log(`🗑️ Suppression du cache obsolète : ${cacheName}`);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
        .then(() => {
            console.log('✅ Service Worker activé');
            return self.clients.claim();
        })
    );
});

// ============================================================================
// 3. FETCH - Stratégie de cache intelligente
// ============================================================================

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Ne pas intercepter le manifest (évite des problèmes de connexion/encodage)
    if (url.pathname === '/manifest.json' || url.pathname === '/manifest.webmanifest') {
        return; // laisser le navigateur récupérer le manifest directement
    }

    // Ignorer les requêtes non-GET
    if (request.method !== 'GET') {
        return;
    }

    // Ignorer les requêtes non-HTTP/HTTPS (chrome-extension, etc.)
    if (!url.protocol.startsWith('http')) {
        return;
    }

    // Stratégie 1: STATIC ASSETS (CSS, JS) - Cache-First
    if (isStaticAsset(url.pathname)) {
        event.respondWith(serveStaticAsset(request));
        return;
    }

    // Stratégie 2: IMAGES - Cache-First avec fallback
    if (isImage(url.pathname)) {
        event.respondWith(serveImage(request));
        return;
    }

    // Stratégie 3: FONTS - Stale-While-Revalidate
    if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
        event.respondWith(serveFont(request));
        return;
    }

    // Stratégie 4: HTML & API - Network-First
    event.respondWith(serveNetworkFirst(request));
});

// ============================================================================
// STRATÉGIE 1: Static Assets (Cache-First)
// ============================================================================

async function serveStaticAsset(request) {
    try {
        // Chercher en cache d'abord
        const cached = await caches.match(request);
        if (cached) {
            console.log(`✅ Cache hit: ${request.url}`);
            return cached;
        }

        // Sinon, faire la requête réseau
        console.log(`🌐 Cache miss, requête réseau: ${request.url}`);
        const response = await fetch(request);

        // Mettre en cache si succès
        if (response.ok) {
            const cache = await caches.open(STATIC_CACHE);
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        console.error(`❌ Erreur static asset: ${request.url}`, error);
        // Retourner une réponse d'erreur
        return new Response('Asset non disponible', {
            status: 503,
            statusText: 'Service Unavailable',
        });
    }
}

// ============================================================================
// STRATÉGIE 2: Images (Cache-First avec fallback)
// ============================================================================

async function serveImage(request) {
    try {
        const cached = await caches.match(request);
        if (cached) {
            console.log(`🖼️ Image en cache: ${request.url}`);
            return cached;
        }

        const response = await fetch(request);

        if (response.ok) {
            const cache = await caches.open(IMAGE_CACHE);
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        console.warn(`⚠️ Image non disponible: ${request.url}`);
        // Retourner une image placeholder grise
        return new Response(
            '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="#ccc" width="200" height="200"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#999" font-size="14">Image indisponible</text></svg>',
            {
                headers: { 'Content-Type': 'image/svg+xml' },
            }
        );
    }
}

// ============================================================================
// STRATÉGIE 3: Fonts (Stale-While-Revalidate)
// ============================================================================

async function serveFont(request) {
    try {
        const cached = await caches.match(request);

        // Retourner le cache immédiatement
        if (cached) {
            console.log(`🔤 Font en cache: ${request.url}`);
            
            // Mettre à jour le cache en arrière-plan (sans bloquer)
            fetch(request)
                .then((response) => {
                    if (response.ok && response.status === 200) {
                        const cache = caches.open(FONT_URLS[0]);
                        cache.then((c) => {
                            c.put(request, response.clone());
                            console.log(`🔄 Font mise à jour: ${request.url}`);
                        });
                    }
                })
                .catch((error) => {
                    console.warn(`⚠️ Impossible de mettre à jour la font: ${request.url}`);
                });

            return cached;
        }

        // Pas de cache, faire la requête
        const response = await fetch(request);
        
        if (response.ok && response.status === 200) {
            const cache = await caches.open(FONT_URLS[0]);
            cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        console.error(`❌ Erreur font: ${request.url}`, error);
        // Retourner le cache même en cas d'erreur
        const cached = await caches.match(request);
        return cached || new Response('Font non disponible', { status: 503 });
    }
}

// ============================================================================
// STRATÉGIE 4: Network-First (HTML, API)
// ============================================================================

async function serveNetworkFirst(request) {
    try {
        // Essayer le réseau d'abord
        const response = await fetch(request);

        if (response.ok && response.status === 200) {
            // Mettre en cache si succès (et clone avant)
            try {
                const cache = await caches.open(DYNAMIC_CACHE);
                cache.put(request, response.clone());
            } catch (cacheError) {
                console.warn(`⚠️ Erreur mise en cache: ${request.url}`, cacheError);
            }
        }

        return response;
    } catch (error) {
        console.warn(`⚠️ Réseau indisponible, utilisé cache: ${request.url}`);
        
        // Fallback au cache
        try {
            const cached = await caches.match(request);
            if (cached) {
                return cached;
            }
        } catch (cacheError) {
            console.error(`❌ Erreur accès cache: ${request.url}`, cacheError);
        }

        // Sinon, page d'erreur
        return new Response(
            '<h1>Page indisponible</h1><p>Vérifiez votre connexion internet.</p>',
            {
                status: 503,
                statusText: 'Service Unavailable',
                headers: { 'Content-Type': 'text/html; charset=utf-8' },
            }
        );
    }
}

// ============================================================================
// FONCTIONS UTILITAIRES
// ============================================================================

function isStaticAsset(pathname) {
    return (
        pathname.endsWith('.css') ||
        pathname.endsWith('.js') ||
        pathname.endsWith('.json') ||
        pathname.endsWith('.txt')
    );
}

function isImage(pathname) {
    return (
        pathname.endsWith('.jpg') ||
        pathname.endsWith('.jpeg') ||
        pathname.endsWith('.png') ||
        pathname.endsWith('.webp') ||
        pathname.endsWith('.gif') ||
        pathname.endsWith('.svg')
    );
}

// ============================================================================
// PUSH NOTIFICATIONS (optionnel)
// ============================================================================

self.addEventListener('push', (event) => {
    if (!event.data) return;

    const data = event.data.json();
    const options = {
        body: data.body,
        icon: '/assets/logos/LOGO-STALINE4.webp',
        badge: '/assets/logos/LOGO-STALINE4.webp',
        tag: 'notification-staline',
    };

    event.waitUntil(self.registration.showNotification(data.title, options));
});

console.log('🔧 Service Worker enregistré et prêt');
