// Compresser les photos en WebP, 1000 px de large maximum et moins de 150 Ko chacune.
const catalogueFemme = [
  {
    id: "f01",
    name: "Tresses collées",
    category: "Tresses & vanilles",
    duration: "2 h",
    price: "dès 15 000 FCFA",
    image: "images/catalogue/femme/f01.jpg",
    description: "Tresses collées nettes et durables.",
  },
  {
    id: "f02",
    name: "Vanilles longues",
    category: "Tresses & vanilles",
    duration: "3 h",
    price: "dès 25 000 FCFA",
    image: "images/catalogue/femme/f02.jpg",
    description: "Vanilles souples pour un style protecteur élégant.",
  },
  {
    id: "f03",
    name: "Carré structuré",
    category: "Coupes",
    duration: "1 h",
    price: "dès 12 000 FCFA",
    image: "images/catalogue/femme/f03.jpg",
    description: "Un carré précis, adapté à la forme du visage.",
  },
  {
    id: "f04",
    name: "Boucles naturelles",
    category: "Boucles & naturel",
    duration: "1 h 30",
    price: "dès 18 000 FCFA",
    image: "images/catalogue/femme/f04.jpg",
    description: "Mise en forme douce qui révèle le mouvement naturel.",
  },
  {
    id: "f05",
    name: "Balayage miel",
    category: "Couleurs",
    duration: "3 h",
    price: "dès 45 000 FCFA",
    image: "images/catalogue/femme/f05.jpg",
    description: "Des reflets miel lumineux fondus dans la chevelure.",
  },
  {
    id: "f06",
    name: "Brushing souple",
    category: "Brushing",
    duration: "1 h",
    price: "dès 10 000 FCFA",
    image: "images/catalogue/femme/f06.jpg",
    description: "Un brushing souple et brillant, avec un mouvement naturel.",
  },
  {
    id: "f07",
    name: "Chignon de cérémonie",
    category: "Mariage",
    duration: "2 h",
    price: "dès 35 000 FCFA",
    image: "images/catalogue/femme/f07.jpg",
    description: "Un chignon soigné, pensé pour les grandes occasions.",
  },
  {
    id: "f08",
    name: "Twists protecteurs",
    category: "Tresses & vanilles",
    duration: "2 h 30",
    price: "dès 22 000 FCFA",
    image: "images/catalogue/femme/f08.jpg",
    description: "Des twists légers pour protéger et mettre en valeur les cheveux.",
  },
  {
    id: "f09",
    name: "Dégradé bouclé",
    category: "Boucles & naturel",
    duration: "1 h 30",
    price: "dès 20 000 FCFA",
    image: "images/catalogue/femme/f09.jpg",
    description: "Une coupe en dégradé qui donne du relief aux boucles.",
  },
  {
    id: "f10",
    name: "Cuivré lumineux",
    category: "Couleurs",
    duration: "2 h 30",
    price: "dès 40 000 FCFA",
    image: "images/catalogue/femme/f10.jpg",
    description: "Une nuance cuivrée éclatante avec une finition brillante.",
  },
  {
    id: "f11",
    name: "Ondulations glamour",
    category: "Brushing",
    duration: "1 h 30",
    price: "dès 16 000 FCFA",
    image: "images/catalogue/femme/f11.jpg",
    description: "Des ondulations souples et élégantes pour une tenue longue.",
  },
  {
    id: "f12",
    name: "Coiffure de mariée",
    category: "Mariage",
    duration: "2 h 30",
    price: "dès 50 000 FCFA",
    image: "images/catalogue/femme/f12.jpg",
    description: "Une coiffure personnalisée pour accompagner votre journée.",
  },
  {
    id: "f13",
    name: "Carré dégradé",
    category: "Coupes",
    duration: "1 h",
    price: "dès 14 000 FCFA",
    image: "images/catalogue/femme/f13.jpg",
    description: "Un carré dégradé qui apporte légèreté et mouvement.",
  },
  {
    id: "f14",
    name: "Pixie texturée",
    category: "Coupes",
    duration: "1 h",
    price: "dès 13 000 FCFA",
    image: "images/catalogue/femme/f14.jpg",
    description: "Une coupe pixie courte avec une texture naturelle.",
  },
  {
    id: "f15",
    name: "Nattes africaines",
    category: "Tresses & vanilles",
    duration: "2 h 30",
    price: "dès 20 000 FCFA",
    image: "images/catalogue/femme/f15.jpg",
    description: "Des nattes régulières pour une coiffure protectrice.",
  },
  {
    id: "f16",
    name: "Box braids",
    category: "Tresses & vanilles",
    duration: "4 h",
    price: "dès 35 000 FCFA",
    image: "images/catalogue/femme/f16.jpg",
    description: "Des box braids légères, réalisées selon la longueur souhaitée.",
  },
  {
    id: "f17",
    name: "Boucles wash and go",
    category: "Boucles & naturel",
    duration: "1 h 15",
    price: "dès 15 000 FCFA",
    image: "images/catalogue/femme/f17.jpg",
    description: "Une routine coiffante qui définit les boucles sans les alourdir.",
  },
  {
    id: "f18",
    name: "Afro arrondi",
    category: "Boucles & naturel",
    duration: "1 h",
    price: "dès 14 000 FCFA",
    image: "images/catalogue/femme/f18.jpg",
    description: "Une forme arrondie qui souligne le volume naturel des cheveux.",
  },
  {
    id: "f19",
    name: "Brun chocolat",
    category: "Couleurs",
    duration: "2 h",
    price: "dès 30 000 FCFA",
    image: "images/catalogue/femme/f19.jpg",
    description: "Une teinte chocolat profonde aux reflets lumineux.",
  },
  {
    id: "f20",
    name: "Balayage caramel",
    category: "Couleurs",
    duration: "3 h",
    price: "dès 45 000 FCFA",
    image: "images/catalogue/femme/f20.jpg",
    description: "Des nuances caramel fondues pour illuminer les longueurs.",
  },
  {
    id: "f21",
    name: "Brushing lisse",
    category: "Brushing",
    duration: "1 h",
    price: "dès 12 000 FCFA",
    image: "images/catalogue/femme/f21.jpg",
    description: "Un brushing lisse avec une finition douce et brillante.",
  },
  {
    id: "f22",
    name: "Brushing volume",
    category: "Brushing",
    duration: "1 h 15",
    price: "dès 14 000 FCFA",
    image: "images/catalogue/femme/f22.jpg",
    description: "Un brushing volumineux qui conserve un mouvement souple.",
  },
  {
    id: "f23",
    name: "Attache de cérémonie",
    category: "Mariage",
    duration: "1 h 45",
    price: "dès 30 000 FCFA",
    image: "images/catalogue/femme/f23.jpg",
    description: "Une attache élégante pour une cérémonie ou une réception.",
  },
  {
    id: "f24",
    name: "Ondulations de mariée",
    category: "Mariage",
    duration: "2 h",
    price: "dès 40 000 FCFA",
    image: "images/catalogue/femme/f24.jpg",
    description: "Des ondulations romantiques avec une tenue adaptée au grand jour.",
  },
  {
    id: "f25",
    name: "Coupe longue effilée",
    category: "Coupes",
    duration: "1 h 15",
    price: "dès 16 000 FCFA",
    image: "images/catalogue/femme/f25.jpg",
    description: "Des longueurs effilées pour alléger la chevelure sans perdre sa forme.",
  },
  {
    id: "f26",
    name: "Frange rideau",
    category: "Coupes",
    duration: "45 min",
    price: "dès 9 000 FCFA",
    image: "images/catalogue/femme/f26.jpg",
    description: "Une frange rideau personnalisée et facile à coiffer.",
  },
  {
    id: "f27",
    name: "Tresses avec motifs",
    category: "Tresses & vanilles",
    duration: "2 h 30",
    price: "dès 22 000 FCFA",
    image: "images/catalogue/femme/f27.jpg",
    description: "Des tresses graphiques réalisées selon le motif choisi.",
  },
  {
    id: "f28",
    name: "Vanilles courtes",
    category: "Tresses & vanilles",
    duration: "2 h",
    price: "dès 18 000 FCFA",
    image: "images/catalogue/femme/f28.jpg",
    description: "Des vanilles courtes et légères pour un style protecteur.",
  },
  {
    id: "f29",
    name: "Boucles définies",
    category: "Boucles & naturel",
    duration: "1 h 30",
    price: "dès 18 000 FCFA",
    image: "images/catalogue/femme/f29.jpg",
    description: "Une définition soignée qui respecte la forme des boucles.",
  },
  {
    id: "f30",
    name: "Volume naturel",
    category: "Boucles & naturel",
    duration: "1 h 15",
    price: "dès 16 000 FCFA",
    image: "images/catalogue/femme/f30.jpg",
    description: "Un coiffage qui valorise le volume et la texture naturelle.",
  },
  {
    id: "f31",
    name: "Reflets acajou",
    category: "Couleurs",
    duration: "2 h 30",
    price: "dès 38 000 FCFA",
    image: "images/catalogue/femme/f31.jpg",
    description: "Des reflets acajou subtils pour réchauffer la couleur.",
  },
  {
    id: "f32",
    name: "Gloss lumineux",
    category: "Couleurs",
    duration: "1 h 30",
    price: "dès 25 000 FCFA",
    image: "images/catalogue/femme/f32.jpg",
    description: "Un gloss qui ravive les nuances et apporte de la brillance.",
  },
  {
    id: "f33",
    name: "Ondulations souples",
    category: "Brushing",
    duration: "1 h 15",
    price: "dès 14 000 FCFA",
    image: "images/catalogue/femme/f33.jpg",
    description: "Des ondulations souples pour un résultat naturel et élégant.",
  },
  {
    id: "f34",
    name: "Waves glamour",
    category: "Brushing",
    duration: "1 h 30",
    price: "dès 18 000 FCFA",
    image: "images/catalogue/femme/f34.jpg",
    description: "Des waves dessinées avec une finition brillante.",
  },
  {
    id: "f35",
    name: "Chignon tressé",
    category: "Mariage",
    duration: "2 h",
    price: "dès 35 000 FCFA",
    image: "images/catalogue/femme/f35.jpg",
    description: "Un chignon tressé élégant pour une cérémonie.",
  },
  {
    id: "f36",
    name: "Chignon bas romantique",
    category: "Mariage",
    duration: "2 h",
    price: "dès 38 000 FCFA",
    image: "images/catalogue/femme/f36.jpg",
    description: "Un chignon bas délicat avec une tenue adaptée à l'événement.",
  },
];

