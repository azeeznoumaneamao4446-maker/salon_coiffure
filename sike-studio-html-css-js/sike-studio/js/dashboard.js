"use strict";

(() => {
  const $ = id => document.getElementById(id);
  const icons = {
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>' +
      '<path d="m8.2 8.2 11.6 11.6M14 10l6-6M8.2 15.8 12 12"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    home: '<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/>' +
      '<path d="M16 3v4M8 3v4M3 11h18"/>',
    users: '<circle cx="9" cy="7" r="4"/>' +
      '<path d="M2 21v-3a7 7 0 0 1 14 0v3M17 3a4 4 0 0 1 0 8M22 21v-3a7 7 0 0 0-4-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="m6 6 12 12M6 18 18 6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  };
  const services = [
    { id: "1", name: "Coupe & brushing", price: 45 },
    { id: "2", name: "Coloration", price: 85 },
    { id: "3", name: "Coupe homme", price: 25 },
    { id: "4", name: "Balayage", price: 120 },
    { id: "5", name: "Soin profond", price: 35 },
  ];
  const stylists = [
    {
      id: "1",
      name: "Olivia Laurent",
      role: "Coiffeuse",
      photo: "../../silke/images/artist-olivia.jpg",
      status: "available",
    },
    {
      id: "2",
      name: "Sophia Moreau",
      role: "Coiffeuse",
      photo: "../../silke/images/artist-sophia.jpg",
      status: "in-service",
    },
    {
      id: "3",
      name: "Monika Rivers",
      role: "Coiffeuse",
      photo: "../../silke/images/artist-monika.jpg",
      status: "available",
    },
    {
      id: "4",
      name: "Malik Diallo",
      role: "Barbier & directeur artistique",
      photo: "../../silke/images/homme-artist1.jpg",
      status: "available",
    },
    {
      id: "5",
      name: "Ibrahim Koné",
      role: "Coiffeur textures & locks",
      photo: "../../silke/images/homme-artist2.jpg",
      status: "in-service",
    },
    {
      id: "6",
      name: "Samuel Mensah",
      role: "Maître barbier",
      photo: "../../silke/images/homme-artist3.jpg",
      status: "available",
    },
  ];
  const currency = new Intl.NumberFormat("fr-FR");
  const key = "sike-studio-html-v1";
  const statusLabels = {
    available: "Disponible",
    "in-service": "En prestation",
    absent: "Absente",
  };
  let state;
  let filter = null;
  let activeStylistId = stylists[0].id;
  let upcomingMode = false;
  let toastTimer;
  let dialogTrigger = null;

  function icon(name) {
    const markup = icons[name] || icons.scissors;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
      `stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ` +
      `aria-hidden="true">${markup}</svg>`;
  }

  function formatAmount(value) {
    const amount = Number(value);
    return `${currency.format(Number.isFinite(amount) ? amount : 0)} FCFA`;
  }

  function escape(text) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;",
    };
    return String(text).replace(/[&<>"']/g, character => entities[character]);
  }

  function sample() {
    const now = new Date();
    const at = (month, day, hour) => {
      return new Date(now.getFullYear(), now.getMonth() + month, day, hour)
        .toISOString();
    };
    const appointments = [
      {
        id: "a1",
        client: "Camille Martin",
        service: "1",
        stylistId: "1",
        when: at(0, now.getDate() + 1, 10),
        amount: 45,
        status: "todo",
      },
      {
        id: "a2",
        client: "Julie Bernard",
        service: "2",
        stylistId: "2",
        when: at(0, now.getDate(), 14),
        amount: 85,
        status: "in_progress",
      },
      {
        id: "a3",
        client: "Thomas Dubois",
        service: "3",
        stylistId: "3",
        when: at(0, Math.max(1, now.getDate() - 1), 11),
        amount: 25,
        status: "done",
      },
    ];
    const demoClients = ["Alice", "Chloé", "Manon", "Paul", "Lucie"];
    const demoAmounts = [210, 280, 320, 360, 420];
    const demoServices = ["4", "5", "1", "2", "3"];
    const demoStylists = ["4", "5", "6", "1", "2"];
    [-4, -3, -2, -1, 0].forEach((month, index) => {
      appointments.push({
        id: `demo${index}`,
        client: demoClients[index],
        service: demoServices[index],
        stylistId: demoStylists[index],
        when: at(month, 1, 10),
        amount: demoAmounts[index],
        status: "done",
      });
    });
    return {
      appointments,
      expenses: [
        { id: "e1", label: "Produits et fournitures", amount: 215 },
        { id: "e2", label: "Entretien du salon", amount: 90 },
      ],
    };
  }

  function toast(message) {
    $("toast").textContent = message;
    $("toast").hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      $("toast").hidden = true;
    }, 3500);
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch (error) {
      toast("Sauvegarde indisponible : exporte tes données avant de fermer.");
      return false;
    }
  }

  function loadState() {
    const fallback = sample();
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (
        saved &&
        Array.isArray(saved.appointments) &&
        Array.isArray(saved.expenses)
      ) {
        saved.appointments = saved.appointments.map(appointment => {
          const stylistId = appointment.stylistId || appointment.stylist;
          const { stylist, ...rest } = appointment;
          return { ...rest, stylistId: String(stylistId || "") };
        });
        return saved;
      }
    } catch (error) {
      toast("Les données enregistrées sont illisibles.");
    }
    return fallback;
  }

  function initials(name) {
    return String(name)
      .split(" ")
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join("");
  }

  function avatar(name, index) {
    const palettes = ["sand", "brand-soft", "rose", "surface"];
    const background = palettes[index % palettes.length];
    const letters = escape(initials(name));
    return `<span class="avatar" aria-hidden="true">` +
      `<svg viewBox="0 0 48 48">` +
      `<rect width="48" height="48" fill="var(--${background})"/>` +
      `<text x="24" y="29" text-anchor="middle" font-family="Poppins,sans-serif" ` +
      `font-size="14" fill="var(--ink)">${letters}</text></svg></span>`;
  }

  function setupIcons() {
    document.querySelectorAll("[data-icon]").forEach(element => {
      element.innerHTML = icon(element.dataset.icon);
    });
  }

  function setupStylists() {
    const team = $("stylists");
    team.innerHTML = stylists.map(stylist => {
      const statusText = statusLabels[stylist.status];
      return `
        <button
          class="stylist-button"
          type="button"
          data-stylist="${stylist.id}"
          data-tooltip="${escape(stylist.name)} · ${escape(stylist.role)}"
          aria-label="${escape(stylist.name)}, ${escape(stylist.role)}, ${statusText}"
          aria-pressed="false"
          tabindex="${stylist.id === activeStylistId ? "0" : "-1"}"
        >
          <span class="portrait-wrap">
            <img class="portrait" src="${escape(stylist.photo)}" alt="">
            <span class="portrait-fallback" hidden>
              ${escape(initials(stylist.name))}
            </span>
            <span class="stylist-status" data-status="${stylist.status}">
              <span class="sr-only">${statusText}</span>
            </span>
          </span>
          <span class="sr-only">${escape(stylist.name)} · ${escape(stylist.role)}</span>
        </button>
      `;
    }).join("");
    team.addEventListener("error", event => {
      const image = event.target;
      if (!(image instanceof HTMLImageElement)) {
        return;
      }
      if (!image.classList.contains("portrait")) {
        return;
      }
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, true);
    $("stylist").innerHTML = stylists.map(stylist => {
      return `<option value="${stylist.id}">${escape(stylist.name)}</option>`;
    }).join("");
  }

  function setupServices() {
    $("service").innerHTML = services.map(service => {
      return `<option value="${service.id}">` +
        `${escape(service.name)} — ${formatAmount(service.price)}</option>`;
    }).join("");
  }

  function getAppointments(options = {}) {
    const query = $("search").value.trim().toLocaleLowerCase("fr");
    return state.appointments
      .filter(appointment => {
        const stylistMatches = !filter || appointment.stylistId === filter;
        const queryMatches = appointment.client.toLocaleLowerCase("fr")
          .includes(query);
        const upcomingMatches = !options.upcoming ||
          appointment.status !== "done";
        return stylistMatches && queryMatches && upcomingMatches;
      })
      .sort((first, second) => {
        return new Date(second.when).getTime() - new Date(first.when).getTime();
      });
  }

  function serviceName(id) {
    const service = services.find(item => item.id === id);
    return service ? service.name : "Prestation";
  }

  function stylistName(id) {
    const stylist = stylists.find(item => item.id === id);
    return stylist ? stylist.name : "";
  }

  function renderAppointment(appointment, index) {
    const date = new Date(appointment.when);
    const dateLabel = Number.isFinite(date.getTime())
      ? date.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
      : "";
    const client = escape(appointment.client);
    const completed = appointment.status === "done";
    const control = completed
      ? `<span class="finished" title="Terminé" aria-label="Terminé">` +
        `${icon("check")}</span>`
      : `<button class="complete" type="button" data-complete="${escape(appointment.id)}" ` +
        `title="Marquer terminé" aria-label="Terminer le rendez-vous de ${client}">` +
        `${icon("check")}</button>`;
    return `
      <li class="appointment">
        ${avatar(appointment.client, index)}
        <div class="details">
          <strong>${client}</strong>
          <small>${escape(serviceName(appointment.service))} · ${dateLabel}</small>
        </div>
        <span class="amount">${formatAmount(appointment.amount)}</span>
        ${control}
      </li>
    `;
  }

  function renderAppointments() {
    const appointments = getAppointments();
    const recent = appointments.slice(0, 3);
    $("appointments").innerHTML = recent.length
      ? recent.map(renderAppointment).join("")
      : '<li class="empty">Aucun rendez-vous récent</li>';
  }

  function renderAllAppointments() {
    const appointments = getAppointments({ upcoming: upcomingMode });
    const dialog = $("appointments-dialog");
    const stylistSuffix = filter ? ` · ${stylistName(filter)}` : "";
    const title = upcomingMode ? "Rendez-vous à venir" : "Tous les rendez-vous";
    $("appointments-dialog-title").textContent = title + stylistSuffix;
    $("all-appointments").innerHTML = appointments.length
      ? appointments.map(renderAppointment).join("")
      : '<li class="empty">Aucun rendez-vous.</li>';
    if (dialog.open) {
      $("close-appointments").focus();
    }
  }

  function renderStylists() {
    document.querySelectorAll("[data-stylist]").forEach(button => {
      const selected = button.dataset.stylist === filter;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.tabIndex = button.dataset.stylist === activeStylistId ? 0 : -1;
    });
  }

  function renderRevenue() {
    const done = state.appointments.filter(appointment => {
      const stylistMatches = !filter || appointment.stylistId === filter;
      return appointment.status === "done" && stylistMatches;
    });
    const revenue = done.reduce((sum, appointment) => {
      return sum + Number(appointment.amount);
    }, 0);
    const now = new Date();
    const months = Array.from({ length: 5 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - 4 + index, 1);
      return {
        date,
        value: 0,
        label: date.toLocaleDateString("fr-FR", { month: "short" })
          .replace(".", ""),
      };
    });
    done.forEach(appointment => {
      const date = new Date(appointment.when);
      const month = months.find(item => {
        return item.date.getFullYear() === date.getFullYear() &&
          item.date.getMonth() === date.getMonth();
      });
      if (month) {
        month.value += Number(appointment.amount);
      }
    });
    const previous = months[3].value;
    const current = months[4].value;
    const growth = previous
      ? Math.round((current - previous) / previous * 100)
      : current
        ? 100
        : 0;
    const maximum = Math.max(1, ...months.map(month => month.value));
    $("revenue").textContent = formatAmount(revenue);
    $("growth").textContent = `${growth >= 0 ? "↑" : "↓"} ${growth}%`;
    $("bars").innerHTML = months.map(month => {
      const height = 8 + month.value / maximum * 26;
      return `<div class="bar-col" title="${formatAmount(month.value)}">` +
        `<div class="bar" style="height:${height}px"></div>` +
        `<span>${escape(month.label)}</span></div>`;
    }).join("");
  }

  function renderNextAppointment() {
    const next = state.appointments
      .filter(appointment => {
        const stylistMatches = !filter || appointment.stylistId === filter;
        return appointment.status !== "done" && stylistMatches;
      })
      .sort((first, second) => first.when.localeCompare(second.when))[0];
    if (!next) {
      $("next").innerHTML = '<p class="empty">Aucun rendez-vous prévu</p>';
      return;
    }
    const date = new Date(next.when);
    const timeLabel = date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const dateLabel = date.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    $("next").innerHTML = `
      <div class="service">
        ${icon("scissors")}
        <span>${escape(serviceName(next.service))}</span>
      </div>
      <p class="time">${timeLabel}</p>
      <p class="date">${dateLabel} · ${escape(stylistName(next.stylistId))}</p>
      <p class="client">
        <strong>${escape(next.client)}</strong>
        <strong>${formatAmount(next.amount)}</strong>
      </p>
    `;
  }

  function renderStatus() {
    const done = state.appointments.filter(item => item.status === "done");
    const inProgress = state.appointments.filter(item => {
      return item.status === "in_progress";
    });
    const count = state.appointments.length;
    const doneRatio = count ? done.length / count : 0;
    const progressRatio = count ? inProgress.length / count : 0;
    $("done-percent").textContent = `${Math.round(doneRatio * 100)}%`;
    $("arc-done").setAttribute(
      "stroke-dasharray",
      `${doneRatio * 125.664} 251.328`,
    );
    $("arc-progress").setAttribute(
      "stroke-dasharray",
      `${(doneRatio + progressRatio) * 125.664} 251.328`,
    );
  }

  function renderExpenses() {
    const revenue = state.appointments
      .filter(appointment => appointment.status === "done")
      .reduce((sum, appointment) => sum + Number(appointment.amount), 0);
    const expenses = state.expenses.reduce((sum, item) => {
      return sum + Number(item.amount);
    }, 0);
    const total = expenses + revenue;
    const expensePercent = total ? Math.round(expenses / total * 100) : 0;
    const incomePercent = total ? 100 - expensePercent : 0;
    $("expense-percent").textContent = `${expensePercent}%`;
    $("income-percent").textContent = `${incomePercent}%`;
    $("expense-bar").style.flex = String(Math.max(expensePercent, 1));
    $("income-bar").style.flex = String(Math.max(incomePercent, 1));
    $("expense-total").textContent = `${formatAmount(expenses)} de dépenses`;
  }

  function render() {
    renderRevenue();
    renderNextAppointment();
    renderStatus();
    renderExpenses();
    renderAppointments();
    renderStylists();
    if ($("appointments-dialog").open) {
      renderAllAppointments();
    }
  }

  function openAppointment() {
    const date = new Date(Date.now() + 3600000);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    $("when").value = date.toISOString().slice(0, 16);
    $("appointment-dialog").showModal();
  }

  function openAppointments(trigger) {
    dialogTrigger = trigger || $("show-all");
    renderAllAppointments();
    const dialog = $("appointments-dialog");
    if (!dialog.open) {
      dialog.showModal();
    }
    $("close-appointments").focus();
  }

  function closeAppointments() {
    $("appointments-dialog").close();
  }

  function setupEvents() {
    ["add", "calendar", "studio-add"].forEach(id => {
      $(id).addEventListener("click", openAppointment);
    });
    ["expense", "add-expense"].forEach(id => {
      $(id).addEventListener("click", () => {
        $("expense-dialog").showModal();
      });
    });
    document.querySelectorAll(".close").forEach(button => {
      button.addEventListener("click", () => {
        button.closest("dialog").close();
      });
    });
    document.querySelectorAll("dialog").forEach(dialog => {
      dialog.addEventListener("click", event => {
        if (event.target === dialog) {
          dialog.close();
        }
      });
    });
    $("appointments-dialog").addEventListener("close", () => {
      if (dialogTrigger && dialogTrigger.isConnected) {
        dialogTrigger.focus();
      }
      dialogTrigger = null;
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && $("appointments-dialog").open) {
        event.preventDefault();
        closeAppointments();
      }
    });
    $("close-appointments").addEventListener("click", closeAppointments);
    $("stylists").addEventListener("click", event => {
      const button = event.target.closest("[data-stylist]");
      if (!button) {
        return;
      }
      filter = filter === button.dataset.stylist ? null : button.dataset.stylist;
      activeStylistId = button.dataset.stylist;
      render();
    });
    $("stylists").addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }
      const buttons = Array.from(
        $("stylists").querySelectorAll("[data-stylist]"),
      );
      const currentIndex = buttons.indexOf(event.target);
      if (currentIndex < 0) {
        return;
      }
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (currentIndex + direction + buttons.length) % buttons.length;
      activeStylistId = buttons[nextIndex].dataset.stylist;
      renderStylists();
      buttons[nextIndex].focus();
    });
    $("search").addEventListener("input", render);
    $("show-all").addEventListener("click", event => {
      upcomingMode = false;
      openAppointments(event.currentTarget);
    });
    $("home").addEventListener("click", () => {
      filter = null;
      upcomingMode = false;
      $("search").value = "";
      render();
    });
    $("clients").addEventListener("click", event => {
      upcomingMode = false;
      openAppointments(event.currentTarget);
    });
    $("team").addEventListener("click", () => {
      filter = null;
      render();
      $("stylists").scrollIntoView({ block: "center", behavior: "smooth" });
    });
    $("notifications").addEventListener("click", event => {
      upcomingMode = true;
      openAppointments(event.currentTarget);
    });
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-complete]");
      if (!button) {
        return;
      }
      const appointment = state.appointments.find(item => {
        return item.id === button.dataset.complete;
      });
      if (!appointment) {
        return;
      }
      appointment.status = "done";
      save();
      render();
      toast("Rendez-vous terminé.");
    });
    $("appointment-form").addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const client = String(data.get("client")).trim();
      const service = services.find(item => item.id === data.get("service"));
      const date = new Date(String(data.get("when")));
      const stylistId = String(data.get("stylistId"));
      if (!client) {
        toast("Renseigne le nom du client.");
        return;
      }
      if (!service || !Number.isFinite(date.getTime())) {
        toast("Vérifie la prestation et la date du rendez-vous.");
        return;
      }
      state.appointments.push({
        id: `a${Date.now()}${Math.random().toString(36).slice(2)}`,
        client,
        service: service.id,
        stylistId,
        when: date.toISOString(),
        amount: service.price,
        status: "todo",
      });
      const persisted = save();
      filter = null;
      upcomingMode = false;
      $("search").value = "";
      render();
      $("appointment-dialog").close();
      event.currentTarget.reset();
      if (persisted) {
        toast("Rendez-vous enregistré.");
      }
    });
    $("expense-form").addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const amount = Number(data.get("amount"));
      const label = String(data.get("label")).trim();
      if (!label || !Number.isFinite(amount) || amount <= 0) {
        toast("Renseigne un libellé et un montant valide.");
        return;
      }
      state.expenses.push({ id: `e${Date.now()}`, label, amount });
      const persisted = save();
      render();
      $("expense-dialog").close();
      event.currentTarget.reset();
      if (persisted) {
        toast("Dépense enregistrée.");
      }
    });
    $("export").addEventListener("click", () => {
      const data = JSON.stringify({ ...state, stylists, services }, null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "silke-studio-donnees.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  setupIcons();
  setupStylists();
  setupServices();
  state = loadState();
  setupEvents();
  render();
})();
