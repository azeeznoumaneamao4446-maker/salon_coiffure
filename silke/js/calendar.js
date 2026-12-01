const weekDayLabels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const desktopCalendar = window.matchMedia("(min-width: 1024px)");
let calendar;
let profile;
let selectedDate;
let weekOffset = 0;

// Retourne le lundi de la semaine contenant la date fournie.
function startOfWeek(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = monday.getDay() || 7;
  monday.setDate(monday.getDate() - day + 1);
  return monday;
}

// Formate une date en clé locale stable, indépendante des décalages horaires.
function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Formate un libellé complet et utilise l'ordinal français pour le premier du mois.
function formatFullDate(date) {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).formatToParts(date);
  return parts.map((part) => {
    return part.type === "day" && part.value === "1" ? "1er" : part.value;
  }).join("");
}

// Ouvre la réservation en transmettant la date et l'univers de la page.
function openBooking(date) {
  selectedDate = date;
  renderCalendar();
  const params = new URLSearchParams({
    profil: profile,
    from: profile === "homme" ? "homme.html" : "index.html",
    date: dateKey(date),
  });
  window.location.href = `reservation.html?${params.toString()}`;
}

// Crée un bouton de jour et annonce sa date au lecteur d'écran.
function createDayButton(date) {
  const button = document.createElement("button");
  const isSelected = dateKey(date) === dateKey(selectedDate);
  const isSunday = date.getDay() === 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isPast = dateKey(date) < dateKey(today);

  button.className = "silke-calendar__day";
  button.type = "button";
  button.dataset.date = dateKey(date);
  button.setAttribute("aria-label", formatFullDate(date));
  button.setAttribute("aria-pressed", String(isSelected));
  button.disabled = isSunday || isPast;
  button.addEventListener("click", () => openBooking(date));

  const number = document.createElement("span");
  number.className = "silke-calendar__day-number";
  number.textContent = new Intl.NumberFormat("fr-FR").format(date.getDate());
  button.append(number);

  if (!isSunday && !isPast) {
    const dot = document.createElement("span");
    dot.className = "silke-calendar__day-dot";
    dot.setAttribute("aria-hidden", "true");
    button.append(dot);
  }
  return button;
}

// Rend la semaine visible et marque le jour sélectionné.
function renderCalendar(focusDate = "") {
  const firstDay = startOfWeek(new Date());
  firstDay.setDate(firstDay.getDate() + weekOffset * 7);
  const month = new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(selectedDate);

  const header = document.createElement("div");
  header.className = "silke-calendar__header";
  const monthLabel = document.createElement("p");
  monthLabel.className = "silke-calendar__month";
  monthLabel.textContent = month;
  header.append(monthLabel);

  const controls = document.createElement("div");
  controls.className = "silke-calendar__week-controls";
  const previous = document.createElement("button");
  previous.className = "silke-calendar__week-button";
  previous.type = "button";
  previous.setAttribute("aria-label", "Semaine précédente");
  previous.textContent = "‹";
  previous.disabled = weekOffset === 0;
  previous.addEventListener("click", () => changeWeek(-1));
  const next = document.createElement("button");
  next.className = "silke-calendar__week-button";
  next.type = "button";
  next.setAttribute("aria-label", "Semaine suivante");
  next.textContent = "›";
  next.disabled = weekOffset === 8;
  next.addEventListener("click", () => changeWeek(1));
  controls.append(previous, next);
  header.append(controls);

  const weekdays = document.createElement("div");
  weekdays.className = "silke-calendar__weekdays";
  weekdays.setAttribute("aria-hidden", "true");
  weekDayLabels.forEach((label) => {
    const weekday = document.createElement("span");
    weekday.textContent = label;
    weekdays.append(weekday);
  });

  const days = document.createElement("div");
  days.className = "silke-calendar__days";
  days.setAttribute("role", "group");
  days.setAttribute("aria-label", "Jours de la semaine");
  for (let index = 0; index < 7; index += 1) {
    const date = new Date(firstDay);
    date.setDate(firstDay.getDate() + index);
    days.append(createDayButton(date));
  }

  calendar.replaceChildren(header, weekdays, days);
  if (focusDate) {
    calendar.querySelector(`[data-date="${focusDate}"]`)?.focus();
  }
}

// Change la semaine dans la limite de huit semaines à partir de cette semaine.
function changeWeek(direction) {
  const nextOffset = weekOffset + direction;
  if (nextOffset < 0 || nextOffset > 8) {
    return;
  }

  weekOffset = nextOffset;
  const monday = startOfWeek(new Date());
  monday.setDate(monday.getDate() + weekOffset * 7);
  selectedDate = new Date(monday);
  renderCalendar();
}

// Déplace la sélection au clavier en sautant les dimanches et les dates passées.
function handleCalendarKeydown(event) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
    return;
  }
  const dayButton = event.target.closest(".silke-calendar__day");
  if (!dayButton) {
    return;
  }
  event.preventDefault();

  const direction = event.key === "ArrowRight" ? 1 : -1;
  const targetDate = new Date(`${dayButton.dataset.date}T12:00:00`);
  targetDate.setDate(targetDate.getDate() + direction);
  while (targetDate.getDay() === 0) {
    targetDate.setDate(targetDate.getDate() + direction);
  }
  if (dateKey(targetDate) < dateKey(new Date())) {
    return;
  }

  const currentMonday = startOfWeek(new Date());
  const targetMonday = startOfWeek(targetDate);
  const offset = Math.round((targetMonday - currentMonday) / 604800000);
  if (offset < 0 || offset > 8) {
    return;
  }
  weekOffset = offset;
  selectedDate = targetDate;
  renderCalendar(dateKey(targetDate));
}

// Construit le calendrier une fois le viewport desktop disponible.
function initializeCalendar() {
  calendar = document.querySelector("[data-calendar]");
  if (!calendar || calendar.dataset.initialized === "true") {
    return;
  }

  profile = document.body.dataset.profile === "homme" ? "homme" : "femme";
  selectedDate = new Date();
  selectedDate.setHours(0, 0, 0, 0);
  calendar.dataset.initialized = "true";
  calendar.addEventListener("keydown", handleCalendarKeydown);
  renderCalendar();
  window.requestAnimationFrame(() => {
    if (calendar.dataset.initialized === "true") {
      calendar.classList.add("in");
    }
  });
}

// Retire les éléments interactifs quand le viewport repasse sous 1024 pixels.
function destroyCalendar() {
  calendar = document.querySelector("[data-calendar]");
  if (!calendar || calendar.dataset.initialized !== "true") {
    return;
  }
  calendar.removeEventListener("keydown", handleCalendarKeydown);
  calendar.replaceChildren();
  calendar.classList.remove("in");
  delete calendar.dataset.initialized;
  selectedDate = undefined;
  weekOffset = 0;
}

// Initialise ou retire le calendrier selon la largeur courante de la fenêtre.
function updateCalendarForViewport() {
  if (desktopCalendar.matches) {
    initializeCalendar();
  } else {
    destroyCalendar();
  }
}

// Attend le DOM et observe le passage du breakpoint desktop.
function startCalendarWhenReady() {
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      updateCalendarForViewport,
      { once: true },
    );
  } else {
    updateCalendarForViewport();
  }
  desktopCalendar.addEventListener("change", updateCalendarForViewport);
}

startCalendarWhenReady();