const catalogueHomme = [
  {
    id: "h01",
    name: "Dégradé bas",
    category: "Dégradés",
    duration: "45 min",
    price: "dès 10 000 FCFA",
    image: "images/catalogue/homme/h01.jpg",
    description: "Un dégradé bas aux contours nets et à la finition précise.",
  },
  {
    id: "h02",
    name: "Dégradé américain",
    category: "Dégradés",
    duration: "1 h",
    price: "dès 12 000 FCFA",
    image: "images/catalogue/homme/h02.jpg",
    description: "Un dégradé progressif adapté à votre visage et votre style.",
  },
  {
    id: "h03",
    name: "Taille de barbe",
    category: "Barbe",
    duration: "30 min",
    price: "dès 7 500 FCFA",
    image: "images/catalogue/homme/h03.jpg",
    description: "Contours définis, taille précise et soin apaisant.",
  },
  {
    id: "h04",
    name: "Twists courts",
    category: "Twists & locks",
    duration: "1 h 30",
    price: "dès 18 000 FCFA",
    image: "images/catalogue/homme/h04.jpg",
    description: "Des twists courts travaillés pour un rendu naturel.",
  },
  {
    id: "h05",
    name: "Coupe texturée",
    category: "Coupes courtes",
    duration: "45 min",
    price: "dès 10 000 FCFA",
    image: "images/catalogue/homme/h05.jpg",
    description: "Une coupe courte texturée facile à entretenir.",
  },
  {
    id: "h06",
    name: "Camouflage cheveux blancs",
    category: "Couleurs",
    duration: "45 min",
    price: "dès 15 000 FCFA",
    image: "images/catalogue/homme/h06.jpg",
    description: "Une couleur discrète pour un résultat naturel.",
  },
  {
    id: "h07",
    name: "Locks mi-longs",
    category: "Twists & locks",
    duration: "2 h",
    price: "dès 25 000 FCFA",
    image: "images/catalogue/homme/h07.jpg",
    description: "Entretien et mise en forme de locks mi-longues.",
  },
  {
    id: "h08",
    name: "Dégradé avec motifs",
    category: "Dégradés",
    duration: "1 h 15",
    price: "dès 15 000 FCFA",
    image: "images/catalogue/homme/h08.jpg",
    description: "Un dégradé personnalisé avec des motifs précis.",
  },
  {
    id: "h09",
    name: "Barbe et serviette chaude",
    category: "Barbe",
    duration: "45 min",
    price: "dès 12 000 FCFA",
    image: "images/catalogue/homme/h09.jpg",
    description: "Un rituel de barbe avec serviette chaude et soin nourrissant.",
  },
  {
    id: "h10",
    name: "Coupe courte classique",
    category: "Coupes courtes",
    duration: "40 min",
    price: "dès 9 000 FCFA",
    image: "images/catalogue/homme/h10.jpg",
    description: "Une coupe courte classique aux lignes soignées.",
  },
  {
    id: "h11",
    name: "Coupe de fête",
    category: "Coiffures de fête",
    duration: "1 h",
    price: "dès 14 000 FCFA",
    image: "images/catalogue/homme/h11.jpg",
    description: "Une finition travaillée pour une occasion spéciale.",
  },
  {
    id: "h12",
    name: "Locks attachées",
    category: "Coiffures de fête",
    duration: "1 h 30",
    price: "dès 20 000 FCFA",
    image: "images/catalogue/homme/h12.jpg",
    description: "Une coiffure élégante qui met en valeur vos locks.",
  },
  {
    id: "h13",
    name: "Dégradé haut",
    category: "Dégradés",
    duration: "50 min",
    price: "dès 11 000 FCFA",
    image: "images/catalogue/homme/h13.jpg",
    description: "Un dégradé haut aux transitions nettes et régulières.",
  },
  {
    id: "h14",
    name: "Dégradé burst",
    category: "Dégradés",
    duration: "1 h",
    price: "dès 13 000 FCFA",
    image: "images/catalogue/homme/h14.jpg",
    description: "Un dégradé burst qui conserve du volume sur le dessus.",
  },
  {
    id: "h15",
    name: "Barbe sculptée",
    category: "Barbe",
    duration: "40 min",
    price: "dès 9 000 FCFA",
    image: "images/catalogue/homme/h15.jpg",
    description: "Une barbe sculptée avec des contours adaptés à votre visage.",
  },
  {
    id: "h16",
    name: "Rasage traditionnel",
    category: "Barbe",
    duration: "45 min",
    price: "dès 10 000 FCFA",
    image: "images/catalogue/homme/h16.jpg",
    description: "Un rasage précis accompagné d'un soin apaisant.",
  },
  {
    id: "h17",
    name: "Twists mi-longs",
    category: "Twists & locks",
    duration: "2 h",
    price: "dès 24 000 FCFA",
    image: "images/catalogue/homme/h17.jpg",
    description: "Des twists mi-longs formés pour un style souple et régulier.",
  },
  {
    id: "h18",
    name: "Entretien de locks",
    category: "Twists & locks",
    duration: "1 h 30",
    price: "dès 20 000 FCFA",
    image: "images/catalogue/homme/h18.jpg",
    description: "Un entretien des racines et une mise en forme de vos locks.",
  },
  {
    id: "h19",
    name: "Buzz cut",
    category: "Coupes courtes",
    duration: "30 min",
    price: "dès 7 500 FCFA",
    image: "images/catalogue/homme/h19.jpg",
    description: "Une coupe très courte et uniforme avec des contours soignés.",
  },
  {
    id: "h20",
    name: "Coupe courte texturée",
    category: "Coupes courtes",
    duration: "45 min",
    price: "dès 10 000 FCFA",
    image: "images/catalogue/homme/h20.jpg",
    description: "Une coupe courte avec du mouvement et une finition naturelle.",
  },
  {
    id: "h21",
    name: "Reflets discrets",
    category: "Couleurs",
    duration: "1 h 30",
    price: "dès 22 000 FCFA",
    image: "images/catalogue/homme/h21.jpg",
    description: "Des reflets subtils qui ajoutent de la profondeur à la coupe.",
  },
  {
    id: "h22",
    name: "Tons froids",
    category: "Couleurs",
    duration: "2 h",
    price: "dès 28 000 FCFA",
    image: "images/catalogue/homme/h22.jpg",
    description: "Une nuance froide appliquée avec une finition naturelle.",
  },
  {
    id: "h23",
    name: "Contours et barbe",
    category: "Coiffures de fête",
    duration: "1 h",
    price: "dès 14 000 FCFA",
    image: "images/catalogue/homme/h23.jpg",
    description: "Une coupe nette et une barbe soignée pour une occasion.",
  },
  {
    id: "h24",
    name: "Coiffage locks",
    category: "Coiffures de fête",
    duration: "1 h 15",
    price: "dès 18 000 FCFA",
    image: "images/catalogue/homme/h24.jpg",
    description: "Une mise en forme soignée de vos locks pour une fête.",
  },
  {
    id: "h25",
    name: "Dégradé à blanc",
    category: "Dégradés",
    duration: "1 h",
    price: "dès 12 000 FCFA",
    image: "images/catalogue/homme/h25.jpg",
    description: "Un dégradé à blanc progressif avec une ligne précise.",
  },
  {
    id: "h26",
    name: "Dégradé en arc",
    category: "Dégradés",
    duration: "1 h",
    price: "dès 13 000 FCFA",
    image: "images/catalogue/homme/h26.jpg",
    description: "Un dégradé arrondi qui souligne les contours naturels.",
  },
  {
    id: "h27",
    name: "Barbe courte",
    category: "Barbe",
    duration: "30 min",
    price: "dès 7 500 FCFA",
    image: "images/catalogue/homme/h27.jpg",
    description: "Une barbe courte entretenue avec des contours définis.",
  },
  {
    id: "h28",
    name: "Moustache et barbe",
    category: "Barbe",
    duration: "40 min",
    price: "dès 9 000 FCFA",
    image: "images/catalogue/homme/h28.jpg",
    description: "Une taille équilibrée de la moustache et de la barbe.",
  },
  {
    id: "h29",
    name: "Twists courts texturés",
    category: "Twists & locks",
    duration: "1 h 30",
    price: "dès 18 000 FCFA",
    image: "images/catalogue/homme/h29.jpg",
    description: "Des twists courts aux séparations nettes et régulières.",
  },
  {
    id: "h30",
    name: "Locks relevées",
    category: "Twists & locks",
    duration: "1 h 30",
    price: "dès 20 000 FCFA",
    image: "images/catalogue/homme/h30.jpg",
    description: "Une mise en forme relevée qui garde les locks en place.",
  },
  {
    id: "h31",
    name: "Coupe César",
    category: "Coupes courtes",
    duration: "40 min",
    price: "dès 9 000 FCFA",
    image: "images/catalogue/homme/h31.jpg",
    description: "Une coupe César courte avec une ligne frontale soignée.",
  },
  {
    id: "h32",
    name: "Coupe courte bouclée",
    category: "Coupes courtes",
    duration: "45 min",
    price: "dès 10 000 FCFA",
    image: "images/catalogue/homme/h32.jpg",
    description: "Une coupe courte qui laisse les boucles garder leur mouvement.",
  },
  {
    id: "h33",
    name: "Couleur naturelle",
    category: "Couleurs",
    duration: "1 h 30",
    price: "dès 20 000 FCFA",
    image: "images/catalogue/homme/h33.jpg",
    description: "Une couleur discrète pour raviver la chevelure.",
  },
  {
    id: "h34",
    name: "Blond cendré",
    category: "Couleurs",
    duration: "2 h 30",
    price: "dès 35 000 FCFA",
    image: "images/catalogue/homme/h34.jpg",
    description: "Une nuance blond cendré avec un rendu équilibré.",
  },
  {
    id: "h35",
    name: "Coiffage élégant",
    category: "Coiffures de fête",
    duration: "1 h",
    price: "dès 15 000 FCFA",
    image: "images/catalogue/homme/h35.jpg",
    description: "Un coiffage soigné pour une soirée ou une célébration.",
  },
  {
    id: "h36",
    name: "Twists de cérémonie",
    category: "Coiffures de fête",
    duration: "1 h 30",
    price: "dès 21 000 FCFA",
    image: "images/catalogue/homme/h36.jpg",
    description: "Des twists mis en forme pour une tenue de cérémonie.",
  },
];

