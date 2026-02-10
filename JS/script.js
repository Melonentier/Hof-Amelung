document.addEventListener('DOMContentLoaded', () => {
    
    /* --- MOBILE MENÜ (Hamburger) --- */
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('is-active');
        });

        // Menü schließen wenn Link geklickt wird
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('is-active');
        }));
    }

    /* --- WEICHES SCROLLEN (Smooth Scroll) --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if(target) {
                const headerOffset = 80; // Wegen der fixen Navbar
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    /* --- COOKIE & GOOGLE MAPS LOGIK (DSGVO) --- */
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    
    // Elemente für die Karte
    const mapPlaceholder = document.getElementById('map-placeholder');
    const mapIframe = document.getElementById('google-map');
    const mapActivateBtn = document.getElementById('activate-map-btn');

    // Funktion: Karte wirklich laden (src Attribut setzen)
    function loadGoogleMaps() {
        if (mapIframe && mapPlaceholder) {
            const realUrl = mapIframe.getAttribute('data-src');
            if (realUrl) {
                mapIframe.src = realUrl;
            }
            mapPlaceholder.classList.add('hidden');
        }
    }

    // Funktion: Zustimmung speichern
    function acceptAll() {
        localStorage.setItem('cookiesAccepted', 'true');
        if (cookieBanner) cookieBanner.style.display = 'none';
        loadGoogleMaps();
    }

    // Check beim Start: Wurde schon zugestimmt?
    if (localStorage.getItem('cookiesAccepted') === 'true') {
        if (cookieBanner) cookieBanner.style.display = 'none';
        loadGoogleMaps();
    } else {
        // Banner anzeigen wenn noch nicht zugestimmt
        if (cookieBanner) {
            setTimeout(() => {
                cookieBanner.style.display = 'block';
            }, 500);
        }
    }

    // Klicks auf Buttons
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            acceptAll();
        });
    }

    if (mapActivateBtn) {
        mapActivateBtn.addEventListener('click', () => {
            acceptAll();
        });
    }
});