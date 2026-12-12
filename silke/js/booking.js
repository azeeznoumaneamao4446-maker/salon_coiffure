import {
  femaleServices,
  localDate,
  maleServices,
  reservationSchema,
  selectService,
  sendReservation,
  times,
  whatsappUrl,
} from "./reservation.js?v=2";

const draftPrefix = "silke_reservation_draft_";

// Creates an element and assigns all visible text without parsing HTML.
function makeElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// Returns validated profile and return-page values from the current URL.
function getBookingContext() {
  const params = new URLSearchParams(window.location.search);
  const requestedFrom = params.get("from");
  const from = requestedFrom === "homme.html" || requestedFrom === "index.html"
    ? requestedFrom
    : window.location.pathname.endsWith("homme.html")
      ? "homme.html"
      : "index.html";
  const requestedProfile = params.get("profil");
  const profile = requestedProfile === "homme" || requestedProfile === "femme"
    ? requestedProfile
    : from === "homme.html"
      ? "homme"
      : "femme";
  const requestedService = params.get("service") || "";
  const requestedDate = params.get("date") || "";
  const requestedTime = params.get("heure") || "";
  const serviceOptions = profile === "homme" ? maleServices : femaleServices;
  const parsedDate = new Date(`${requestedDate}T12:00:00`);
  return {
    from,
    profile,
    requestedService: serviceOptions.includes(requestedService)
      ? requestedService
      : "",
    requestedDate: /^\d{4}-\d{2}-\d{2}$/.test(requestedDate)
      && localDate(parsedDate) === requestedDate
      && requestedDate >= localDate()
      && parsedDate.getDay() !== 0
      ? requestedDate
      : "",
    requestedTime: times.includes(requestedTime) ? requestedTime : "",
  };
}

// Adds a visible, labelled control and its associated validation message.
function addField(fields, definition, serviceOptions) {
  const field = makeElement(
    "div",
    definition.name === "message"
      ? "booking-field booking-field-wide"
      : "booking-field",
  );
  const label = makeElement("label", "", definition.label);
  const error = makeElement("p", "booking-error");
  const id = `booking-${definition.name}`;
  let control;

  label.htmlFor = id;
  error.id = `${id}-error`;
  error.setAttribute("aria-live", "polite");

  if (definition.name === "message") {
    control = makeElement("textarea");
    control.maxLength = 500;
    control.placeholder = "Dites-nous en plus : type de cheveux, envie du moment…";
    control.setAttribute(
      "aria-describedby",
      "booking-message-counter booking-message-error",
    );
    const counter = makeElement("span", "booking-counter", "0 / 500");
    counter.id = "booking-message-counter";
    field.append(label, control, counter, error);
  } else if (definition.name === "service" || definition.name === "time") {
    control = makeElement("select");
    const options = definition.name === "service"
      ? serviceOptions
      : ["", ...times];
    options.forEach((value) => {
      const option = makeElement("option", "", value || "Choisir une heure");
      option.value = value;
      control.append(option);
    });
    control.required = true;
    control.setAttribute("aria-required", "true");
    control.setAttribute("aria-describedby", error.id);
    field.append(label, control, error);
  } else {
    control = makeElement("input");
    control.type = definition.type;
    if (definition.inputMode) control.inputMode = definition.inputMode;
    if (definition.placeholder) control.placeholder = definition.placeholder;
    if (definition.maxLength) control.maxLength = definition.maxLength;
    if (definition.autocomplete) {
      control.autocomplete = definition.autocomplete;
    }
    if (definition.required) {
      control.required = true;
      control.setAttribute("aria-required", "true");
    }
    control.setAttribute("aria-describedby", error.id);
    field.append(label, control, error);
  }

  control.id = id;
  control.name = definition.name;
  fields.append(field);
  return control;
}

// Adds a label-value pair to the safe text-only confirmation summary.
function addSummaryRow(summary, labelText, value) {
  const row = makeElement("div");
  const label = makeElement("dt", "", labelText);
  const detail = makeElement("dd", "", value);
  row.append(label, detail);
  summary.append(row);
}

