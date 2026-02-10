document.addEventListener('DOMContentLoaded', () => {
    
    /* --- MOBILE MENÜ --- */
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('is-active');
        });

        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('is-active');
        }));
    }

    /* --- WEICHES SCROLLEN --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if(target) {
                const headerOffset = 80;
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
    const declineBtn = document.getElementById('decline-cookies');
    
    // Elemente für die Karte
    const mapPlaceholder = document.getElementById('map-placeholder');
    const mapIframe = document.getElementById('google-map');
    const mapActivateBtn = document.getElementById('activate-map-btn');

    // Funktion: Karte laden (nur wenn erlaubt)
    function loadGoogleMaps() {
        if (mapIframe && mapPlaceholder) {
            const realUrl = mapIframe.getAttribute('data-src');
            if (realUrl) {
                mapIframe.src = realUrl;
            }
            mapPlaceholder.classList.add('hidden'); // Versteckt den grauen Kasten
        }
    }

    // Funktion: Wenn "Alle akzeptieren" geklickt wird
    function acceptAll() {
        localStorage.setItem('cookiesAccepted', 'true');
        if (cookieBanner) cookieBanner.style.display = 'none';
        loadGoogleMaps(); // Karte sofort laden
    }

    // Funktion: Wenn "Nur essenzielle" geklickt wird
    function declineAll() {
        localStorage.setItem('cookiesAccepted', 'false');
        if (cookieBanner) cookieBanner.style.display = 'none';
        // Karte wird NICHT geladen, Banner verschwindet einfach
    }

    // Beim Start prüfen: Was hat der Nutzer früher entschieden?
    const userDecision = localStorage.getItem('cookiesAccepted');

    if (userDecision === 'true') {
        // Erlaubt: Banner weg, Karte an
        if (cookieBanner) cookieBanner.style.display = 'none';
        loadGoogleMaps();
    } else if (userDecision === 'false') {
        // Abgelehnt: Banner weg, Karte bleibt aus (Placeholder sichtbar)
        if (cookieBanner) cookieBanner.style.display = 'none';
    } else {
        // Noch keine Entscheidung: Banner anzeigen
        if (cookieBanner) {
            setTimeout(() => {
                cookieBanner.style.display = 'block';
            }, 500);
        }
    }

    // Button Events hinzufügen
    if (acceptBtn) {
        acceptBtn.addEventListener('click', acceptAll);
    }

    if (declineBtn) {
        declineBtn.addEventListener('click', declineAll);
    }

    if (mapActivateBtn) {
        mapActivateBtn.addEventListener('click', acceptAll);
    }
});