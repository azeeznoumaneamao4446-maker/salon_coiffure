<?php
?>
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Silké — Tableau de bord</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root{color-scheme:light;--ink:#20201f;--muted:#888987;--line:#e6e5e2;--surface:#f4f3f0;--panel:#fbfaf8;--rail:#252524;--blue:#849bc6;--blue-soft:#e4eaf4;--coral:#cf684f;--gold:#e5d39a;--green:#788e7a;--shadow:0 28px 70px rgb(24 24 24 / 14%)}
    *{box-sizing:border-box}
    body{margin:0;min-height:100vh;background:#d2d3d5;color:var(--ink);font:14px/1.45 Inter,Arial,sans-serif}
    button,input{font:inherit}
    button,a{-webkit-tap-highlight-color:transparent}
    .dashboard-shell{display:grid;grid-template-columns:78px minmax(0,1fr);width:min(1440px,calc(100% - 72px));min-height:min(920px,calc(100vh - 72px));margin:36px auto;overflow:visible;border-radius:30px;background:var(--surface);box-shadow:var(--shadow)}
    .rail{position:relative;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:18px;margin:24px 0 24px 18px;padding:0;background:transparent}
    .rail-main,.rail-bottom{display:flex;flex-direction:column;align-items:center;gap:14px;padding:12px 8px;border-radius:24px;background:var(--rail)}
    .rail-brand,.rail-link{display:grid;place-items:center;width:42px;height:42px;flex:0 0 auto;border:0;border-radius:50%;color:#f8f7f4;text-decoration:none}
    .rail-brand{margin-bottom:4px;background:#f8f7f4;color:var(--ink);font-family:Georgia,serif;font-size:25px;font-style:italic}
    .rail-nav{display:flex;flex-direction:column;align-items:center;gap:14px}
    .rail-link{position:relative;background:transparent;transition:background .2s,color .2s}
    .rail-link:hover,.rail-link[aria-current="page"]{background:#f8f7f4;color:var(--ink)}
    .rail-link::after{position:absolute;top:50%;left:calc(100% + 12px);z-index:30;transform:translate(4px,-50%);visibility:hidden;border-radius:999px;padding:9px 15px;background:var(--rail);box-shadow:0 8px 24px rgb(0 0 0 / 18%);color:#fff;font-size:12px;font-weight:500;line-height:1.2;white-space:nowrap;opacity:0;content:attr(data-tooltip);pointer-events:none;transition:opacity .16s ease,transform .16s ease,visibility .16s}
    .rail-link:hover::after,.rail-link:focus-visible::after{transform:translate(0,-50%);visibility:visible;opacity:1}
    .rail-link svg,.header-icon svg,.search-icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
    .rail-bottom{display:flex;flex-direction:column;gap:8px;margin-top:auto}
    .dashboard-main{min-width:0;padding:24px clamp(22px,3vw,44px) 34px}
    .topbar{display:flex;align-items:center;gap:14px;min-height:50px}
    .brand{display:flex;align-items:center;gap:10px;margin-right:auto}
    .brand-mark{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--ink);color:#fff;font-family:Georgia,serif;font-size:20px;font-style:italic}
    .brand small{display:block;color:var(--muted);font-size:10px}
    .brand strong{display:block;font-size:16px;letter-spacing:-.03em}
    .topbar-actions{display:flex;align-items:center;gap:10px}
    .search{position:relative;display:flex;align-items:center;width:min(230px,28vw)}
    .search-icon{position:absolute;left:13px;color:#777}
    .search input{width:100%;height:42px;border:1px solid transparent;border-radius:999px;outline:none;padding:0 14px 0 40px;background:#eeedeb;color:var(--ink);font-size:12px}
    .search input:focus{border-color:#c5c8cf;background:#fff}
    .header-icon{position:relative;display:grid;place-items:center;width:42px;height:42px;border:1px solid #d8d7d4;border-radius:50%;background:transparent;color:var(--ink);cursor:pointer}
    .header-icon:hover{background:#fff}
    .count-dot{position:absolute;top:1px;right:0;display:grid;min-width:17px;height:17px;place-items:center;border-radius:99px;background:var(--coral);color:#fff;font-size:9px;font-weight:700}
    .profile{display:grid;place-items:center;width:42px;height:42px;margin-left:3px;border-radius:50%;background:var(--ink);color:#fff;font-family:Georgia,serif;font-size:17px}
    .welcome{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:25px 0 21px}
    .welcome[hidden]{display:none}
    h1{margin:0;font-size:clamp(28px,3vw,38px);letter-spacing:-.055em;line-height:1.1}
    h1 span{color:var(--blue)}
    .welcome p{margin:7px 0 0;color:var(--muted);font-size:12px}
    .scope-pill{display:inline-flex;align-items:center;gap:7px;padding:7px 11px;border:1px solid var(--line);border-radius:999px;color:#666;font-size:10px;white-space:nowrap}
    .scope-pill::before{width:7px;height:7px;border-radius:50%;background:var(--green);content:""}
    .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin-bottom:14px}
    .stat,.panel{min-width:0;border:1px solid #fff;border-radius:22px;background:rgb(255 255 255 / 53%)}
    .stat{padding:16px 18px}
    .stat-label{color:#666;font-size:11px}
    .stat-value{margin-top:7px;font-size:clamp(22px,2.4vw,30px);font-weight:700;letter-spacing:-.055em;line-height:1}
    .stat-note{margin-top:7px;color:var(--muted);font-size:10px}
    .content-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr);gap:14px}
    .panel{padding:18px 20px}
    .panel-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:13px}
    h2{margin:0;font-size:14px;font-weight:650;letter-spacing:-.02em}
    .panel-heading small{color:var(--muted);font-size:10px}
    .week-total{font-size:24px;font-weight:700;letter-spacing:-.05em}
    .week-total small{margin-left:4px;color:var(--muted);font-size:11px;font-weight:500;letter-spacing:0}
    .chart{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:end;gap:12px;height:115px;margin-top:10px}
    .chart-day{display:flex;height:100%;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;color:var(--muted);font-size:9px}
    .chart-bar-track{display:flex;width:100%;height:82px;align-items:flex-end;justify-content:center}
    .chart-bar{width:min(28px,70%);min-height:3px;border-radius:8px 8px 3px 3px;background:var(--blue)}
    .chart-day[data-active="true"] .chart-bar{background:var(--coral)}
    .next-card{background:var(--blue);color:#fff}
    .next-card .panel-heading small,.next-card .empty-state{color:rgb(255 255 255 / 78%)}
    .next-name{margin-top:15px;font-size:21px;font-weight:650;letter-spacing:-.04em}
    .next-service{margin-top:5px;color:rgb(255 255 255 / 87%);font-size:12px}
    .next-meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
    .next-meta span{padding:6px 9px;border:1px solid rgb(255 255 255 / 30%);border-radius:999px;font-size:10px}
    .lower-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:14px;margin-top:14px}
    .request-list,.service-list,.client-list{display:flex;flex-direction:column}
    .request-row,.service-row,.client-row{display:flex;align-items:center;gap:11px;min-width:0;padding:11px 0;border-bottom:1px solid var(--line)}
    .request-row:last-child,.service-row:last-child,.client-row:last-child{border-bottom:0}
    .avatar{display:grid;width:36px;height:36px;flex:0 0 auto;place-items:center;border-radius:50%;background:var(--blue-soft);color:#536b99;font-size:12px;font-weight:650;text-transform:uppercase}
    .row-main{min-width:0;flex:1}
    .row-main strong{display:block;overflow:hidden;font-size:11px;font-weight:600;text-overflow:ellipsis;white-space:nowrap}
    .row-main small{display:block;margin-top:3px;overflow:hidden;color:var(--muted);font-size:10px;text-overflow:ellipsis;white-space:nowrap}
    .row-date{flex:0 0 auto;text-align:right;color:#5b5c5b;font-size:10px}
    .row-date small{display:block;margin-top:3px;color:var(--muted);font-size:9px}
    .status-label{display:inline-flex;margin-top:4px;padding:3px 7px;border-radius:999px;background:#f0e9d2;color:#6a5b2f;font-size:9px}
    .service-row{gap:12px}
    .service-name{min-width:0;flex:1;overflow:hidden;font-size:11px;text-overflow:ellipsis;white-space:nowrap}
    .service-track{width:34%;height:8px;overflow:hidden;border-radius:999px;background:#e9e8e5}
    .service-track i{display:block;height:100%;border-radius:inherit;background:var(--blue)}
    .service-count{width:24px;color:#666;font-size:10px;text-align:right}
    .empty-state{margin:0;padding:19px 0;color:var(--muted);font-size:11px;line-height:1.6}
    .text-link{border:0;background:transparent;color:#6079a8;font-size:10px;font-weight:600;text-decoration:none;cursor:pointer}
    [data-view][hidden]{display:none!important}
    .detail-note{color:var(--muted);font-size:11px;line-height:1.7}
    .privacy-box{margin-top:14px;padding:14px;border-radius:14px;background:#efeeeb;color:#676763;font-size:11px;line-height:1.6}
    .team-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
    .team-card{min-width:0;padding:18px;border:1px solid #fff;border-radius:22px;background:rgb(255 255 255 / 53%)}
    .team-card-head{display:flex;align-items:center;gap:14px;min-width:0}
    .team-photo{width:68px;height:68px;flex:0 0 auto;border-radius:50%;object-fit:cover;object-position:top;background:#e7e5e1}
    .team-card h3{margin:0;font-size:16px;letter-spacing:-.03em}
    .team-role{margin:4px 0 0;color:var(--muted);font-size:11px}
    .team-divider{height:1px;margin:17px 0 12px;background:var(--line)}
    .team-card-foot{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .team-profile-type{color:var(--muted);font-size:10px}
    .team-card-link{color:#6079a8;font-size:10px;font-weight:600;text-decoration:none}
    .team-card-link:hover{text-decoration:underline}
    @media(max-width:1050px){.team-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:900px){.dashboard-shell{grid-template-columns:66px minmax(0,1fr);width:calc(100% - 32px);margin:16px auto;min-height:calc(100vh - 32px)}.rail{margin:16px 0 16px 12px}.content-grid{grid-template-columns:minmax(0,1fr) minmax(250px,.8fr)}.lower-grid{grid-template-columns:1fr}}
    @media(max-width:650px){body{background:var(--surface)}.dashboard-shell{display:flex;width:100%;min-height:100vh;margin:0;border-radius:0;flex-direction:column}.rail{order:2;position:sticky;bottom:0;z-index:5;flex-direction:row;justify-content:space-around;gap:0;margin:0;padding:8px 10px;border-radius:18px 18px 0 0;background:var(--rail)}.rail-main{display:contents}.rail-brand,.rail-bottom{display:none}.rail-nav{width:100%;flex-direction:row;justify-content:space-around;gap:3px}.rail-link{width:42px;height:42px}.dashboard-main{order:1;padding:17px 15px 20px}.topbar{gap:8px}.brand{gap:7px}.brand-mark{width:34px;height:34px}.brand small{font-size:9px}.brand strong{font-size:14px}.topbar-actions{gap:6px}.search{width:42px}.search input{height:40px;padding:0 10px 0 38px;background:transparent}.search input::placeholder{color:transparent}.search:focus-within{position:absolute;z-index:4;right:62px;left:15px;width:auto;background:var(--surface)}.search:focus-within input{background:#eeedeb}.header-icon{width:38px;height:38px}.profile{width:36px;height:36px}.welcome{align-items:flex-start;flex-direction:column;margin:21px 0 16px}.scope-pill{font-size:9px}.stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.stat{padding:14px}.stat:last-child{grid-column:1/-1}.stat-value{font-size:25px}.content-grid{grid-template-columns:1fr}.lower-grid{grid-template-columns:1fr}.team-grid{grid-template-columns:1fr}.panel{padding:16px;border-radius:18px}.chart{gap:7px}.chart-day{font-size:8px}.next-card{min-height:180px}.row-date{font-size:9px}}
    @media(max-width:650px){.rail-link::after{display:none}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important}}
  </style>
</head>
<body>
  <div class="dashboard-shell">
    <aside class="rail" aria-label="Navigation du tableau de bord">
      <div class="rail-main">
        <a class="rail-brand" href="#accueil" aria-label="Silké, accueil">S</a>
        <nav class="rail-nav">
          <a class="rail-link" href="#accueil" data-nav="accueil" aria-label="Vue d’ensemble" data-tooltip="Vue d’ensemble"><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/></svg></a>
          <a class="rail-link" href="#historique" data-nav="historique" aria-label="Demandes" data-tooltip="Demandes"><svg viewBox="0 0 24 24"><path d="M8 3h8l4 4v14H4V3z"/><path d="M8 11h8M8 15h8M8 7h3"/></svg></a>
          <a class="rail-link" href="#clients" data-nav="clients" aria-label="Clients" data-tooltip="Clients"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21c.5-4 3-6 7-6s6.5 2 7 6M17 5a4 4 0 0 1 0 7m2 3c2 .8 3 2.5 3 5"/></svg></a>
          <a class="rail-link" href="#equipe" data-nav="equipe" aria-label="Gestion des artistes" data-tooltip="Gestion des artistes"><svg viewBox="0 0 24 24"><circle cx="10" cy="7" r="4"/><path d="M3 21c.4-4.5 2.7-7 7-7 1.3 0 2.4.3 3.3.8M16 19l2 2 4-5"/></svg></a>
          <a class="rail-link" href="#services" data-nav="services" aria-label="Prestations demandées" data-tooltip="Prestations demandées"><svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="m8 8 11 13M16 8 5 21"/></svg></a>
        </nav>
      </div>
      <div class="rail-bottom">
        <a class="rail-link" href="#aide" data-nav="aide" aria-label="Aide" data-tooltip="Aide"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.5 1.5c-1 1-2 1.5-2 3M12 17h.01"/></svg></a>
        <a class="rail-link" href="../silke/index.html" aria-label="Retour au site" data-tooltip="Retour au site"><svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/></svg></a>
      </div>
    </aside>

    <main class="dashboard-main">
      <header class="topbar">
        <div class="brand"><span class="brand-mark" aria-hidden="true">S</span><span><small>Tableau de bord</small><strong>Silké Hair Spa</strong></span></div>
        <div class="topbar-actions">
          <label class="search"><svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="search" type="search" placeholder="Rechercher une demande…" aria-label="Rechercher dans les demandes"></label>
          <button class="header-icon" id="upcoming-button" type="button" aria-label="Voir les demandes à venir" title="Demandes à venir"><svg viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg><span class="count-dot" id="upcoming-count">0</span></button>
          <span class="profile" aria-label="Silké Hair Spa">S</span>
        </div>
      </header>

      <div class="welcome" id="overview-welcome">
            <div><h1>Bonjour, <span>Silké</span></h1><p>Voici les demandes enregistrées sur cet appareil.</p></div>
            <span class="scope-pill">Données locales du navigateur</span>
      </div>

      <section data-view="accueil">
        <div class="stats">
          <article class="stat"><div class="stat-label">Demandes à venir</div><div class="stat-value" id="upcoming-total">0</div><div class="stat-note">Dates d’aujourd’hui et futures</div></article>
          <article class="stat"><div class="stat-label">7 derniers jours</div><div class="stat-value" id="week-total">0</div><div class="stat-note">Demandes enregistrées</div></article>
          <article class="stat"><div class="stat-label">Clients enregistrés</div><div class="stat-value" id="client-total">0</div><div class="stat-note">Calculés depuis les demandes locales</div></article>
        </div>

        <div class="content-grid">
          <article class="panel">
            <div class="panel-heading"><h2>Demandes des 7 derniers jours</h2><small>Nombre de demandes</small></div>
            <div class="week-total"><span id="week-chart-total">0</span><small>au total</small></div>
            <div class="chart" id="week-chart" aria-label="Graphique des demandes des sept derniers jours"></div>
          </article>
          <article class="panel next-card">
            <div class="panel-heading"><h2>Prochaine demande</h2><small>Statut non suivi par le site</small></div>
            <div id="next-request"></div>
          </article>
        </div>

        <div class="lower-grid">
          <article class="panel">
            <div class="panel-heading"><h2>Demandes récentes</h2><a class="text-link" href="#historique">Tout afficher</a></div>
            <div class="request-list" id="recent-list"></div>
          </article>
          <article class="panel">
            <div class="panel-heading"><h2>Prestations demandées</h2><small id="service-subtitle">D’après les demandes enregistrées</small></div>
            <div class="service-list" id="service-list"></div>
          </article>
        </div>
      </section>

      <section data-view="equipe" hidden aria-labelledby="team-title">
        <div class="welcome"><div><h1 id="team-title">Équipe</h1><p>Artistes actuellement présentés sur le site.</p></div></div>
        <div class="team-grid">
          <article class="team-card"><div class="team-card-head"><img class="team-photo" src="../silke/images/artist-olivia.jpg" alt=""/><div><h3>Olivia Laurent</h3><p class="team-role">Directrice artistique</p></div></div><div class="team-divider"></div><div class="team-card-foot"><span class="team-profile-type">Page Femme</span><a class="team-card-link" href="../silke/index.html#artists">Voir le profil ↗</a></div></article>
          <article class="team-card"><div class="team-card-head"><img class="team-photo" src="../silke/images/artist-sophia.jpg" alt=""/><div><h3>Sophia Moreau</h3><p class="team-role">Coloriste senior</p></div></div><div class="team-divider"></div><div class="team-card-foot"><span class="team-profile-type">Page Femme</span><a class="team-card-link" href="../silke/index.html#artists">Voir le profil ↗</a></div></article>
          <article class="team-card"><div class="team-card-head"><img class="team-photo" src="../silke/images/artist-monika.jpg" alt=""/><div><h3>Monika Rivers</h3><p class="team-role">Coiffeuse experte &amp; barbière</p></div></div><div class="team-divider"></div><div class="team-card-foot"><span class="team-profile-type">Page Femme</span><a class="team-card-link" href="../silke/index.html#artists">Voir le profil ↗</a></div></article>
          <article class="team-card"><div class="team-card-head"><img class="team-photo" src="../silke/images/homme-artist1.jpg" alt=""/><div><h3>Malik Diallo</h3><p class="team-role">Barbier &amp; directeur artistique</p></div></div><div class="team-divider"></div><div class="team-card-foot"><span class="team-profile-type">Page Homme</span><a class="team-card-link" href="../silke/homme.html#artists">Voir le profil ↗</a></div></article>
          <article class="team-card"><div class="team-card-head"><img class="team-photo" src="../silke/images/homme-artist2.jpg" alt=""/><div><h3>Ibrahim Koné</h3><p class="team-role">Coiffeur textures &amp; locks</p></div></div><div class="team-divider"></div><div class="team-card-foot"><span class="team-profile-type">Page Homme</span><a class="team-card-link" href="../silke/homme.html#artists">Voir le profil ↗</a></div></article>
          <article class="team-card"><div class="team-card-head"><img class="team-photo" src="../silke/images/homme-artist3.jpg" alt=""/><div><h3>Samuel Mensah</h3><p class="team-role">Maître barbier</p></div></div><div class="team-divider"></div><div class="team-card-foot"><span class="team-profile-type">Page Homme</span><a class="team-card-link" href="../silke/homme.html#artists">Voir le profil ↗</a></div></article>
        </div>
      </section>

      <section class="panel" data-view="historique" hidden>
        <div class="panel-heading"><h2>Toutes les demandes</h2><small id="history-count">0 demande</small></div>
        <div class="request-list" id="history-list"></div>
      </section>
      <section class="panel" data-view="clients" hidden>
        <div class="panel-heading"><h2>Clients</h2><small id="clients-count">0 client</small></div>
        <div class="client-list" id="client-list"></div>
      </section>
      <section class="panel" data-view="services" hidden>
        <div class="panel-heading"><h2>Prestations demandées</h2><small>Classement basé sur les demandes locales</small></div>
        <div class="service-list" id="all-services"></div>
      </section>
      <section class="panel" data-view="aide" hidden>
        <div class="panel-heading"><h2>À propos des données</h2></div>
        <p class="detail-note">Ce tableau de bord lit les demandes enregistrées dans le stockage local de ce navigateur. Il n’accède pas à une base de données partagée entre appareils.</p>
        <div class="privacy-box">Le site enregistre une demande sur l’appareil utilisé, sans confirmer le rendez-vous ni suivre les paiements. Les compteurs ci-dessus décrivent uniquement ces demandes locales.</div>
      </section>
    </main>
  </div>

  <script>
    "use strict";
    const STORAGE_KEY = "silke_reservations";
    const $ = (id) => document.getElementById(id);
    const readReservations = () => {
      try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        if (!Array.isArray(stored)) return [];
        return stored.filter((item) => item && typeof item.name === "string" && typeof item.service === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date) && typeof item.time === "string");
      } catch {
        return [];
      }
    };
    const localDate = (date = new Date()) => {
      const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      return `${copy.getFullYear()}-${String(copy.getMonth() + 1).padStart(2, "0")}-${String(copy.getDate()).padStart(2, "0")}`;
    };
    const make = (tag, className, text) => {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (text !== undefined) element.textContent = text;
      return element;
    };
    const dateLabel = (date) => {
      const parsed = new Date(`${date}T12:00:00`);
      if (Number.isNaN(parsed.getTime())) return date;
      return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(parsed);
    };
    const dateTime = (item) => `${dateLabel(item.date)} · ${item.time}`;
    const sortedByAppointment = (items) => [...items].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
    const getQuery = () => $("search").value.trim().toLocaleLowerCase("fr-FR");
    const matchesQuery = (item, query) => !query || [item.name, item.phone, item.email, item.service, item.message].filter(Boolean).join(" ").toLocaleLowerCase("fr-FR").includes(query);
    const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toLocaleUpperCase("fr-FR") || "?";
    const setEmpty = (element, message) => element.replaceChildren(make("p", "empty-state", message));

    function requestRow(item) {
      const row = make("div", "request-row");
      row.append(make("span", "avatar", initials(item.name)));
      const main = make("div", "row-main");
      main.append(make("strong", "", item.name), make("small", "", item.service), make("span", "status-label", "Demande enregistrée"));
      const date = make("div", "row-date", dateTime(item));
      if (item.phone) date.append(make("small", "", item.phone));
      row.append(main, date);
      return row;
    }

    function renderServices(items, target) {
      const counts = new Map();
      items.forEach((item) => counts.set(item.service, (counts.get(item.service) || 0) + 1));
      const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"));
      if (!sorted.length) {
        setEmpty(target, "Les prestations apparaîtront ici après l’enregistrement de demandes.");
        return;
      }
      const max = Math.max(...sorted.map(([, count]) => count));
      target.replaceChildren(...sorted.map(([name, count]) => {
        const row = make("div", "service-row");
        row.append(make("span", "service-name", name));
        const track = make("span", "service-track");
        const bar = make("i");
        bar.style.width = `${Math.max(8, count / max * 100)}%`;
        track.append(bar);
        row.append(track, make("span", "service-count", String(count)));
        return row;
      }));
    }

    function renderClients(items) {
      const groups = new Map();
      items.forEach((item) => {
        const key = (item.phone || item.email || item.name).trim().toLocaleLowerCase("fr-FR");
        if (!groups.has(key)) groups.set(key, { name: item.name, phone: item.phone || "", count: 0, latest: item.date });
        const group = groups.get(key);
        group.count += 1;
        if (item.date > group.latest) group.latest = item.date;
      });
      const clients = [...groups.values()].sort((a, b) => b.latest.localeCompare(a.latest));
      $("clients-count").textContent = `${clients.length} ${clients.length === 1 ? "client" : "clients"}`;
      const target = $("client-list");
      if (!clients.length) {
        setEmpty(target, "Aucun client dans les demandes enregistrées sur cet appareil.");
        return;
      }
      target.replaceChildren(...clients.map((client) => {
        const row = make("div", "client-row");
        row.append(make("span", "avatar", initials(client.name)));
        const main = make("div", "row-main");
        main.append(make("strong", "", client.name), make("small", "", client.phone || "Coordonnées non renseignées"));
        row.append(main, make("div", "row-date", `${client.count} ${client.count === 1 ? "demande" : "demandes"}`));
        return row;
      }));
    }

    function renderChart(items) {
      const today = new Date();
      const days = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + index);
        const key = localDate(date);
        return { key, label: new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(date), count: items.filter((item) => item.date === key).length };
      });
      const max = Math.max(1, ...days.map((day) => day.count));
      const total = days.reduce((sum, day) => sum + day.count, 0);
      $("week-total").textContent = String(total);
      $("week-chart-total").textContent = String(total);
      $("week-chart").replaceChildren(...days.map((day) => {
        const column = make("div", "chart-day");
        column.dataset.active = String(day.key === localDate());
        const track = make("span", "chart-bar-track");
        const bar = make("i", "chart-bar");
        bar.style.height = `${Math.max(3, day.count / max * 78)}px`;
        bar.title = `${day.count} ${day.count === 1 ? "demande" : "demandes"}`;
        track.append(bar);
        column.append(track, make("span", "", day.label));
        return column;
      }));
    }

    function render() {
      const all = readReservations();
      const query = getQuery();
      const filtered = all.filter((item) => matchesQuery(item, query));
      const today = localDate();
      const upcoming = sortedByAppointment(all.filter((item) => item.date >= today));
      const clients = new Set(all.map((item) => (item.phone || item.email || item.name).trim().toLocaleLowerCase("fr-FR")));
      $("upcoming-count").textContent = String(upcoming.length);
      $("upcoming-total").textContent = String(upcoming.length);
      $("client-total").textContent = String(clients.size);
      renderChart(all);

      const nextTarget = $("next-request");
      if (!upcoming.length) {
        setEmpty(nextTarget, "Aucune demande à venir enregistrée sur cet appareil.");
      } else {
        const next = upcoming[0];
        nextTarget.replaceChildren(
          make("div", "next-name", next.name),
          make("div", "next-service", next.service),
        );
        const meta = make("div", "next-meta");
        meta.append(make("span", "", dateTime(next)));
        if (next.phone) meta.append(make("span", "", next.phone));
        nextTarget.append(meta);
      }

      const recent = [...filtered].sort((a, b) => (b.createdAt || `${b.date} ${b.time}`).localeCompare(a.createdAt || `${a.date} ${a.time}`));
      const recentTarget = $("recent-list");
      if (!recent.length) setEmpty(recentTarget, query ? "Aucune demande ne correspond à cette recherche." : "Aucune demande n’est enregistrée pour le moment.");
      else recentTarget.replaceChildren(...recent.slice(0, 5).map(requestRow));
      renderServices(filtered, $("service-list"));
      renderServices(filtered, $("all-services"));

      $("history-count").textContent = `${filtered.length} ${filtered.length === 1 ? "demande" : "demandes"}`;
      const historyTarget = $("history-list");
      if (!recent.length) setEmpty(historyTarget, query ? "Aucune demande ne correspond à cette recherche." : "Aucune demande n’est enregistrée pour le moment.");
      else historyTarget.replaceChildren(...recent.map(requestRow));
      renderClients(filtered);
    }

    function showView() {
      const requested = location.hash.slice(1);
      const view = document.querySelector(`[data-view="${CSS.escape(requested)}"]`) ? requested : "accueil";
      $("overview-welcome").hidden = view !== "accueil";
      document.querySelectorAll("main [data-view]").forEach((section) => { section.hidden = section.dataset.view !== view; });
      document.querySelectorAll("[data-nav]").forEach((link) => {
        if (link.dataset.nav === view) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      document.title = `${({ accueil: "Vue d’ensemble", historique: "Demandes", clients: "Clients", equipe: "Équipe", services: "Prestations", aide: "Aide" })[view] || "Tableau de bord"} — Silké`;
    }

    $("search").addEventListener("input", render);
    $("upcoming-button").addEventListener("click", () => { location.hash = "historique"; });
    window.addEventListener("hashchange", showView);
    window.addEventListener("storage", (event) => { if (!event.key || event.key === STORAGE_KEY) render(); });
    showView();
    render();
  </script>
</body>
</html>
