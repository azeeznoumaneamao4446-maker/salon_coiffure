// Silké Hair Spa — interactions en JavaScript pur

// Initialise un carrousel mobile et synchronise sa barre de progression.
function initSwipeCarousel(containerSelector, progressSelector) {
  const container = document.querySelector(containerSelector);
  const progress = document.querySelector(progressSelector);
  const thumb = progress?.querySelector("span");

  if (!container || !progress || !thumb) {
    return;
  }

  const mobileViewport = matchMedia("(max-width: 767px)");
  let cardsRevealed = false;
  const updateProgress = () => {
    if (!mobileViewport.matches) {
      thumb.style.removeProperty("transform");
      if (!thumb.getAttribute("style")) {
        thumb.removeAttribute("style");
      }
      progress.setAttribute("aria-valuenow", "0");
      return;
    }

    const scrollableWidth = container.scrollWidth - container.clientWidth;
    const ratio = scrollableWidth > 0 ? container.scrollLeft / scrollableWidth : 0;
    const percentage = Math.round(ratio * 100);
    thumb.style.transform = `scaleX(${ratio})`;
    progress.setAttribute("aria-valuenow", String(percentage));
    if (!cardsRevealed) {
      container.querySelectorAll(".pricing-card, li").forEach((card) => {
        card.classList.add("in");
      });
      cardsRevealed = true;
    }
  };

  container.addEventListener("scroll", updateProgress, { passive: true });
  container.addEventListener("load", updateProgress, true);
  container.addEventListener("keydown", (event) => {
    if (!mobileViewport.matches || event.target !== container) {
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    const card = container.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(container).gap) || 0;
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollBy({
      left: direction * ((card?.getBoundingClientRect().width || 0) + gap),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  });
  window.addEventListener("resize", updateProgress);
  window.addEventListener("orientationchange", updateProgress);
  document.fonts.ready.then(updateProgress);
  updateProgress();
}

document.addEventListener("DOMContentLoaded", () => {
  const genderToggles = [...document.querySelectorAll(".gender-toggle")];
  if (genderToggles.length) {
    const optionsByToggle = genderToggles.map((toggle) => [
      ...toggle.querySelectorAll(".gender-toggle__btn"),
    ]);
    let navigationTimer;

    // Synchronise les deux versions de la bascule avec la page choisie.
    const syncToggles = (pathname) => {
      genderToggles.forEach((toggle, toggleIndex) => {
        const options = optionsByToggle[toggleIndex];
        let activeIndex = -1;
        options.forEach((option, optionIndex) => {
          const isActive = new URL(option.href, window.location.href).pathname === pathname;
          if (isActive) {
            option.setAttribute("aria-current", "page");
            activeIndex = optionIndex;
          } else {
            option.removeAttribute("aria-current");
          }
        });
        if (activeIndex >= 0) toggle.dataset.active = String(activeIndex);
      });
    };

    // Gère les clics pour les deux bascules sans casser les clics modifiés.
    const handleToggleClick = (event) => {
      if (!(event.target instanceof Element)) return;
      const option = event.target.closest(".gender-toggle__btn");
      if (
        !option ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      ) {
        return;
      }

      window.clearTimeout(navigationTimer);
      event.preventDefault();
      const target = new URL(option.href, window.location.href);
      syncToggles(target.pathname);
      if (target.pathname === window.location.pathname) {
        return;
      }
      navigationTimer = window.setTimeout(() => {
        window.location.assign(option.href);
      }, 120);
    };

    genderToggles.forEach((toggle, toggleIndex) => {
      const options = optionsByToggle[toggleIndex];
      toggle.addEventListener("click", (event) => {
        handleToggleClick(event);
      });
      toggle.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        const currentIndex = options.indexOf(document.activeElement);
        if (currentIndex < 0) return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (currentIndex + direction + options.length) % options.length;
        const nextOption = options[nextIndex];
        nextOption.focus();
        window.clearTimeout(navigationTimer);
        const target = new URL(nextOption.href, window.location.href);
        syncToggles(target.pathname);
        if (target.pathname === window.location.pathname) return;
        navigationTimer = window.setTimeout(() => {
          window.location.assign(nextOption.href);
        }, 120);
      });
    });

    const params = new URLSearchParams(window.location.search);
    const requestedProfile = params.get("profil");
    const activeProfile = requestedProfile === "homme"
      || requestedProfile === "femme"
      ? requestedProfile
      : params.get("from") === "homme.html"
        ? "homme"
        : document.body.dataset.profile === "homme"
          ? "homme"
          : "femme";
    const activePath = document.body.dataset.bookingPage === "true"
      ? new URL(
        activeProfile === "homme" ? "homme.html" : "index.html",
        window.location.href,
      ).pathname
      : window.location.pathname;
    syncToggles(activePath);
  }

  const bookingSection = document.getElementById("booking");
  const bookingSlot = document.querySelector("#booking-form-slot");
  const desktopBooking = matchMedia("(min-width: 768px)");
  const profile = document.body.dataset.profile === "homme" ? "homme" : "femme";
  const from = profile === "homme" ? "homme.html" : "index.html";
  let bookingModulePromise;

  // Charge le module uniquement lorsque la page d'accueil est en mode desktop.
  const loadBookingModule = () => {
    if (!bookingModulePromise) {
      bookingModulePromise = import("./booking.js?v=1").catch((error) => {
        bookingModulePromise = undefined;
        throw error;
      });
    }
    return bookingModulePromise;
  };

  // Injecte le formulaire desktop et retire ses ressources sur mobile.
  const updateDesktopBooking = async () => {
    if (!bookingSection || !bookingSlot) return;
    const stylesheet = document.getElementById("booking-stylesheet");
    if (!desktopBooking.matches) {
      bookingSlot.replaceChildren();
      stylesheet?.remove();
      return;
    }
    if (!stylesheet) {
      const link = document.createElement("link");
      link.id = "booking-stylesheet";
      link.rel = "stylesheet";
      link.href = "css/booking.css?v=1";
      document.head.append(link);
    }
    try {
      const bookingModule = await loadBookingModule();
      if (!desktopBooking.matches) return;
      if (!bookingSlot.hasChildNodes()) {
        bookingModule.renderBookingForm(bookingSlot);
      }
    } catch (error) {
      console.error("Impossible de charger le formulaire de réservation.", error);
    }
  };

  desktopBooking.addEventListener("change", () => {
    void updateDesktopBooking();
  });
  void updateDesktopBooking();

  // Réserve une demande en mobile ou fait défiler vers le formulaire desktop.
  async function goBook(service = "", requestedProfile = profile) {
    const bookingProfile = requestedProfile === "homme" ? "homme" : "femme";
    if (matchMedia("(max-width: 767px)").matches) {
      const params = new URLSearchParams({
        profil: bookingProfile,
        from,
      });
      if (service) params.set("service", service);
      window.location.href = `reservation.html?${params.toString()}`;
      return;
    }

    if (!bookingSection) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    bookingSection.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    const bookingModule = await loadBookingModule();
    if (bookingSlot && !bookingSlot.hasChildNodes()) {
      bookingModule.renderBookingForm(bookingSlot);
    }
    bookingModule.selectBookingService(
      bookingSlot?.querySelector("form"),
      service,
      bookingProfile,
    );
  }

  document.addEventListener("click", async (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("[data-booking-link]");
    if (
      !link ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    try {
      await goBook(link.dataset.book || "");
    } catch (error) {
      console.error("Impossible d'ouvrir la réservation.", error);
      window.location.assign(link.href);
    }
  });

  document.querySelectorAll("button").forEach((button) => {
    const label = button.getAttribute("aria-label") || "";
    if (/Lire la vidéo/.test(label)) {
      button.addEventListener("click", () => {
        alert("Vidéo bientôt disponible.");
      });
    }
  });
  // Menu mobile
  const menu = document.getElementById("m-menu");
  const open = document.querySelector('[aria-label="Ouvrir le menu"]');
  const close = () => {
    menu.classList.remove("open");
    open?.setAttribute("aria-expanded", "false");
  };
  open?.addEventListener("click", () => {
    menu.classList.add("open");
    open.setAttribute("aria-expanded", "true");
  });
  document.getElementById("m-close").addEventListener("click", close);
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
  // Animations d'apparition au défilement
  const els = document.querySelectorAll(
    "section:not(#booking) h2, section li, section article, .booking-panel",
  );
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      }),
    { threshold: 0.12 },
  );
  els.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 90 + "ms";
    io.observe(el);
  });
  initSwipeCarousel("#pricing .swipe-carousel--pricing", "#pricing .swipe-progress");
  initSwipeCarousel("#artists .swipe-carousel--artists", "#artists .swipe-progress");
  initSwipeCarousel("#reviews .swipe-carousel--reviews", "#reviews .swipe-progress");
  // Cartes Tarifs : apparition décalée de 120 ms entre chaque carte
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("#pricing .pricing-card").forEach((card, i) => {
    card.style.transitionDelay = reduce ? "0ms" : i * 120 + "ms";
    card.addEventListener(
      "transitionend",
      () => {
        card.style.transitionDelay = "0ms";
      },
      { once: true },
    );
  });
  // Parallaxe légère du hero
  const hero = document.querySelector("#home img.hero-centered");
  if (hero && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    addEventListener(
      "scroll",
      () => {
        hero.style.translate = `0 ${Math.min(scrollY * 0.16, 95)}px`;
      },
      { passive: true },
    );
});
