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

    /* --- SMOOTH SCROLL --- */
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

    /* --- COOKIE & GOOGLE MAPS LOGIK (DSGVO Explizit) --- */
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    const declineBtn = document.getElementById('decline-cookies');
    
    // Elemente für die Karte
    const mapPlaceholder = document.getElementById('map-placeholder');
    const mapIframe = document.getElementById('google-map');
    const mapActivateBtn = document.getElementById('activate-map-btn');

    // Funktion: Karte laden
    function loadGoogleMaps() {
        if (mapIframe && mapPlaceholder) {
            const realUrl = mapIframe.getAttribute('data-src');
            if (realUrl) {
                mapIframe.src = realUrl;
            }
            mapPlaceholder.classList.add('hidden');
        }
    }

    // Funktion: Wenn "Alles akzeptieren" geklickt wird
    function acceptAll() {
        localStorage.setItem('cookiesAccepted', 'true'); // Speichert "true"
        if (cookieBanner) cookieBanner.style.display = 'none';
        loadGoogleMaps(); // Karte sofort laden
    }

    // Funktion: Wenn "Nur essenzielle / Ablehnen" geklickt wird
    function declineAll() {
        localStorage.setItem('cookiesAccepted', 'false'); // Speichert "false"
        if (cookieBanner) cookieBanner.style.display = 'none';
        // Karte wird NICHT geladen, Placeholder bleibt
    }

    // START PRÜFUNG: Was ist gespeichert?
    const consentStatus = localStorage.getItem('cookiesAccepted');

    if (consentStatus === 'true') {
        // Wurde schon akzeptiert -> Banner weg, Karte an
        if (cookieBanner) cookieBanner.style.display = 'none';
        loadGoogleMaps();
    } else if (consentStatus === 'false') {
        // Wurde abgelehnt -> Banner weg, Karte AUS (Placeholder bleibt sichtbar)
        if (cookieBanner) cookieBanner.style.display = 'none';
    } else {
        // Noch gar nichts entschieden -> Banner anzeigen
        if (cookieBanner) {
            setTimeout(() => {
                cookieBanner.style.display = 'block';
            }, 500);
        }
    }

    // BUTTON EVENTS
    // 1. Akzeptieren im Banner
    if (acceptBtn) {
        acceptBtn.addEventListener('click', acceptAll);
    }

    // 2. Ablehnen im Banner
    if (declineBtn) {
        declineBtn.addEventListener('click', declineAll);
    }

    // 3. Nachträglich auf der Karte aktivieren (Gilt als Akzeptieren)
    if (mapActivateBtn) {
        mapActivateBtn.addEventListener('click', acceptAll);
    }
});