<?php




?>
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <script>
      (() => {
        const params = new URLSearchParams(window.location.search);
        const requestedFrom = params.get("from");
        const from = requestedFrom === "homme.html"
          || requestedFrom === "index.html"
          ? requestedFrom
          : "index.html";
        const desktop = window.matchMedia("(min-width: 768px)");
        let redirected = false;
        const returnToDesktop = () => {
          if (!desktop.matches || redirected) return;
          redirected = true;
          const prefill = {};
          ["service", "date", "heure"].forEach((name) => {
            const value = params.get(name);
            if (value) prefill[name] = value;
          });
          try {
            sessionStorage.setItem("silke_prefill", JSON.stringify(prefill));
          } catch (error) {
            console.error("Impossible de conserver la réservation préparée.", error);
          }
          window.location.replace(`${from}#booking`);
        };
        returnToDesktop();
        desktop.addEventListener("change", returnToDesktop);
      })();
    </script>
    <meta name="robots" content="noindex" />
    <title>Prendre rendez-vous — Silké Hair Spa</title>
    <meta
      name="description"
      content="Réservez votre rendez-vous chez Silké Hair Spa."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Allura&amp;display=swap"
    />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css?family=Cormorant+Garamond:500i&amp;display=swap"
    />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&amp;display=swap"
    />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400&amp;display=swap"
    />
    <link rel="stylesheet" href="css/style.css?v=11" />
    <link rel="stylesheet" href="css/footer.css?v=10" />
    <link rel="stylesheet" href="css/booking.css" />
    <link rel="stylesheet" href="css/message-validation.css?v=2" />
    <style>
      #m-menu {
        position: fixed;
        inset: 0;
        z-index: 60;
        display: flex;
        flex-direction: column;
        gap: 18px;
        padding: 90px 28px;
        background: var(--cream);
        font-size: 34px;
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
        transform: translateY(14px) scale(0.99);
        transition: opacity 260ms ease, transform 360ms cubic-bezier(.2,.7,.2,1), visibility 0s linear 360ms;
      }
      #m-menu.open {
        visibility: visible;
        opacity: 1;
        pointer-events: auto;
        transform: none;
        transition-delay: 0s;
      }
      #m-menu.open > * {
        animation: silke-menu 420ms cubic-bezier(.2,.7,.2,1) both;
      }
      #m-menu.open > :nth-child(2) { animation-delay: 40ms; }
      #m-menu.open > :nth-child(3) { animation-delay: 80ms; }
      #m-menu.open > :nth-child(4) { animation-delay: 120ms; }
      #m-menu.open > :nth-child(5) { animation-delay: 160ms; }
      #m-menu.open > :nth-child(6) { animation-delay: 200ms; }
      #m-menu.open > :nth-child(7) { animation-delay: 240ms; }
      @keyframes silke-menu {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      #m-menu a {
        color: inherit;
        text-decoration: none;
      }
      #m-close {
        position: absolute;
        top: 20px;
        right: 20px;
        border: 0;
        background: none;
        font-size: 28px;
      }
      @media (max-width: 767px) {
        #m-menu {
          gap: 12px;
          max-height: 100svh;
          overflow-y: auto;
          padding: 82px 28px 28px;
          font-size: 22px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        #m-menu,
        #m-menu.open,
        #m-menu.open > * {
          animation: none;
          transition: none;
          transform: none;
          scroll-behavior: auto;
        }
      }
    </style>
  </head>
  <body data-booking-page="true" data-profile="femme">
    <div class="silke-motion mx-auto max-w-[1440px] overflow-hidden bg-card">
      <div aria-hidden="true" class="silke-scroll-progress"></div>
      <a
        href="#main"
        class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-2"
      >
        Aller au contenu
      </a>
      <div class="relative">
        <header class="site-header">
          <div class="site-header__bar">
            <div class="site-header__capsule site-header__capsule--main">
              <a
                href="index.html#home"
                aria-label="Silké Hair Spa — accueil"
                class="inline-flex flex-col leading-none"
              >
                <span class="font-logo text-[26px] italic tracking-tight md:text-[22px]">
                  Silké
                </span>
                <span class="mt-1 text-[7px] font-medium tracking-[0.45em]">
                  HAIR SPA
                </span>
              </a>
              <nav
                aria-label="Principal"
                class="site-header__nav"
              >
                <ul class="site-header__links">
                  <li><a href="index.html#home">Accueil</a></li>
                  <li><a href="index.html#services">Services</a></li>
                  <li><a href="index.html#pricing">Tarifs</a></li>
                  <li><a href="index.html#artists">Artistes</a></li>
                  <li><a href="index.html#reviews">Avis</a></li>
                  <li><a href="index.html#contact">Contact</a></li>
                </ul>
              </nav>
              <button
                aria-label="Ouvrir le menu"
                aria-expanded="false"
                aria-controls="m-menu"
                class="site-header__burger"
              >
                <span
                  aria-hidden="true"
                  class="flex w-4 flex-col items-end gap-[4px]"
                >
                  <span class="h-px w-4 bg-foreground"></span>
                  <span class="h-px w-3 bg-foreground"></span>
                  <span class="h-px w-4 bg-foreground"></span>
                </span>
              </button>
            </div>
            <div class="site-header__capsule site-header__capsule--cta">
              <nav
                aria-label="Choisir l'univers"
                class="gender-toggle"
                data-active="0"
              >
                <span
                  aria-hidden="true"
                  class="gender-toggle__indicator"
                ></span>
                <a
                  href="index.html"
                  class="gender-toggle__btn"
                >
                  Femme
                </a>
                <a
                  href="homme.html"
                  class="gender-toggle__btn"
                >
                  Homme
                </a>
              </nav>
              <a
                href="#booking-form-slot"
                class="pill site-header__cta"
              >
                Prendre rendez-vous
              </a>
            </div>
          </div>
        </header>
        <main id="main">
          <section class="reservation-page" aria-labelledby="reservation-title">
            <a
              class="reservation-back"
              data-booking-back
              href="index.html"
            >
              ← Retour
            </a>
            <header class="reservation-heading">
              <p class="reservation-eyebrow">(Votre fauteuil vous attend)</p>
              <h1
                id="reservation-title"
                class="font-display-tight"
              >
                Prendre rendez-vous
              </h1>
              <p class="reservation-intro" data-reservation-intro>
                Indiquez vos envies, nous vous recontactons pour confirmer.
              </p>
            </header>
            <div class="reservation-layout">
              <aside class="reservation-page-info">
                <h2>Infos pratiques</h2>
                <dl>
                  <div>
                    <dt>Téléphone</dt>
                    <dd>
                      <a href="tel:+18001235689">+1 800 123 5689</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Horaires</dt>
                    <dd>Lundi - Samedi, 9h00 - 19h00</dd>
                  </div>
                  <div>
                    <dt>Adresse</dt>
                    <dd>Yamoussoukro, Côte d'Ivoire</dd>
                  </div>
                </dl>
                <a
                  class="reservation-whatsapp"
                  href="https://wa.me/18001235689"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Nous écrire sur WhatsApp
                </a>
              </aside>
              <div id="booking-form-slot" class="booking-form-area"></div>
            </div>
          </section>
        </main>
      </div>
      <footer id="contact" class="sk-footer">
        <div class="sk-inner">
          <nav class="sk-nav" aria-label="Footer">
            <div class="sk-top">
              <div class="sk-col">
                <a class="sk-home " href="index.html#home">
                  Silké Hair Spa — home
                </a>
                <p>Hair cuts, color &amp; care</p>
                <p>Curls, coils, waves &amp; bridal</p>
              </div>
              <div class="sk-col">
                <p>Mon - Sat: 9:00am - 19:00pm</p>
                <a class="sk-link" href="#booking-form-slot">
                  Book an Appointment
                </a>
              </div>
              <div class="sk-col sk-right">
                <p>24 Rue des Lilas, Paris</p>
                <p>2026</p>
              </div>
            </div>
            <p class="sk-title font-logo" aria-hidden="true">
              Silk<span class="sk-accent">é</span> Hair Spa
            </p>
            <div class="sk-bottom">
              <div class="sk-row">
                <a class="sk-link" href="tel:+18001235689">Contact</a>
                <a
                  class="sk-link"
                  href="mailto:hello@silkehairspa.com"
                >
                  hello@silkehairspa.com
                </a>
                <div class="sk-social">
                  <a class="sk-link" href="https://instagram.com/">Instagram</a>
                  <a class="sk-link" href="https://pinterest.com/">Pinterest</a>
                  <a class="sk-link" href="https://tiktok.com/">TikTok</a>
                </div>
              </div>
              <div class="sk-row sk-row-legal">
                <p>© 2026 Silké Hair Spa. All rights reserved.</p>
                <a class="sk-link sk-privacy" href="index.html#contact">
                  Privacy Policy
                </a>
              </div>
            </div>
          </nav>
        </div>
      </footer>
    </div>
    <nav id="m-menu" aria-label="Menu mobile">
      <button id="m-close" aria-label="Fermer le menu">✕</button>
      <div class="mobile-menu__gender hidden">
        <nav
          aria-label="Choisir l'univers"
          class="gender-toggle"
          data-active="0"
        >
          <span
            aria-hidden="true"
            class="gender-toggle__indicator"
          ></span>
          <a href="index.html" class="gender-toggle__btn">Femme</a>
          <a href="homme.html" class="gender-toggle__btn">Homme</a>
        </nav>
      </div>
      <a href="index.html#home">Accueil</a>
      <a href="index.html#services">Services</a>
      <a href="index.html#pricing">Tarifs</a>
      <a href="index.html#artists">Artistes</a>
      <a href="index.html#reviews">Avis</a>
      <a href="index.html#contact">Contact</a>
      <a class="mobile-menu__booking" href="#booking-form-slot">
        Prendre rendez-vous
      </a>
    </nav>
    <script src="js/message-validation.js?v=1"></script>
    <script type="module" src="js/main.js?v=19"></script>
    <script type="module" src="js/booking.js?v=8"></script>
    <script src="js/footer.js?v=11"></script>
  </body>
</html>