const catalogueFilters = {
  femme: [
    "Tous",
    "Coupes",
    "Tresses & vanilles",
    "Boucles & naturel",
    "Couleurs",
    "Brushing",
    "Mariage",
  ],
  homme: [
    "Tous",
    "Dégradés",
    "Barbe",
    "Twists & locks",
    "Coupes courtes",
    "Couleurs",
    "Coiffures de fête",
  ],
};

let catalogueRoot;
let catalogueViewer;
let catalogueItems = [];
let activeFilter = "Tous";
let visibleCount = 12;
let opener;
let scrollPosition = 0;
let viewerIndex = 0;
let focusReturn;
let filterTimer;

// Échappe le texte avant de l'insérer dans le HTML généré.
function escapeCatalogueText(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

// Crée le panneau complet afin de garder les deux pages HTML légères.
function createCatalogue(gender) {
  catalogueItems = gender === "homme" ? catalogueHomme : catalogueFemme;
  activeFilter = "Tous";
  visibleCount = 12;
  const title = gender === "homme" ? "Catalogue des coupes" : "Catalogue des coiffures";
  const filters = catalogueFilters[gender];
  const root = document.createElement("section");
  root.className = "catalogue-panel";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-labelledby", "catalogue-title");
  root.setAttribute("tabindex", "-1");
  root.innerHTML = `
    <header class="catalogue-panel__header">
      <h2 class="font-display-tight catalogue-panel__title" id="catalogue-title">
        ${title}
      </h2>
      <button class="catalogue-close" type="button" aria-label="Fermer">×</button>
    </header>
    <div class="catalogue-panel__content">
      <div class="catalogue-filters" role="group" aria-label="Filtrer les coiffures">
        ${filters.map((filter) => `
          <button class="pill catalogue-filter" type="button"
            data-filter="${escapeCatalogueText(filter)}"
            aria-pressed="${filter === "Tous"}">
            ${escapeCatalogueText(filter)}
          </button>
        `).join("")}
      </div>
      <p class="catalogue-count" aria-live="polite"></p>
      <div class="catalogue-gallery"></div>
      <div class="catalogue-more-wrap">
        <button class="pill catalogue-more" type="button">Voir plus</button>
      </div>
    </div>
  `;
  document.body.append(root);
  catalogueRoot = root;
  root.querySelector(".catalogue-close").addEventListener("click", closeCatalogue);
  root.querySelector(".catalogue-filters").addEventListener("click", onFilterClick);
  root.querySelector(".catalogue-gallery").addEventListener("click", onGalleryClick);
  root.querySelector(".catalogue-more").addEventListener("click", showMore);
  renderCatalogue();
  window.requestAnimationFrame(() => root.classList.add("is-open"));
  return root;
}

// Renvoie les éléments visibles pour la catégorie active.
function filteredCatalogueItems() {
  if (activeFilter === "Tous") {
    return catalogueItems;
  }
  return catalogueItems.filter((item) => item.category === activeFilter);
}

// Affiche les cartes et met à jour le compteur de résultats.
function renderCatalogue() {
  const gallery = catalogueRoot.querySelector(".catalogue-gallery");
  const count = catalogueRoot.querySelector(".catalogue-count");
  const more = catalogueRoot.querySelector(".catalogue-more-wrap");
  const items = filteredCatalogueItems();
  const shownItems = items.slice(0, visibleCount);
  gallery.innerHTML = shownItems.map((item) => {
    const name = escapeCatalogueText(item.name);
    const duration = escapeCatalogueText(item.duration);
    const image = escapeCatalogueText(item.image);
    const alt = escapeCatalogueText(`${item.name}, coiffure réalisée au salon Silké Hair Spa`);
    return `
      <article class="catalogue-card" data-item-id="${item.id}">
        <button class="catalogue-card__photo" type="button" data-view="${item.id}"
          aria-label="Voir ${name}" data-fallback="${name}">
          <img class="catalogue-card__image" src="${image}" alt="${alt}"
            loading="lazy" width="800" height="1000" decoding="async">
          <span class="catalogue-card__band">
            <span class="catalogue-card__name">${name}</span>
            <span class="catalogue-card__duration">${duration}</span>
          </span>
        </button>
        <div class="catalogue-card__details">
          <button class="pill catalogue-card__action" type="button"
            data-view="${item.id}">Voir</button>
          <button class="pill catalogue-card__action" type="button"
            data-reserve="${item.id}">Réserver ce style</button>
        </div>
      </article>
    `;
  }).join("");
  gallery.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.closest(".catalogue-card__photo").classList.add("is-missing");
      image.remove();
    }, { once: true });
  });
  count.textContent = `${shownItems.length} sur ${items.length}`;
  more.hidden = shownItems.length >= items.length;
  more.setAttribute("aria-hidden", String(shownItems.length >= items.length));
  gallery.classList.remove("is-fading");
}