// Escapes text according to the iCalendar text-value rules.
function escapeCalendarText(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

// Builds a calendar download for the validated appointment request.
function createCalendarLink(data) {
  const [year, month, day] = data.date.split("-");
  const [hour, minute] = data.time.match(/\d+/g) || ["9", "0"];
  const dateTime = `${year}${month}${day}T${hour.padStart(2, "0")}`
    + `${minute.padStart(2, "0")}00`;
  const description = escapeCalendarText(
    `${data.service}, ${data.name}, ${data.phone}`,
  );
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Silke Hair Spa//Reservation//FR",
    "BEGIN:VEVENT",
    `DTSTART:${dateTime}`,
    "DURATION:PT1H",
    `SUMMARY:${escapeCalendarText(`Silké Hair Spa - ${data.service}`)}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const link = makeElement(
    "a",
    "booking-submit booking-calendar",
    "Ajouter à mon calendrier",
  );
  link.href = URL.createObjectURL(
    new Blob([calendar], { type: "text/calendar;charset=utf-8" }),
  );
  link.download = "rendez-vous-silke.ics";
  link.addEventListener("click", () => {
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
  return link;
}

// Shows the validated request summary and its return, WhatsApp and calendar links.
function showConfirmation(container, data, context, warning) {
  const confirmation = container.querySelector(".booking-confirmation");
  const heading = confirmation.querySelector("h2");
  const summary = confirmation.querySelector(".booking-summary");
  const whatsapp = confirmation.querySelector(".booking-whatsapp");
  const calendar = createCalendarLink(data);
  const home = confirmation.querySelector(".booking-home");
  const warningText = confirmation.querySelector(".booking-draft-warning");
  const actions = confirmation.querySelector(".booking-actions");

  summary.replaceChildren();
  addSummaryRow(summary, "Nom", data.name);
  addSummaryRow(summary, "Téléphone", data.phone);
  addSummaryRow(summary, "Service", data.service);
  addSummaryRow(summary, "Date", data.date);
  addSummaryRow(summary, "Heure", data.time);
  if (data.email) addSummaryRow(summary, "Email", data.email);
  if (data.message) addSummaryRow(summary, "Message", data.message);

  whatsapp.href = whatsappUrl(data);
  home.href = `${context.from}#home`;
  warningText.textContent = warning;
  actions.replaceChildren(whatsapp, calendar, home);
  container.querySelector(".booking-form").hidden = true;
  confirmation.hidden = false;
  heading.focus();
}

// Restores safe field values from the current tab's draft.
function restoreDraft(form, profile, status) {
  const storageKey = `${draftPrefix}${profile}`;
  let serialized;

  try {
    serialized = sessionStorage.getItem(storageKey);
  } catch (error) {
    console.error("Impossible de lire le brouillon de réservation.", error);
    status.textContent = "Impossible de restaurer votre saisie sur cet appareil.";
    return;
  }
  if (!serialized) return;

  let draft;
  try {
    draft = JSON.parse(serialized);
  } catch (error) {
    console.error("Le brouillon de réservation est invalide.", error);
    status.textContent = "Le brouillon enregistré est invalide.";
    return;
  }
  if (!draft || typeof draft !== "object" || Array.isArray(draft)) return;

  ["name", "phone", "email", "service", "date", "time", "message"]
    .forEach((name) => {
      const field = form.elements.namedItem(name);
      if (typeof draft[name] !== "string" || !field) return;
      if (name === "service" || name === "time") {
        const valid = [...field.options].some((option) => {
          return option.value === draft[name];
        });
        if (!valid) return;
      }
      field.value = draft[name];
    });
  form.elements.namedItem("consent").checked = draft.consent === true;
  form.querySelector(".booking-counter").textContent
    = `${form.elements.namedItem("message").value.length} / 500`;
}

// Stores current form values in session storage without using markup injection.
function saveDraft(form, profile, status) {
  const values = {};
  ["name", "phone", "email", "service", "date", "time", "message"]
    .forEach((name) => {
      values[name] = form.elements.namedItem(name).value;
    });
  values.consent = form.elements.namedItem("consent").checked;

  try {
    sessionStorage.setItem(
      `${draftPrefix}${profile}`,
      JSON.stringify(values),
    );
    status.textContent = "";
  } catch (error) {
    console.error("Impossible d'enregistrer le brouillon de réservation.", error);
    status.textContent = "Impossible de conserver votre saisie sur cet appareil.";
  }
}

// Connects field feedback, draft persistence, validation and submission.
function initRenderedForm(container, context) {
  const form = container.querySelector(".booking-form");
  const confirmation = container.querySelector(".booking-confirmation");
  const status = form.querySelector(".booking-status");
  const counter = form.querySelector(".booking-counter");
  const message = form.elements.namedItem("message");
  const submit = form.querySelector('[type="submit"]');
  let sending = false;

  form.elements.namedItem("date").min = localDate();
  restoreDraft(form, context.profile, status);
  if (context.requestedService) {
    selectService(form, context.requestedService, context.profile);
  }
  if (context.requestedDate >= localDate()) {
    form.elements.namedItem("date").value = context.requestedDate;
  }
  if (context.requestedTime) {
    form.elements.namedItem("time").value = context.requestedTime;
  }
  const updateField = (event) => {
    const field = event.target;
    if (field.name) {
      field.removeAttribute("aria-invalid");
      const error = form.querySelector(`#booking-${field.name}-error`);
      if (error) error.textContent = "";
    }
    counter.textContent = `${message.value.length} / 500`;
    saveDraft(form, context.profile, status);
  };
  form.addEventListener("input", updateField);
  form.addEventListener("change", updateField);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;
    const values = Object.fromEntries(new FormData(form));
    values.consent = form.elements.namedItem("consent").checked;
    const result = reservationSchema().safeParse(values);
    form.querySelectorAll(".booking-error").forEach((error) => {
      error.textContent = "";
    });
    form.querySelectorAll("[aria-invalid]").forEach((field) => {
      field.removeAttribute("aria-invalid");
    });
    status.textContent = "";

    if (!result.success) {
      for (const issue of result.error.issues) {
        const name = issue.path[0];
        const field = form.elements.namedItem(name);
        const error = form.querySelector(`#booking-${name}-error`);
        if (field) field.setAttribute("aria-invalid", "true");
        if (error && !error.textContent) error.textContent = issue.message;
      }
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    sending = true;
    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");
    submit.textContent = "Enregistrement…";
    try {
      const data = await sendReservation(result.data);
      let warning = "";
      try {
        sessionStorage.removeItem(`${draftPrefix}${context.profile}`);
      } catch (error) {
        console.error("Impossible d'effacer le brouillon de réservation.", error);
        warning = "La demande est enregistrée, mais le brouillon n'a pas pu "
          + "être effacé.";
      }
      showConfirmation(container, data, context, warning);
    } catch (error) {
      console.error("Impossible d'enregistrer la demande de réservation.", error);
      status.textContent
        = "Impossible d'enregistrer la demande sur cet appareil. Réessayez.";
    } finally {
      sending = false;
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.textContent = "Envoyer ma demande";
    }
  });

  confirmation.querySelector(".booking-new").addEventListener("click", () => {
    form.reset();
    counter.textContent = "0 / 500";
    confirmation.hidden = true;
    form.hidden = false;
    form.elements.namedItem("date").min = localDate();
    form.elements.namedItem("name").focus();
    saveDraft(form, context.profile, status);
  });
}

