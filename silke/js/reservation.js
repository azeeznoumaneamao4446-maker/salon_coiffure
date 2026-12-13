import { z } from "./vendor/zod.js";

export const femaleServices = [
  "Coupes de précision",
  "Soins capillaires de luxe",
  "Coloration experte",
  "Soin kératine",
  "Afro naturel",
  "Coupe & brushing",
  "Tresses africaines",
  "Coiffure de mariée",
];
export const maleServices = [
  "Coupes & dégradés",
  "Rasage & soin de barbe",
  "Camouflage des cheveux blancs",
  "Freeform",
  "Tresses africaines",
  "Afro naturel",
  "Coiffage",
  "Forfait marié",
];
export const services = [...femaleServices, ...maleServices];
export const times = ["9h00", "10h30", "12h00", "13h30", "15h00", "16h30", "18h00"];

// Utilise la date locale, sans décalage lié au fuseau horaire.
export function localDate(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Schéma partagé par la validation et le point d'envoi futur.
export function reservationSchema(today = localDate()) {
  return z.object({
    name: z.string().trim().min(2, "Indiquez votre nom complet.")
      .max(100, "Votre nom ne doit pas dépasser 100 caractères.")
      .regex(/^[^\u0000-\u001f\u007f]*$/, "Votre nom contient un caractère invalide."),
    phone: z.string().trim().max(30, "Votre numéro est trop long.")
      .regex(/^\+?[\d ]+$/, "Utilisez uniquement des chiffres, espaces et un + au début.")
      .refine((value) => value.replace(/\D/g, "").length >= 8,
        "Indiquez au moins 8 chiffres."),
    email: z.union([
      z.literal(""),
      z.string().trim().email("Indiquez un email valide.").max(255, "Email trop long."),
    ]),
    service: z.enum(services, { error: "Choisissez un service proposé." }),
    date: z.string().refine((value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
      const parsed = new Date(`${value}T12:00:00`);
      return !Number.isNaN(parsed.getTime()) && localDate(parsed) === value;
    }, "Choisissez une date valide.")
      .refine((value) => value >= today, "Les dates passées ne sont pas disponibles.")
      .refine((value) => new Date(`${value}T12:00:00`).getDay() !== 0,
        "Le salon est fermé le dimanche."),
    time: z.enum(times, { error: "Choisissez une heure proposée." }),
    message: z.string().trim().max(500, "Votre message est limité à 500 caractères."),
    consent: z.literal(true, { error: "Acceptez d'être contacté(e) pour continuer." }),
  });
}

// Pré-sélectionne les services, y compris les anciens noms utilisés par les boutons.
export function selectService(form, requested, profile = "femme") {
  if (!form || !requested) return;
  const normalized = requested.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const select = form.querySelector('[name="service"]');
  if (!select) return;
  const normalize = (value) => value.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const exact = [...select.options].find((option) => {
    return normalize(option.value) === normalized;
  });
  if (exact) {
    select.value = exact.value;
    return;
  }
  const aliases = profile === "homme"
    ? [
      [/barbe|rasage/, maleServices[1]],
      [/cheveux blancs|color|camouflage/, maleServices[2]],
      [/coupe|precision|degrade/, maleServices[0]],
      [/freeform/, maleServices[3]],
      [/tresse/, maleServices[4]],
      [/afro|naturel/, maleServices[5]],
      [/coiffage|brushing/, maleServices[6]],
      [/marie|forfait/, maleServices[7]],
    ]
    : [
      [/coupe|precision|degrade/, femaleServices[0]],
      [/keratine/, femaleServices[3]],
      [/soin/, femaleServices[1]],
      [/color|couleur/, femaleServices[2]],
      [/afro|naturel/, femaleServices[4]],
      [/coiffage|brushing/, femaleServices[5]],
      [/tresse/, femaleServices[6]],
      [/marie/, femaleServices[7]],
    ];
  const match = aliases.find(([pattern]) => pattern.test(normalized));
  if (match) select.value = match[1];
}

// Point d'intégration : remplacer le stockage local par un envoi validé côté serveur.
// Aucun email ni rendez-vous confirmé n'est envoyé par cette version sans serveur.
export async function sendReservation(input) {
  const data = reservationSchema().parse(input);
  const stored = localStorage.getItem("silke_reservations");
  const previous = stored ? JSON.parse(stored) : [];
  if (!Array.isArray(previous)) throw new Error("Stockage invalide");
  previous.push({ ...data, createdAt: new Date().toISOString() });
  localStorage.setItem("silke_reservations", JSON.stringify(previous));
  return data;
}

// Construit un lien WhatsApp uniquement à partir de données validées et encodées.
export function whatsappUrl(input) {
  const data = reservationSchema().parse(input);
  const date = data.date.split("-").reverse().join("/");
  const message = `Bonjour, je souhaite confirmer ma demande : ${data.service}, `
    + `le ${date} à ${data.time}. Nom : ${data.name}.`;
  return `https://wa.me/18001235689?text=${encodeURIComponent(message)}`;
}

// Initialise le formulaire et conserve sa structure pour une nouvelle demande.
export function initBooking(section) {
  if (!section) return;
  const form = section.querySelector("form");
  const confirmation = section.querySelector(".booking-confirmation");
  if (!form || !confirmation) return;
  const date = form.elements.namedItem("date");
  date.min = localDate();
  const counter = form.querySelector(".booking-counter");
  const message = form.elements.namedItem("message");
  const submit = form.querySelector('[type="submit"]');
  const status = form.querySelector(".booking-status");
  let sending = false;

  // Efface une erreur lorsque le champ est corrigé.
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (field.name) {
      field.removeAttribute("aria-invalid");
      const error = form.querySelector(`#booking-${field.name}-error`);
      if (error) error.textContent = "";
    }
    counter.textContent = `${message.value.length} / 500`;
  });

  // Valide chaque champ, bloque les doubles clics et annonce les erreurs.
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
      confirmation.querySelector(".booking-whatsapp").href = whatsappUrl(data);
      form.hidden = true;
      confirmation.hidden = false;
      confirmation.querySelector("h3").focus();
    } catch {
      status.textContent = "Impossible d'enregistrer la demande sur cet appareil. Réessayez.";
    } finally {
      sending = false;
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.textContent = "Envoyer ma demande";
    }
  });

  // Réaffiche un formulaire vierge, sans doubler les écouteurs.
  confirmation.querySelector(".booking-new").addEventListener("click", () => {
    form.reset();
    counter.textContent = "0 / 500";
    confirmation.hidden = true;
    form.hidden = false;
    date.min = localDate();
    form.elements.namedItem("name").focus();
  });
}