// Applique le filtre après un fondu, en conservant la hauteur du panneau.
function onFilterClick(event) {
  const button = event.target.closest("[data-filter]");
  if (!button) {
    return;
  }
  const gallery = catalogueRoot.querySelector(".catalogue-gallery");
  const oldHeight = gallery.getBoundingClientRect().height;
  gallery.style.minHeight = `${oldHeight}px`;
  gallery.classList.add("is-fading");
  catalogueRoot.querySelectorAll("[data-filter]").forEach((filterButton) => {
    filterButton.setAttribute("aria-pressed", String(filterButton === button));
  });
  activeFilter = button.dataset.filter;
  visibleCount = 12;
  window.clearTimeout(filterTimer);
  filterTimer = window.setTimeout(() => {
    renderCatalogue();
    window.requestAnimationFrame(() => {
      gallery.style.minHeight = "";
    });
  }, 250);
}

// Ajoute les douze prochaines coiffures de la catégorie courante.
function showMore() {
  visibleCount += 12;
  renderCatalogue();
}

// Ouvre la fiche détaillée de la coiffure sélectionnée.
function onGalleryClick(event) {
  const reserveButton = event.target.closest("[data-reserve]");
  if (reserveButton) {
    const item = catalogueItems.find((entry) => entry.id === reserveButton.dataset.reserve);
    reserveStyle(item);
    return;
  }
  const viewButton = event.target.closest("[data-view]");
  if (!viewButton) {
    return;
  }
  viewerIndex = catalogueItems.findIndex((entry) => entry.id === viewButton.dataset.view);
  focusReturn = viewButton;
  openViewer();
}

