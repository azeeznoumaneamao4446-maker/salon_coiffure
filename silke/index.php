<?php 
?>
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Silké Hair Spa — Salon de coiffure</title>
    <meta name="description" content="Silké Hair Spa : coupes, couleur et soins haut de gamme." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@1,500&family=Inter:wght@400;500;700&family=Manrope:wght@300;400&display=swap"
    />
    <link rel="stylesheet" href="css/style.css?v=26" />
    <link rel="stylesheet" href="css/calendar.css" />
    <link rel="stylesheet" href="css/footer.css?v=13" />
    <link rel="stylesheet" href="css/message-validation.css?v=2" />
    <style>
      .reveal {
        opacity: 0;
        transform: translateY(28px);
        transition:
          opacity 0.9s ease,
          transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .reveal.in {
        opacity: 1;
        transform: none;
      }
      #m-menu {
        position: fixed;
        inset: 0;
        z-index: 60;
        background: var(--cream, #f7f1e8);
        display: flex;
        flex-direction: column;
        padding: 90px 28px;
        gap: 18px;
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
        font-size: 28px;
        background: none;
        border: 0;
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
        }
        .reveal {
          opacity: 1;
          transform: none;
          transition: none;
        }
      }
    </style>
    <noscript>
      <style>
        #booking {
          display: block !important;
        }
      </style>
    </noscript>
  </head>
  <body data-profile="femme">
    <div class="silke-motion mx-auto max-w-[1440px] overflow-hidden bg-card">
      <div aria-hidden="true" class="silke-scroll-progress"></div>
      <a
        href="#main"
        class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-2"
        >Aller au contenu</a
      >
      <div class="relative">
        <header class="site-header">
          <div class="site-header__bar">
            <div class="site-header__capsule site-header__capsule--main">
              <a
                href="#home"
                aria-label="Silké Hair Spa — accueil"
                class="inline-flex flex-col leading-none"
              >
                <span class="font-logo text-[26px] italic tracking-tight md:text-[22px]">Silké</span>
                <span class="mt-1 text-[7px] font-medium tracking-[0.45em]">HAIR SPA</span>
              </a>
              <nav
                aria-label="Principal"
                class="site-header__nav"
              >
                <ul class="site-header__links">
                  <li>
                    <a href="#home">Accueil</a>
                  </li>
                  <li>
                    <a href="#services">Services</a>
                  </li>
                  <li>
                    <a href="#pricing">Tarifs</a>
                  </li>
                  <li>
                    <a href="#artists">Artistes</a>
                  </li>
                  <li>
                    <a href="#reviews">Avis</a>
                  </li>
                  <li>
                    <a href="#contact">Contact</a>
                  </li>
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
                  aria-current="page" class="gender-toggle__btn"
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
                href="tel:+18001235689"
                aria-label="Appeler le salon"
                class="site-header__phone"
              >
                ☏
              </a>
              <a
                href="#booking"
                class="pill site-header__cta"
                data-book
              >
                Prendre rendez-vous
              </a>
            </div>
          </div>
        </header>
        <main id="main">
          <section
            id="home"
            aria-labelledby="hero-title"
            class="hero-mobile relative overflow-hidden bg-hero"
          >
            <div class="lg:hidden">
              <div class="hero-mobile-visual relative h-[400px] sm:h-[520px]">
                <img
                  src="images/474777985741961073.jpg"
                  alt="Modèle portant de longues tresses"
                  width="1024"
                  height="1280"
                  class="hero-mobile-image absolute inset-0 h-full w-full object-cover
                    object-[50%_8%]"
                />
                <div class="absolute inset-0 fade-cream"></div>
                <p
                  aria-hidden="true"
                  class="hero-mobile-art ghost-type absolute inset-x-0 bottom-[64px]
                    text-center text-[118px] sm:text-[160px]"
                >
                  coiffure
                  <br />
                  studio
                </p>
                <p
                  aria-hidden="true"
                  class="hero-mobile-script script-note absolute right-4 top-[170px]
                    rotate-[-14deg] text-[44px] sm:top-[220px]"
                >
                  Avec soin
                </p>
              </div>
              <div class="hero-mobile-copy px-5 pb-[34px] sm:px-8">
                <p class="hero-mobile-label text-[10px] text-muted-foreground">
                  (Salon de coiffure)
                </p>
                <h1
                  id="hero-title"
                  class="hero-mobile-title font-display-tight mt-4
                    text-[34px] leading-[1.05] sm:text-[44px]"
                >
                  Un style qui vous ressemble, chaque jour
                </h1>
                <p
                  class="hero-mobile-description mt-4 max-w-sm text-[11px]
                    leading-relaxed text-muted-foreground"
                >
                  Dans notre salon, des coiffeurs passionnés créent coupes, couleurs
                  et coiffages qui révèlent votre beauté naturelle — à chaque visite.
                </p>
                <div class="hero-actions">
                  <a
                    class="hero-mobile-booking pill mt-6 h-11 px-5 text-[12px]"
                    data-book
                    href="#booking"
                  >
                    Prendre rendez-vous
                  </a>
                  <div class="hero-mobile-selector hidden">
                    <p class="sr-only">Vous cherchez pour :</p>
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
                        aria-current="page"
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
                  </div>
                </div>
              </div>
            </div>
            <div class="relative hidden h-[clamp(560px,46vw,720px)] lg:block">
              <img
                src="images/Portrait glamour africain aux tresses cuivrées.png"
                alt="Modèle aux boucles brunes et aux tresses"
                width="1024"
                height="1280"
                class="mask-sides hero-centered absolute left-1/2 top-0 h-[118%] w-auto max-w-none object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-r from-beige/70 via-transparent to-beige/40"
              ></div>
              <div class="absolute inset-x-0 bottom-0 h-1/2 fade-white"></div>
              <div class="relative z-10 px-[6%] pt-[130px]">
                <h1
                  class="font-display-tight max-w-[380px] text-[clamp(42px,4vw,66px)] leading-[1.02]"
                >
                  Un style<br />qui vous ressemble,<br />chaque jour
                </h1>
                <p class="mt-8 max-w-[300px] text-[10px] leading-relaxed text-muted-foreground">
                  Dans notre salon, des coiffeurs passionnés créent coupes, couleurs et coiffages qui révèlent votre beauté naturelle — à chaque visite.
                </p>
                <a
                  href="#booking"
                  data-book
                  class="mt-8 grid h-[130px] w-[130px] place-items-center rounded-full border border-foreground/70 text-[10px] transition-colors duration-300 hover:bg-foreground hover:text-primary-foreground"
                >
                  Prendre rendez-vous
                </a>
              </div>
              <p
                aria-hidden="true"
                class="ghost-type absolute bottom-[-0.05em] left-[22%] z-10 whitespace-nowrap text-[clamp(140px,15vw,230px)]"
              >
                studio coiffure
              </p>
              <p
                aria-hidden="true"
                class="script-note absolute bottom-[90px] right-[8%] z-10 rotate-[-12deg] text-[clamp(60px,6vw,96px)]"
              >
                Avec soin
              </p>
            </div>
            <div
              aria-label="Calendrier des créneaux disponibles"
              class="silke-calendar reveal"
              data-calendar
              role="region"
            ></div>
          </section>
          <section
            id="services"
            aria-labelledby="services-title"
            class="bg-card px-5 pb-5 pt-[34px] sm:px-6 lg:pt-12"
          >
            <div class="text-center">
              <p class="eyebrow text-[9px] normal-case lg:uppercase">
                (Cœurs attentionnés, mains expertes)
              </p>
              <h2
                id="services-title"
                class="font-display-tight mx-auto mt-3 max-w-[340px] text-[22px] leading-[1.15] sm:max-w-none lg:text-[30px]"
              >
                Des prestations haut de gamme pour <br class="hidden lg:block" />un look qui vous signe
              </h2>
            </div>
            <ul
              class="mx-auto mt-6 grid max-w-[1320px] grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]"
            >
              <li
                class="group relative h-[220px] overflow-hidden rounded-[10px] border border-foreground/40 bg-card sm:h-[260px] lg:h-[clamp(185px,16vw,260px)]"
              >
                <img
                  src="images/298715387799494133.jpg"
                  alt="Modèle portant une coiffure afro naturelle"
                  loading="lazy"
                  width="896"
                  height="1024"
                  class="img-zoom absolute right-0 top-0 h-full w-[62%] object-cover"
                  style="object-position: 30% 40%"
                />
                <div class="relative flex h-full flex-col p-4">
                  <span
                    class="w-fit rounded-full border border-foreground/60 bg-card/80 px-2.5 py-0.5 text-[9px]"
                    >Coiffeurs experts</span
                  >
                  <div class="mt-auto">
                    <h3 class="font-display-tight whitespace-pre-line text-[17px] leading-[1.15]">
                      Coupes de précision
                    </h3>
                    <span class="service-price">dès 29 500 FCFA</span>
                    <p
                      class="mt-3 hidden max-w-[45%] text-[9px] leading-relaxed text-muted-foreground lg:block"
                    >
                      Nos coiffeurs réalisent des coupes précises, <br>
                       adaptées à votre visage et à la texture de vos <br>
                        cheveux, pour un style facile au quotidien.
                    </p>
                    <a
                      href="#booking"
                      data-book
                      data-book="Coupes de précision"
                      aria-label="En savoir plus sur Coupes de précision"
                      class="mt-3 grid h-8 w-8 place-items-center rounded-full border border-foreground/70 bg-card/70 text-xs transition-colors duration-300 hover:bg-foreground hover:text-primary-foreground"
                    >
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </li>
              <li
                class="group relative h-[220px] overflow-hidden rounded-[10px] border border-foreground/40 bg-card sm:h-[260px] lg:h-[clamp(185px,16vw,260px)]"
              >
                <img
                  src="images/474777985741961073.jpg"
                  alt="Modèle portant une coiffure tressée volumineuse"
                  loading="lazy"
                  width="896"
                  height="1024"
                  class="img-zoom absolute right-0 top-0 h-full w-[62%] object-cover"
                  style="object-position: 25% 30%"
                />
                <div class="relative flex h-full flex-col p-4">
                  <span
                    class="w-fit rounded-full border border-foreground/60 bg-card/80 px-2.5 py-0.5 text-[9px]"
                    >Rituels nourrissants</span
                  >
                  <div class="mt-auto">
                    <h3 class="font-display-tight whitespace-pre-line text-[17px] leading-[1.15]">
                      Soins <br>
                      capillaires de <br>
                       luxe
                    </h3>
                    <span class="service-price">dès 78 500 FCFA</span>
                    <a
                      href="#booking"
                      data-book
                      data-book="Soins capillaires de luxe"
                      aria-label="En savoir plus sur Soins capillaires de luxe"
                      class="mt-3 grid h-8 w-8 place-items-center rounded-full border border-foreground/70 bg-card/70 text-xs transition-colors duration-300 hover:bg-foreground hover:text-primary-foreground"
                    >
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </li>
              <li
                class="group relative h-[220px] overflow-hidden rounded-[10px] border border-foreground/40 bg-card sm:h-[260px] lg:h-[clamp(185px,16vw,260px)] sm:col-span-2 lg:col-span-1"
              >
                <img
                  src="images/✨ Colour 27 &amp; Ivory Blonde Boho Knotless Braids 🤍💛.jpg"
                  alt="Modèle portant des tresses dorées et ivoire"
                  loading="lazy"
                  width="896"
                  height="1024"
                  class="img-zoom absolute right-0 top-0 h-full w-[62%] object-cover"
                  style="object-position: 60% 40%"
                />
                <div class="relative flex h-full flex-col p-4">
                  <span
                    class="w-fit rounded-full border border-foreground/60 bg-card/80 px-2.5 py-0.5 text-[9px]"
                    >Couleur sur mesure</span
                  >
                  <div class="mt-auto">
                    <h3 class="font-display-tight whitespace-pre-line text-[17px] leading-[1.15]">
                      Coloration  <br> 
                      experte
                    </h3>
                    <span class="service-price">dès 52 500 FCFA</span>
                    <a
                      href="#booking"
                      data-book
                      data-book="Coloration experte"
                      aria-label="En savoir plus sur Coloration experte"
                      class="mt-3 grid h-8 w-8 place-items-center rounded-full border border-foreground/70 bg-card/70 text-xs transition-colors duration-300 hover:bg-foreground hover:text-primary-foreground"
                    >
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </li>
              <li
                class="group relative h-[220px] overflow-hidden rounded-[10px] border border-foreground/40 bg-card sm:h-[260px] lg:h-[clamp(185px,16vw,260px)]"
              >
                <img
                  src="images/jh.jpg"
                  alt="Modèle avec une coiffure afro naturelle"
                  loading="lazy"
                  width="896"
                  height="1024"
                  class="img-zoom absolute right-0 top-0 h-full w-[62%] object-cover"
                  style="object-position: 50% 30%"
                />
                <div class="relative flex h-full flex-col p-4">
                  <span
                    class="w-fit rounded-full border border-foreground/60 bg-card/80 px-2.5 py-0.5 text-[9px]"
                    >Texture naturelle</span
                  >
                  <div class="mt-auto">
                    <h3 class="font-display-tight whitespace-pre-line text-[17px] leading-[1.15]">
                      Afro naturel
                    </h3>
                    <span class="service-price">dès 14 000 FCFA</span>
                    <p
                      class="mt-3 hidden max-w-[45%] text-[9px] leading-relaxed text-muted-foreground lg:block"
                    >
                      Définition, coupe et soins pour révéler le volume et la texture naturelle des cheveux.
                    </p>
                    <a
                      href="#booking"
                      data-book
                      data-book="Afro naturel"
                      aria-label="En savoir plus sur l'afro naturel"
                      class="mt-3 grid h-8 w-8 place-items-center rounded-full border border-foreground/70 bg-card/70 text-xs transition-colors duration-300 hover:bg-foreground hover:text-primary-foreground"
                    >
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </li>
              <li
                class="group relative h-[220px] overflow-hidden rounded-[10px] border border-foreground/40 bg-card sm:h-[260px] lg:h-[clamp(185px,16vw,260px)]"
              >
                <img
                  src="images/jhb.jpg"
                  alt="Modèle avec une coupe mi-longue et une frange"
                  loading="lazy"
                  width="896"
                  height="1024"
                  class="img-zoom absolute right-0 top-0 h-full w-[62%] object-cover"
                  style="object-position: 50% 25%"
                />
                <div class="relative flex h-full flex-col p-4">
                  <span
                    class="w-fit rounded-full border border-foreground/60 bg-card/80 px-2.5 py-0.5 text-[9px]"
                    >Coiffage personnalisé</span
                  >
                  <div class="mt-auto">
                    <h3 class="font-display-tight whitespace-pre-line text-[17px] leading-[1.15]">
                      Coupe &amp; brushing
                    </h3>
                    <span class="service-price">dès 29 500 FCFA</span>
                    <a
                      href="#booking"
                      data-book
                      data-book="Coupe & brushing"
                      aria-label="En savoir plus sur Coupe et brushing"
                      class="mt-3 grid h-8 w-8 place-items-center rounded-full border border-foreground/70 bg-card/70 text-xs transition-colors duration-300 hover:bg-foreground hover:text-primary-foreground"
                    >
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </li>
              <li
                class="group relative h-[220px] overflow-hidden rounded-[10px] border border-foreground/40 bg-card sm:h-[260px] lg:h-[clamp(185px,16vw,260px)] sm:col-span-2 lg:col-span-1"
              >
                <img
                  src="images/KJH.jpg"
                  alt="Modèle avec des tresses africaines plaquées"
                  loading="lazy"
                  width="896"
                  height="1024"
                  class="img-zoom absolute right-0 top-0 h-full w-[62%] object-cover"
                  style="object-position: 50% 25%"
                />
                <div class="relative flex h-full flex-col p-4">
                  <span
                    class="w-fit rounded-full border border-foreground/60 bg-card/80 px-2.5 py-0.5 text-[9px]"
                    >Tresses protectrices</span
                  >
                  <div class="mt-auto">
                    <h3 class="font-display-tight whitespace-pre-line text-[17px] leading-[1.15]">
                      Tresses africaines
                    </h3>
                    <span class="service-price">dès 15 000 FCFA</span>
                    <a
                      href="#booking"
                      data-book
                      data-book="Tresses africaines"
                      aria-label="En savoir plus sur les tresses africaines"
                      class="mt-3 grid h-8 w-8 place-items-center rounded-full border border-foreground/70 bg-card/70 text-xs transition-colors duration-300 hover:bg-foreground hover:text-primary-foreground"
                    >
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </section>
          <section
            id="offer"
            aria-labelledby="offer-title"
            class="bg-services px-5 pb-[52px] pt-[52px] lg:pb-[88px] lg:pt-[88px]"
          >
            <div class="relative mx-auto text-center">
              <p
                aria-hidden="true"
                class="pointer-events-none select-none font-display text-[96px] leading-none tracking-[-0.07em] text-beige/80 sm:text-[150px] lg:text-[200px]"
              >
                services
              </p>
              <p
                class="script-note absolute left-1/2 top-[-6px] -translate-x-[70%] rotate-[-8deg] whitespace-nowrap text-[56px] sm:text-[80px] lg:text-[110px]"
              >
                Nos prestations
              </p>
              <h2
                id="offer-title"
                class="font-display-tight relative -mt-4 text-[20px] leading-[1.25] lg:-mt-10 lg:text-[24px]"
              >
                Des soins experts pour chaque type,<br />texture et style de cheveux
              </h2>
            </div>
            <ul
              class="mx-auto mt-10 w-full border-t border-foreground/40 lg:w-[70%] lg:max-w-[980px]"
            >
              <li
                class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-foreground/40 py-5"
              >
                <div class="flex min-w-0 items-center gap-4">
                  <div class="min-w-0">
                    <h3
                      class="font-display-tight flex items-start gap-2 text-[26px] leading-none lg:text-[30px]"
                    >
                      <span aria-hidden="true" class="mt-0.5 text-[11px]">✂</span>Coupes
                    </h3>
                    <p class="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                      Coupes précises et coiffages adaptés à votre visage, à vos cheveux et à votre style.
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  data-book
                  data-book="Coupes de précision"
                  aria-label="En savoir plus sur Coupes"
                  class="pill h-8 shrink-0 px-4 text-[9px]"
                >
                  En savoir plus
                </a>
              </li>
              <li
                class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-foreground/40 py-5"
              >
                <div class="flex min-w-0 items-center gap-4">
                  <img
                    src="images/Need inspiration for your next protective….jpg"
                    alt="Coiffure protectrice tressée"
                    loading="lazy"
                    width="944"
                    height="704"
                    class="hidden h-[64px] w-[92px] shrink-0 rounded-[8px] object-cover sm:block"
                  />
                  <div class="min-w-0">
                    <h3
                      class="font-display-tight flex items-start gap-2 text-[26px] leading-none lg:text-[30px]"
                    >
                      <span aria-hidden="true" class="mt-0.5 text-[11px]">◊</span>Coloration
                    </h3>
                    <p class="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                      Balayage, mèches et couleur complète avec des formules haut de gamme qui respectent vos cheveux.
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  data-book
                  data-book="Coloration experte"
                  aria-label="En savoir plus sur Coloration"
                  class="pill h-8 shrink-0 px-4 text-[9px] bg-foreground text-primary-foreground"
                >
                  En savoir plus
                </a>
              </li>
              <li
                class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-foreground/40 py-5"
              >
                <div class="flex min-w-0 items-center gap-4">
                  <div class="min-w-0">
                    <h3
                      class="font-display-tight flex items-start gap-2 text-[26px] leading-none lg:text-[30px]"
                    >
                      <span aria-hidden="true" class="mt-0.5 text-[11px]">✧</span>Soin kératine
                    </h3>
                    <p class="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                      Lissage à la kératine et rituels réparateurs pour des cheveux doux, brillants et sans frisottis.
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  data-book
                  data-book="Soin kératine"
                  aria-label="En savoir plus sur Soin kératine"
                  class="pill h-8 shrink-0 px-4 text-[9px]"
                >
                  En savoir plus
                </a>
              </li>
              <li
                class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-foreground/40 py-5"
              >
                <div class="flex min-w-0 items-center gap-4">
                  <div class="min-w-0">
                    <h3
                      class="font-display-tight flex items-start gap-2 text-[26px] leading-none lg:text-[30px]"
                    >
                      <span aria-hidden="true" class="mt-0.5 text-[11px]">♢</span>Coiffage
                    </h3>
                    <p class="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                      Brushings, ondulations souples et looks lisses qui tiennent du matin au soir.
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  data-book
                  data-book="Coupe & brushing"
                  aria-label="En savoir plus sur Coiffage"
                  class="pill h-8 shrink-0 px-4 text-[9px]"
                >
                  En savoir plus
                </a>
              </li>
              <li
                class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-foreground/40 py-5"
              >
                <div class="flex min-w-0 items-center gap-4">
                  <div class="min-w-0">
                    <h3
                      class="font-display-tight flex items-start gap-2 text-[26px] leading-none lg:text-[30px]"
                    >
                      <span aria-hidden="true" class="mt-0.5 text-[11px]">♔</span>Coiffure de mariée
                    </h3>
                    <p class="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                      Chignons élégants et coiffures d'événement pour les mariages et vos plus beaux moments.
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  data-book
                  data-book="Coiffure de mariée"
                  aria-label="En savoir plus sur Coiffure de mariée"
                  class="pill h-8 shrink-0 px-4 text-[9px]"
                >
                  En savoir plus
                </a>
              </li>
            </ul>
          </section>
          <section
            id="features"
            aria-label="À la une"
            class="grid grid-cols-1 bg-card md:grid-cols-2"
          >
            <article
              class="group relative h-[420px] overflow-hidden sm:h-[480px] lg:h-[clamp(420px,34vw,560px)]"
            >
              <img
                src="images/All posts • Instagram.jpg"
                alt="Modèle avec des tresses plaquées et des boucles naturelles"
                loading="lazy"
                width="1024"
                height="1024"
                class="img-zoom feature-image--reduced-zoom absolute inset-0 h-full w-full object-cover"
                style="object-position: 50% 30%"
              />
              <div class="absolute inset-0 fade-white"></div>
              <div
                class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-7"
              >
                <div class="relative">
                  <h2
                    class="font-display-tight whitespace-pre-line text-[24px] leading-[1.15] lg:text-[28px]"
                  >
                    Des soins pour chaque texture
                  </h2>
                  <p
                    aria-hidden="true"
                    class="script-note absolute -top-6 left-[52%] rotate-[-14deg] text-[64px] lg:text-[80px]"
                  >
                    Un
                  </p>
                </div>
                <a
                  href="#booking"
                  data-book
                  data-book="Soins capillaires de luxe"
                  class="shrink-0 pb-1 text-[10px] hover:text-script"
                >
                  Découvrir <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
            <article
              class="group relative h-[420px] overflow-hidden sm:h-[480px] lg:h-[clamp(420px,34vw,560px)]"
            >
              <img
                src="images/Selfie miroir en denim et boucles naturelles.png"
                alt="Modèle avec des tresses plaquées et un afro naturel"
                loading="lazy"
                width="1024"
                height="1024"
                class="img-zoom absolute inset-0 h-full w-full object-cover"
                style="object-position: 40% 20%"
              />
              <div class="absolute inset-0 fade-white"></div>
              <div
                class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-7"
              >
                <div class="relative">
                  <h2
                    class="font-display-tight whitespace-pre-line text-[24px] leading-[1.15] lg:text-[28px]"
                  >
                    Une couleur lumineuse signée nos coloristes
                  </h2>
                  <p
                    aria-hidden="true"
                    class="script-note absolute -top-6 left-[52%] rotate-[-14deg] text-[64px] lg:text-[80px]"
                  >
                    Deux
                  </p>
                </div>
                <a
                  href="#booking"
                  data-book
                  data-book="Coloration experte"
                  class="shrink-0 pb-1 text-[10px] hover:text-script"
                >
                  Découvrir <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </section>
          <section
            id="pricing"
            aria-labelledby="pricing-title"
            class="pricing"
          >
            <div class="pricing__inner">
              <header class="pricing__head">
                <h2
                  id="pricing-title"
                  class="font-display-tight pricing__title"
                >
                  Tarifs speciaux
                <p class="pricing__subtitle">
                  Transparents. Sans surprise.
                </p>
              </header>
              <div
                class="pricing__grid swipe-carousel swipe-carousel--pricing"
                role="region"
                aria-label="Tarifs"
                tabindex="0"
              >
                <article
                  class="pricing-card pricing-card--light"
                  aria-labelledby="price-cut"
                >
                  <h3
                    id="price-cut"
                    class="pricing-card__label"
                  >
                    Coupe &amp; brushing
                  </h3>
                  <p class="font-display-tight pricing-card__price">
                    dès 29 500 FCFA
                  </p>
                  <p class="pricing-card__desc">
                    Diagnostic, shampoing, coupe sur mesure et coiffage.
                  </p>
                  <a
                    href="#booking"
                    data-book
                    class="pill pricing-card__btn pricing-card__btn--full"
                    data-book="Coupes de précision"
                  >
                    Réserver
                  </a>
                </article>
                <article
                  class="pricing-card pricing-card--featured"
                  aria-labelledby="price-color"
                >
                  <div class="pricing-card__top">
                    <h3
                      id="price-color"
                      class="pricing-card__label"
                    >
                      Couleur &amp; balayage
                    </h3>
                    <span class="font-logo pricing-card__badge">
                      Populaire
                    </span>
                  </div>
                  <p class="font-display-tight pricing-card__price">
                    dès 52 500 FCFA
                  </p>
                  <p class="pricing-card__desc">
                    Coloration végétale ou balayage, gloss et soin inclus.
                  </p>
                  <a
                    href="#booking"
                    data-book
                    class="pill pricing-card__btn"
                    data-book="Coloration experte"
                  >
                    Réserver
                  </a>
                </article>
                <article
                  class="pricing-card pricing-card--dark"
                  aria-labelledby="price-event"
                >
                  <h3
                    id="price-event"
                    class="pricing-card__label"
                  >
                    Mariage &amp; événement
                  </h3>
                  <p class="font-display-tight pricing-card__price">
                    Sur devis
                  </p>
                  <p class="pricing-card__desc">
                    Essai, coiffure le jour J, déplacement possible.
                  </p>
                  <a
                    href="#contact"
                    class="pill pricing-card__btn pricing-card__btn--invert"
                  >
                    Nous contacter
                  </a>
                </article>
              </div>
              <div
                class="swipe-progress"
                role="progressbar"
                aria-label="Progression des tarifs"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow="0"
              >
                <span></span>
              </div>
              <p class="pricing__more">
                Soin kératine dès 78 500 FCFA · Coiffage dès 23 000 FCFA · Devis confirmé lors de la
                consultation, avant de commencer.
              </p>
            </div>
          </section>
          <section aria-label="Marques partenaires" class="bg-card py-8">
            <ul
              class="no-scrollbar mx-auto flex max-w-[1320px] snap-x items-center gap-12 overflow-x-auto px-5 text-muted-foreground lg:justify-between lg:gap-4 lg:px-10"
            >
              <li class="flex shrink-0 snap-start flex-col items-center leading-none">
                <span class="text-[13px] font-logo tracking-[0.35em]">AURELLE</span
                ><span class="mt-1 text-[6px] tracking-[0.3em]">— PARIS —</span>
              </li>
              <li class="flex shrink-0 snap-start flex-col items-center leading-none">
                <span class="text-[13px] font-logo tracking-[0.2em]">ONDINE</span
                ><span class="mt-1 text-[6px] tracking-[0.3em]">HAIR SPA</span>
              </li>
              <li class="flex shrink-0 snap-start flex-col items-center leading-none">
                <span
                  class="grid h-8 w-8 place-items-center rounded-full border border-muted-foreground text-sm font-logo"
                  >V</span
                >
              </li>
              <li class="flex shrink-0 snap-start flex-col items-center leading-none">
                <span class="text-[9px]">✧</span
                ><span class="text-[13px] font-logo tracking-[0.25em]">LUMIÈRE</span>
              </li>
              <li class="flex shrink-0 snap-start flex-col items-center leading-none">
                <span class="text-[13px] font-logo tracking-[0.35em]">VELOUR</span
                ><span class="mt-1 text-[6px] tracking-[0.3em]">— HAIR LABORATORY —</span>
              </li>
              <li class="flex shrink-0 snap-start flex-col items-center leading-none">
                <span class="text-[13px] font-logo tracking-[0.3em]">ORCHID</span
                ><span class="mt-1 text-[6px] tracking-[0.3em]">PROFESSIONAL</span>
              </li>
            </ul>
          </section>
          <section
            id="artists"
            aria-labelledby="artists-title"
            class="bg-card pb-[52px] pt-6 lg:pb-[88px]"
          >
            <div class="px-5 text-center">
              <p class="eyebrow text-[9px]">(Mains talentueuses, style intemporel)</p>
              <h2
                id="artists-title"
                class="font-display-tight mt-3 text-[22px] leading-[1.2] lg:text-[28px]"
              >
                Rencontrez les artistes<br />derrière votre coiffure
              </h2>
            </div>
            <ul
              class="no-scrollbar swipe-carousel swipe-carousel--artists mx-auto mt-6 flex
                max-w-[760px] snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:grid
                md:grid-cols-3 md:overflow-visible"
              role="region"
              aria-label="Nos coiffeuses"
              tabindex="0"
            >
              <li
                class="group relative aspect-[4/5] w-[68%] shrink-0 snap-center overflow-hidden rounded-[8px] bg-dark-card sm:w-[44%] md:w-auto"
              >
                <img
                  src="images/artist-olivia.jpg"
                  alt="Olivia Laurent tenant des ciseaux professionnels"
                  loading="lazy"
                  width="768"
                  height="960"
                  class="img-zoom absolute inset-0 h-full w-full object-cover object-top"
                />
                <div class="absolute inset-0 fade-dark"></div>
                <div class="absolute bottom-0 p-3 text-on-dark">
                  <h3 class="font-display-tight text-[16px]">Olivia Laurent</h3>
                  <p class="mt-1 text-[7px] font-medium uppercase tracking-[0.08em]">
                    Directrice artistique
                  </p>
                </div>
              </li>
              <li
                class="group relative aspect-[4/5] w-[68%] shrink-0 snap-center overflow-hidden rounded-[8px] bg-dark-card sm:w-[44%] md:w-auto"
              >
                <img
                  src="images/artist-sophia.jpg"
                  alt="Sophia Moreau aux douces ondulations dorées"
                  loading="lazy"
                  width="768"
                  height="960"
                  class="img-zoom absolute inset-0 h-full w-full object-cover object-top"
                />
                <div class="absolute inset-0 fade-dark"></div>
                <div class="absolute bottom-0 p-3 text-on-dark">
                  <h3 class="font-display-tight text-[16px]">Sophia Moreau</h3>
                  <p class="mt-1 text-[7px] font-medium uppercase tracking-[0.08em]">
                    Coloriste senior
                  </p>
                </div>
              </li>
              <li
                class="group relative aspect-[4/5] w-[68%] shrink-0 snap-center overflow-hidden rounded-[8px] bg-dark-card sm:w-[44%] md:w-auto"
              >
                <img
                  src="images/artist-monika.jpg"
                  alt="Monika Rivers en blazer noir"
                  loading="lazy"
                  width="768"
                  height="960"
                  class="img-zoom absolute inset-0 h-full w-full object-cover object-top"
                />
                <div class="absolute inset-0 fade-dark"></div>
                <div class="absolute bottom-0 p-3 text-on-dark">
                  <h3 class="font-display-tight text-[16px]">Monika Rivers</h3>
                  <p class="mt-1 text-[7px] font-medium uppercase tracking-[0.08em]">
                    Coiffeuse experte &amp; barbière
                  </p>
                </div>
              </li>
            </ul>
            <div
              class="swipe-progress"
              role="progressbar"
              aria-label="Progression des coiffeuses"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="0"
            >
              <span></span>
            </div>
          </section>
          <section
            id="reviews"
            aria-labelledby="reviews-title"
            class="bg-cream px-5 py-[52px] lg:py-[88px]"
          >
            <div class="text-center">
              <p class="eyebrow text-[9px]">(Mots doux, clientes ravies)</p>
              <h2
                id="reviews-title"
                class="font-display-tight mx-auto mt-3 max-w-[340px] text-[22px] leading-[1.15] sm:max-w-none lg:text-[30px]"
              >
                Ce que disent nos clientes
              </h2>
            </div>
            <ul
              class="mx-auto mt-8 grid max-w-[1320px] grid-cols-1 gap-[10px] md:grid-cols-3
                swipe-carousel swipe-carousel--reviews"
              role="region"
              aria-label="Avis clients"
              tabindex="0"
            >
              <li
                class="relative flex flex-col rounded-[10px] border border-foreground/30 bg-card p-5 shadow-soft"
              >
                <p
                  aria-hidden="true"
                  class="script-note absolute -top-4 right-4 rotate-[-10deg] text-[44px]"
                >
                  Merci
                </p>
                <p aria-hidden="true" class="text-[12px] tracking-[0.2em] text-script">★★★★★</p>
                <blockquote class="mt-4 flex-1 text-[12px] leading-relaxed text-muted-foreground">
                  “<!-- -->Mes boucles n'ont jamais été aussi belles. L'équipe m'a écoutée, a expliqué chaque étape et le résultat a duré des semaines.<!-- -->”
                </blockquote>
                <footer class="mt-5 border-t border-border/60 pt-3">
                  <p class="font-display-tight text-[15px]">Aïcha B.</p>
                  <p
                    class="mt-0.5 text-[8px] font-medium uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Soin kératine
                  </p>
                </footer>
              </li>
              <li
                class="relative flex flex-col rounded-[10px] border border-foreground/30 bg-card p-5 shadow-soft"
              >
                <p
                  aria-hidden="true"
                  class="script-note absolute -top-4 right-4 rotate-[-10deg] text-[44px]"
                >
                  Merci
                </p>
                <p aria-hidden="true" class="text-[12px] tracking-[0.2em] text-script">★★★★★</p>
                <blockquote class="mt-4 flex-1 text-[12px] leading-relaxed text-muted-foreground">
                  “<!-- -->La couleur est exactement celle dont je rêvais — lumineuse, naturelle, et mes cheveux sont plus forts qu'avant.<!-- -->”
                </blockquote>
                <footer class="mt-5 border-t border-border/60 pt-3">
                  <p class="font-display-tight text-[15px]">Naomi K.</p>
                  <p
                    class="mt-0.5 text-[8px] font-medium uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Coloration
                  </p>
                </footer>
              </li>
              <li
                class="relative flex flex-col rounded-[10px] border border-foreground/30 bg-card p-5 shadow-soft"
              >
                <p
                  aria-hidden="true"
                  class="script-note absolute -top-4 right-4 rotate-[-10deg] text-[44px]"
                >
                  Merci
                </p>
                <p aria-hidden="true" class="text-[12px] tracking-[0.2em] text-script">★★★★★</p>
                <blockquote class="mt-4 flex-1 text-[12px] leading-relaxed text-muted-foreground">
                  “<!-- -->Un lieu calme et magnifique, et une coupe qui repousse parfaitement. Je n'irai plus jamais ailleurs.<!-- -->”
                </blockquote>
                <footer class="mt-5 border-t border-border/60 pt-3">
                  <p class="font-display-tight text-[15px]">Mariam D.</p>
                  <p
                    class="mt-0.5 text-[8px] font-medium uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Coupes
                  </p>
                </footer>
              </li>
            </ul>
            <div
              class="swipe-progress"
              role="progressbar"
              aria-label="Progression des avis clients"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="0"
            >
              <span></span>
            </div>
          </section>
          <section id="faq" aria-labelledby="faq-title" class="bg-card px-5 py-[52px] lg:py-[88px]">
            <div class="text-center">
              <p class="eyebrow text-[9px]">(Bon à savoir)</p>
              <h2
                id="faq-title"
                class="font-display-tight mt-3 text-[22px] leading-[1.2] lg:text-[28px]"
              >
                Questions<br />fréquentes
              </h2>
            </div>
            <div
              class="mx-auto mt-8 w-full border-t border-foreground/40 lg:w-[70%] lg:max-w-[980px]"
            >
              <details class="group border-b border-foreground/40">
                <summary
                  class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&amp;::-webkit-details-marker]:hidden"
                >
                  <h3 class="font-display-tight text-[17px] leading-snug lg:text-[19px]">
                    Comment prendre rendez-vous ?
                  </h3>
                  <span
                    aria-hidden="true"
                    class="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-foreground/60 text-sm transition-transform duration-300 group-open:rotate-45"
                    >+</span
                  >
                </summary>
                <p class="max-w-[620px] pb-5 text-[11px] leading-relaxed text-muted-foreground">
                  Utilisez le formulaire de réservation de cette page ou appelez-nous. Nous confirmons chaque demande par téléphone en quelques heures, pendant nos horaires d'ouverture.
                </p>
              </details>
              <details class="group border-b border-foreground/40">
                <summary
                  class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&amp;::-webkit-details-marker]:hidden"
                >
                  <h3 class="font-display-tight text-[17px] leading-snug lg:text-[19px]">
                    Puis-je annuler ou déplacer mon rendez-vous ?
                  </h3>
                  <span
                    aria-hidden="true"
                    class="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-foreground/60 text-sm transition-transform duration-300 group-open:rotate-45"
                    >+</span
                  >
                </summary>
                <p class="max-w-[620px] pb-5 text-[11px] leading-relaxed text-muted-foreground">
                  Oui — appelez-nous au moins 24 heures à l'avance et nous trouverons ensemble un nouveau créneau, sans frais.
                </p>
              </details>
              <details class="group border-b border-foreground/40">
                <summary
                  class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&amp;::-webkit-details-marker]:hidden"
                >
                  <h3 class="font-display-tight text-[17px] leading-snug lg:text-[19px]">
                    Travaillez-vous avec tous les types de cheveux ?
                  </h3>
                  <span
                    aria-hidden="true"
                    class="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-foreground/60 text-sm transition-transform duration-300 group-open:rotate-45"
                    >+</span
                  >
                </summary>
                <p class="max-w-[620px] pb-5 text-[11px] leading-relaxed text-muted-foreground">
                  Absolument. Nos coiffeurs sont formés à toutes les textures — crépus, bouclés, ondulés ou raides — et chaque visite commence par une consultation personnalisée.
                </p>
              </details>
              <details class="group border-b border-foreground/40">
                <summary
                  class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&amp;::-webkit-details-marker]:hidden"
                >
                  <h3 class="font-display-tight text-[17px] leading-snug lg:text-[19px]">
                    Combien de temps dure une coloration ?
                  </h3>
                  <span
                    aria-hidden="true"
                    class="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-foreground/60 text-sm transition-transform duration-300 group-open:rotate-45"
                    >+</span
                  >
                </summary>
                <p class="max-w-[620px] pb-5 text-[11px] leading-relaxed text-muted-foreground">
                  Entre 1 h 30 et 3 h selon la technique. Nous vous donnons une estimation précise lors de la consultation, avant de commencer.
                </p>
              </details>
              <details class="group border-b border-foreground/40">
                <summary
                  class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&amp;::-webkit-details-marker]:hidden"
                >
                  <h3 class="font-display-tight text-[17px] leading-snug lg:text-[19px]">
                    Quels produits utilisez-vous ?
                  </h3>
                  <span
                    aria-hidden="true"
                    class="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-foreground/60 text-sm transition-transform duration-300 group-open:rotate-45"
                    >+</span
                  >
                </summary>
                <p class="max-w-[620px] pb-5 text-[11px] leading-relaxed text-muted-foreground">
                  Des formules professionnelles et respectueuses de nos marques partenaires, choisies selon votre type de cheveux et vos envies.
                </p>
              </details>
            </div>
          </section>
        <section id="booking" class="booking-section" aria-labelledby="booking-title">
          <div class="booking-panel reveal">
            <div class="booking-info">
              <h2 id="booking-title" class="font-display-tight">Prendre rendez-vous</h2>
              <p class="booking-intro">
                Dites-nous ce dont vous rêvez,
                nous confirmons chaque demande par téléphone.
              </p>
              <dl class="booking-details">
                <div>
                  <dt>Email</dt>
                  <dd><a href="mailto:hello@silkehairspa.com">hello@silkehairspa.com</a></dd>
                </div>
                <div>
                  <dt>Téléphone</dt>
                  <dd><a href="tel:+18001235689">+225 0778491169</a></dd>
                </div>
                <div>
                  <dt>Adresse</dt>
                  <dd>Yamoussoukro, Côte d'Ivoire</dd>
                </div>
                <div>
                  <dt>Horaires</dt>
                  <dd>Lundi - Samedi, 9h00 - 19h00</dd>
                </div>
              </dl>
              <p class="booking-follow">Suivez-nous</p>
              <nav class="booking-socials" aria-label="Réseaux sociaux">
                <a href="https://www.instagram.com/" aria-label="Instagram"
                  target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"
                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                    stroke-linejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M17.5 6.5h.01" />
                  </svg>
                </a>
                <a href="https://www.tiktok.com/" aria-label="TikTok"
                  target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"
                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                    stroke-linejoin="round">
                    <path d="M14 3v12a4 4 0 1 1-4-4M14 3c0 4 3 6 6 6" />
                  </svg>
                </a>
                <a href="https://www.pinterest.com/" aria-label="Pinterest"
                  target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"
                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                    stroke-linejoin="round">
                    <path d="M9 21l3-12m-3 7c-5-3-4-12 3-12s8 10 3 12c-3 1-4-2-3-4" />
                  </svg>
                </a>
                <a href="https://wa.me/18001235689" aria-label="WhatsApp"
                  target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"
                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                    stroke-linejoin="round">
                    <path d="M5 19l-2 2 1-6a9 9 0 1 1 4 5z" />
                    <path d="M8 7c0 5 4 9 9 9l1-3-3-1-1 2-4-4 2-1-1-3z" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/" aria-label="Facebook"
                  target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"
                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                    stroke-linejoin="round">
                    <path d="M14 21V12h3l1-4h-4V6c0-2 1-2 4-2V1h-3c-4 0-5 2-5 5v2H7v4h3v9" />
                  </svg>
                </a>
              </nav>
            </div>
            <div id="booking-form-slot" class="booking-form-area"></div>
          </div>
        </section>
        <section class="mobile-booking-banner" aria-labelledby="mobile-booking-title">
          <div>
            <h2 id="mobile-booking-title" class="font-display-tight">
              Prête pour votre nouveau style ?
            </h2>
            <a
              class="pill mobile-booking-link"
              data-book
              href="#booking"
            >
              Prendre rendez-vous
            </a>
          </div>
        </section>
        </main>
      </div>
      
      <footer id="contact" class="sk-footer sk-reference">
        <div class="sk-reference__inner">
          <div class="sk-reference__main">
            <section class="sk-reference__brand" aria-labelledby="footer-message">
              <a class="sk-reference__mark" href="#home" aria-label="Silk&eacute; Hair Spa, accueil">S</a>
              <p class="sk-reference__eyebrow">SILK&Eacute; HAIR SPA</p>
              <h2 id="footer-message" class="sk-reference__headline">
                Chaque soin est<br />
                une petite <span>parenth&egrave;se</span><br />
                de beaut&eacute;
              </h2>
              <form class="sk-reference__form" action="mailto:hello@silkehairspa.com" method="post" enctype="text/plain">
                <label class="sk-reference__sr-only" for="footer-email">Votre adresse e-mail</label>
                <input id="footer-email" name="email" type="email" placeholder="Votre adresse e-mail" required />
                <button type="submit">S'inscrire <span aria-hidden="true">&rarr;</span></button>
              </form>
              <p class="sk-reference__note">Recevez nos conseils et nos nouveaut&eacute;s, tout en douceur.</p>
            </section>
            <nav class="sk-reference__links" aria-label="Liens de pied de page">
              <div class="sk-reference__link-group">
                <h3>D&eacute;couvrir</h3>
                <a href="#home">Accueil</a>
                <a href="#services">Nos services</a>
                <a href="#pricing">Tarifs</a>
                <a href="#artists">Nos artistes</a>
              </div>
              <div class="sk-reference__link-group">
                <h3>Besoin d'aide ?</h3>
                <a href="#faq">Questions fr&eacute;quentes</a>
                <a href="#booking" data-book>Prendre rendez-vous</a>
                <a href="tel:+2250778491169">+225 07 78 49 11 69</a>
                <a href="mailto:hello@silkehairspa.com">Nous &eacute;crire</a>
              </div>
            </nav>
          </div>
          <div class="sk-reference__trust" aria-label="Nos engagements">
            <span>Conseil personnalis&eacute;</span>
            <span>Toutes les textures</span>
            <span>R&eacute;servation confirm&eacute;e</span>
          </div>
          <div class="sk-reference__bottom">
            <p>&copy; 2026 Silk&eacute; Hair Spa. Tous droits r&eacute;serv&eacute;s.</p>
            <a href="#faq">Confidentialit&eacute; &amp; informations</a>
            <div class="sk-reference__social">
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://pinterest.com/" target="_blank" rel="noopener noreferrer">Pinterest</a>
              <a href="https://tiktok.com/" target="_blank" rel="noopener noreferrer">TikTok</a>
            </div>
          </div>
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
          <a
            href="index.html"
            aria-current="page"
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
      </div>
      <a href="#home">Accueil</a>
      <a href="#services">Services</a>
      <a href="#pricing">Tarifs</a>
      <a href="#artists">Artistes</a>
      <a href="#reviews">Avis</a>
      <a href="#contact">Contact</a>
      <a
        class="mobile-menu__booking"
        data-book
        href="#booking"
      >
        Prendre rendez-vous
      </a>
    </nav>
    <script src="js/message-validation.js?v=1"></script>
    <script type="module" src="js/main.js?v=19"></script>
    <script src="js/calendar.js?v=2" defer></script>
    <script src="js/footer.js?v=11"></script>
  </body>
</html>