// Constructs the shared reservation form inside the supplied container.
export function renderBookingForm(container) {
  if (!(container instanceof Element)) {
    throw new TypeError("renderBookingForm attend un élément de destination.");
  }

  const context = getBookingContext();
  const serviceOptions = context.profile === "homme"
    ? maleServices
    : femaleServices;
  const fields = makeElement("div", "booking-fields");
  const form = makeElement("form", "booking-form");
  const status = makeElement("p", "booking-status");
  const confirmation = makeElement("div", "booking-confirmation");
  const info = document.querySelector("[data-reservation-intro]");

  container.replaceChildren();
  container.dataset.profile = context.profile;
  document.body.dataset.profile = context.profile;
  const reservationPage = document.querySelector(".reservation-page");
  if (reservationPage) reservationPage.dataset.profile = context.profile;
  document.querySelectorAll("[data-booking-back]").forEach((link) => {
    link.href = context.from;
  });

  if (info) {
    info.textContent = context.profile === "homme"
      ? "Indiquez vos préférences, nous vous recontactons pour confirmer."
      : "Indiquez vos envies, nous vous recontactons pour confirmer.";
  }

  form.noValidate = true;
  addField(fields, {
    name: "name",
    label: "Votre nom *",
    type: "text",
    placeholder: "Votre nom complet",
    maxLength: 100,
    autocomplete: "name",
    required: true,
  }, serviceOptions);
  addField(fields, {
    name: "phone",
    label: "Téléphone *",
    type: "tel",
    inputMode: "tel",
    placeholder: "Votre numéro",
    maxLength: 30,
    autocomplete: "tel",
    required: true,
  }, serviceOptions);
  addField(fields, {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Votre email",
    maxLength: 255,
    autocomplete: "email",
  }, serviceOptions);
  addField(fields, {
    name: "service",
    label: "Service *",
  }, serviceOptions);
  addField(fields, {
    name: "date",
    label: "Date souhaitée *",
    type: "date",
    required: true,
  }, serviceOptions);
  addField(fields, {
    name: "time",
    label: "Heure *",
  }, serviceOptions);
  addField(fields, {
    name: "message",
    label: "Message",
  }, serviceOptions);
  form.append(fields);

  const consent = makeElement("div", "booking-consent");
  const consentInput = makeElement("input");
  consentInput.type = "checkbox";
  consentInput.id = "booking-consent";
  consentInput.name = "consent";
  consentInput.required = true;
  consentInput.setAttribute("aria-required", "true");
  consentInput.setAttribute("aria-describedby", "booking-consent-error");
  const consentLabel = makeElement(
    "label",
    "",
    "J'accepte d'être contacté(e) pour confirmer mon rendez-vous *",
  );
  consentLabel.htmlFor = consentInput.id;
  consent.append(consentInput, consentLabel);
  form.append(consent);

  const consentError = makeElement("p", "booking-error");
  consentError.id = "booking-consent-error";
  consentError.setAttribute("aria-live", "polite");
  status.setAttribute("role", "alert");
  form.append(consentError, status);

  const submit = makeElement("button", "booking-submit", "Envoyer ma demande");
  submit.type = "submit";
  form.append(submit);
  container.append(form);

  const heading = makeElement(
    "h2",
    "font-display-tight",
    "Merci ! Demande reçue.",
  );
  heading.id = "booking-confirmation-title";
  heading.tabIndex = -1;
  const summary = makeElement("dl", "booking-summary");
  const localNote = makeElement(
    "p",
    "booking-local-note",
    "Demande enregistrée sur cet appareil uniquement.",
  );
  const actions = makeElement("div", "booking-actions");
  const whatsapp = makeElement(
    "a",
    "booking-submit booking-whatsapp",
    "Confirmer par WhatsApp",
  );
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener noreferrer";
  const home = makeElement(
    "a",
    "booking-home",
    "Retour à l'accueil",
  );
  const warning = makeElement("p", "booking-draft-warning");
  const newRequest = makeElement(
    "button",
    "booking-new",
    "Faire une nouvelle demande",
  );
  newRequest.type = "button";
  actions.append(whatsapp);
  confirmation.id = "booking-confirmation";
  confirmation.hidden = true;
  confirmation.setAttribute("role", "status");
  confirmation.setAttribute("aria-labelledby", heading.id);
  confirmation.append(heading, summary, localNote, warning, actions);
  confirmation.append(newRequest);
  container.append(confirmation);

  initRenderedForm(container, context);
  return form;
}

// Selects a matching service on the existing desktop booking form.
export function selectBookingService(form, requested, profile) {
  selectService(form, requested, profile);
}

if (document.body.dataset.bookingPage === "true") {
  const formSlot = document.querySelector("#booking-form-slot");
  if (formSlot) renderBookingForm(formSlot);
}