// Met à jour la visionneuse sans reconstruire le panneau du catalogue.
function renderViewer() {
  const item = catalogueItems[viewerIndex];
  const name = escapeCatalogueText(item.name);
  const description = escapeCatalogueText(item.description);
  const duration = escapeCatalogueText(item.duration);
  const price = escapeCatalogueText(item.price);
  const alt = escapeCatalogueText(`${item.name}, coiffure réalisée au salon Silké Hair Spa`);
  catalogueViewer.innerHTML = `
    <section class="catalogue-viewer__panel" role="dialog" aria-modal="true"
      aria-labelledby="catalogue-viewer-title" tabindex="-1">
      <div class="catalogue-viewer__image-wrap">
        <img class="catalogue-viewer__image" src="${escapeCatalogueText(item.image)}"
          alt="${alt}" loading="lazy" width="800" height="1000" decoding="async">
      </div>
      <div class="catalogue-viewer__info">
        <h3 class="font-display-tight catalogue-viewer__title"
          id="catalogue-viewer-title">${name}</h3>
        <p class="catalogue-viewer__description">${description}</p>
        <p class="catalogue-viewer__meta">
          <span>${duration}</span>
          <span>${price}</span>
        </p>
        <button class="pill catalogue-viewer__reserve" type="button"
          data-reserve-viewer="${item.id}">Réserver ce style</button>
      </div>
      <button class="catalogue-viewer__close" type="button"
        aria-label="Fermer">×</button>
      <button class="catalogue-viewer__previous" type="button"
        aria-label="Coiffure précédente">‹</button>
      <button class="catalogue-viewer__next" type="button"
        aria-label="Coiffure suivante">›</button>
    </section>
  `;
  const image = catalogueViewer.querySelector("img");
  image.addEventListener("error", () => {
    image.remove();
    catalogueViewer.querySelector(".catalogue-viewer__image-wrap")
      .classList.add("is-missing");
    catalogueViewer.querySelector(".catalogue-viewer__image-wrap")
      .setAttribute("data-fallback", item.name);
  }, { once: true });
  catalogueViewer.querySelector(".catalogue-viewer__close")
    .addEventListener("click", closeViewer);
  catalogueViewer.querySelector(".catalogue-viewer__previous")
    .addEventListener("click", () => stepViewer(-1));
  catalogueViewer.querySelector(".catalogue-viewer__next")
    .addEventListener("click", () => stepViewer(1));
  catalogueViewer.querySelector("[data-reserve-viewer]")
    .addEventListener("click", () => reserveStyle(item));
  catalogueViewer.querySelector(".catalogue-viewer__close").focus();
}

// Active la visionneuse et conserve le focus pour son retour.
function openViewer() {
  catalogueViewer = document.createElement("div");
  catalogueViewer.className = "catalogue-viewer";
  catalogueViewer.setAttribute("role", "presentation");
  catalogueRoot.append(catalogueViewer);
  renderViewer();
}

// Ferme la visionneuse et rend le focus à la carte sélectionnée.
function closeViewer() {
  catalogueViewer?.remove();
  catalogueViewer = null;
  focusReturn?.focus();
}

// Parcourt les coiffures visibles au clavier ou avec les flèches.
function stepViewer(direction) {
  const items = filteredCatalogueItems();
  const currentIndex = items.findIndex((item) => item.id === catalogueItems[viewerIndex].id);
  const nextIndex = (currentIndex + direction + items.length) % items.length;
  viewerIndex = catalogueItems.findIndex((item) => item.id === items[nextIndex].id);
  renderViewer();
}

// Ferme le catalogue, préremplit la réservation et descend jusqu'au formulaire.
function reserveStyle(item) {
  const services = {
    Coupes: "Coupes sur mesure",
    "Tresses & vanilles": "Coiffage et brushing",
    "Boucles & naturel": "Soins capillaires luxe",
    Couleurs: "Coloration experte",
    Brushing: "Coiffage et brushing",
    Mariage: "Coiffure de mariée",
    Dégradés: "Coupes sur mesure",
    Barbe: "Soins capillaires luxe",
    "Twists & locks": "Coiffage et brushing",
    "Coupes courtes": "Coupes sur mesure",
    "Coiffures de fête": "Coiffage et brushing",
  };
  const booking = document.getElementById("booking");
  const form = booking?.querySelector("form");
  closeCatalogue(false);
  if (form) {
    const service = form.elements.namedItem("service");
    const message = form.elements.namedItem("message");
    if (service) {
      service.value = services[item.category] || "Coupes sur mesure";
    }
    if (message) {
      message.value = `Style souhaité : ${item.name}`;
      message.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
  booking?.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
}

// Ferme la fenêtre et restaure le défilement ainsi que le focus d'origine.
function closeCatalogue(restoreFocus = true) {
  if (!catalogueRoot) {
    return;
  }
  catalogueViewer?.remove();
  catalogueViewer = null;
  catalogueRoot.remove();
  catalogueRoot = null;
  document.body.classList.remove("catalogue-open");
  document.body.style.top = "";
  document.body.style.position = "";
  document.body.style.width = "";
  window.scrollTo(0, scrollPosition);
  if (restoreFocus) {
    if (opener?.offsetParent === null) {
      document.querySelector(".site-header__burger")?.focus();
    } else {
      opener?.focus();
    }
  }
}

// Ouvre le catalogue correspondant au bouton ou au lien activé.
function openCatalogue(trigger) {
  if (catalogueRoot) {
    return;
  }
  opener = trigger;
  scrollPosition = window.scrollY;
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.position = "fixed";
  document.body.style.width = "100%";
  document.body.classList.add("catalogue-open");
  createCatalogue(trigger.dataset.catalogue);
  catalogueRoot.querySelector(".catalogue-close").focus();
}

// Gère l'ouverture depuis les boutons, liens de navigation et liens du pied de page.
document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-catalogue]");
  if (!trigger) {
    return;
  }
  event.preventDefault();
  openCatalogue(trigger);
});

// Gère la fermeture, les flèches et le piégeage du focus dans la fenêtre active.
document.addEventListener("keydown", (event) => {
  if (!catalogueRoot) {
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    if (catalogueViewer) {
      closeViewer();
    } else {
      closeCatalogue();
    }
    return;
  }
  if (catalogueViewer && event.key === "ArrowLeft") {
    event.preventDefault();
    stepViewer(-1);
    return;
  }
  if (catalogueViewer && event.key === "ArrowRight") {
    event.preventDefault();
    stepViewer(1);
    return;
  }
  if (event.key !== "Tab") {
    return;
  }
  const activeDialog = catalogueViewer
    ? catalogueViewer.querySelector('[role="dialog"]')
    : catalogueRoot;
  const focusable = [...activeDialog.querySelectorAll(
    'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
  )].filter((element) => element.offsetParent !== null);
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
