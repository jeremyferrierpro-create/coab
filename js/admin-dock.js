(() => {
  "use strict";

  // Référentiel des modules (équivalent de la table SQL `modules`)
  const ALL_MODULES = [
    {
      id: "binomes",
      title: "Binômes",
      icon: "🤝",
      theme: "violet",
      badge: "12",
      desc: "Appariements jeune + accueillant·e, contrats CIS/HTH/CTS et participations.",
      scopeByRole: {
        admin: "Tous les binômes Ariège (12)",
        benevole: "Mes binômes suivis (3)"
      },
      render: (role) => `
        <div class="coab-callout">
          <strong>Périmètre affiché (${role === "admin" ? "100 % Coordination" : "Secteur Foix / Varilhes"}) :</strong>
          suivi des cohabitations actives, dispositifs (CIS, HTH, CTS) et dates de prochaine visite.
        </div>
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Binôme (Jeune + Accueillant·e)</th>
                <th>Commune &amp; Dispositif</th>
                <th>Bénévole référent</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="admin-cell-main">Léa B. + Mme Jeanne R.</span><span class="admin-cell-sub">Formule solidaire</span></td>
                <td>Foix · <strong>CIS</strong></td>
                <td>Marc Dupuy</td>
                <td><span class="status-pill status-pill--actif">Actif</span></td>
              </tr>
              ${role === "admin" ? `
              <tr>
                <td><span class="admin-cell-main">Yanis K. + M. Henri T.</span><span class="admin-cell-sub">Formule conviviale</span></td>
                <td>Pamiers · <strong>HTH</strong></td>
                <td>Claire Martin</td>
                <td><span class="status-pill status-pill--rencontre">En rencontre</span></td>
              </tr>` : ""}
            </tbody>
          </table>
        </div>`
    },
    {
      id: "beneficiaires",
      title: "Bénéficiaires",
      icon: "👥",
      theme: "coral",
      badge: "4",
      desc: "Dossiers jeunes (18–30 ans / orientés) et accueillant·es proposant une chambre.",
      scopeByRole: {
        admin: "Tous les dossiers candidats & accueillant·es",
        prescripteur: "Uniquement mes orientations (Département 09)"
      },
      render: (role) => `
        <div class="coab-callout">
          ${role === "prescripteur"
            ? "<strong>Vue Prescripteur :</strong> vous visualisez uniquement l'avancement des personnes que vous avez orientées vers COAB (sans accès aux notes internes de médiation)."
            : "<strong>Vue Coordination :</strong> accès intégral aux fiches candidats jeunes, accueillant·es et orientations prescripteurs."}
        </div>
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Profil</th>
                <th>Identité</th>
                <th>Commune</th>
                <th>Avancement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Jeune orienté CTS</td>
                <td><span class="admin-cell-main">Camille D. (23 ans)</span><span class="admin-cell-sub">Orienté par S. Laurent</span></td>
                <td>Foix</td>
                <td><span class="status-pill status-pill--attente">À apparier</span></td>
              </tr>
              ${role === "admin" ? `
              <tr>
                <td>Accueillante</td>
                <td><span class="admin-cell-main">Mme Simone M. (76 ans)</span><span class="admin-cell-sub">Maison avec jardin · 1 chambre</span></td>
                <td>Pamiers</td>
                <td><span class="status-pill status-pill--actif">Visite validée</span></td>
              </tr>` : ""}
            </tbody>
          </table>
        </div>`
    },
    {
      id: "suivi-terrain",
      title: "Suivi 7 étapes",
      icon: "📋",
      theme: "teal",
      badge: "3",
      desc: "Visite senior, entretien jeune, rencontre, état des lieux, visite mensuelle, bilan Macif.",
      scopeByRole: {
        admin: "Toutes les fiches terrain",
        benevole: "Fiches de mes binômes"
      },
      render: () => `
        <div class="field-grid">
          <div class="field-group">
            <label class="field-label" for="dock-step-select">Étape du parcours COAB</label>
            <select id="dock-step-select" class="field-select">
              <option>1. Premier contact — Visite à domicile senior</option>
              <option>2. Entretien préalable avec le jeune</option>
              <option>3. Rencontre de présentation jeune–senior</option>
              <option>4. Signature, installation &amp; état des lieux</option>
              <option selected>5. Visite de suivi mensuelle</option>
              <option>6. Mesure de satisfaction semestrielle (Fondation Macif)</option>
              <option>7. Médiation &amp; fin de cohabitation</option>
            </select>
          </div>
          <div class="field-group">
            <label class="field-label" for="dock-step-binome">Binôme concerné</label>
            <select id="dock-step-binome" class="field-select">
              <option>Léa B. + Mme Jeanne R. (Foix)</option>
            </select>
          </div>
        </div>
        <p class="coab-callout">Formulaire terrain prêt pour saisie rapide sur tablette ou ordinateur lors des visites.</p>`
    },
    {
      id: "journal",
      title: "Journal",
      icon: "🗒️",
      theme: "teal",
      badge: "",
      desc: "Historique chronologique des visites mensuelles, appels et médiations.",
      scopeByRole: {
        admin: "Journal complet de l'association",
        benevole: "Journal de mes binômes"
      },
      render: () => `
        <ul class="admin-journal-list">
          <li class="admin-journal-item">
            <div class="admin-journal-item__head">
              <span class="admin-journal-item__title">Visite de suivi mensuelle — Léa B. &amp; Mme Jeanne R.</span>
              <span class="admin-journal-item__meta">Marc Dupuy · Foix</span>
            </div>
            <p class="admin-journal-item__note">Très bonne entente au quotidien, présence régulière le soir et petits services conformes à la convention.</p>
          </li>
        </ul>`
    },
    {
      id: "benevoles",
      title: "Bénévoles",
      icon: "🧭",
      theme: "violet",
      badge: "",
      desc: "Réseau des bénévoles référents en Ariège, secteurs géographiques et disponibilité.",
      scopeByRole: { admin: "Gestion exclusive Administration" },
      render: () => `
        <p class="coab-callout"><strong>Module réservé à l'Administrateur :</strong> affectation des secteurs (Foix, Pamiers, Mirepoix, Saint-Girons) et répartition de la charge de suivi.</p>`
    },
    {
      id: "parametres",
      title: "Rôles & Export",
      icon: "⚙️",
      theme: "coral",
      badge: "",
      desc: "Matrice des permissions par rôle, bilans Fondation Macif et sauvegarde JSON/SQL.",
      scopeByRole: { admin: "Configuration système COAB" },
      render: () => `
        <div class="coab-callout">
          <strong>Matrice active des bureaux :</strong><br>
          • <strong>Administrateur</strong> : 6/6 modules (100 % des applications)<br>
          • <strong>Bénévole référent</strong> : 3/6 modules (Binômes, Suivi 7 étapes, Journal)<br>
          • <strong>Prescripteur</strong> : 2/6 modules (Bénéficiaires, Nouvelle orientation)
        </div>`
    }
  ];

  // Définition des profils utilisateurs (table `roles` + `role_module`)
  const ROLES_CONFIG = {
    admin: {
      userName: "Claire Martin",
      roleLabel: "Administrateur (100 %)",
      subtitle: "Session Administrateur — Accès complet aux 6 applications COAB",
      allowedModules: ["binomes", "beneficiaires", "suivi-terrain", "journal", "benevoles", "parametres"]
    },
    benevole: {
      userName: "Marc Dupuy",
      roleLabel: "Bénévole référent",
      subtitle: "Session Bénévole — Bureau dédié au suivi de vos binômes (3 applications)",
      allowedModules: ["binomes", "suivi-terrain", "journal"]
    },
    prescripteur: {
      userName: "Sophie Laurent",
      roleLabel: "Prescripteur 09",
      subtitle: "Session Prescripteur — Suivi de vos orientations (1 application)",
      allowedModules: ["beneficiaires"]
    }
  };

  let currentRole = null;
  let activeModuleId = null;
  const openModules = new Set();

  const loginScreen = document.getElementById("admin-login-screen");
  const desktopScreen = document.getElementById("admin-desktop");
  const appsGrid = document.getElementById("desktop-apps-grid");
  const dockEl = document.getElementById("coab-dock");
  const windowEl = document.getElementById("desktop-window");
  const windowTitle = document.getElementById("window-title");
  const windowIcon = document.getElementById("window-icon");
  const windowScope = document.getElementById("window-role-scope");
  const windowBody = document.getElementById("window-body");

  function getAllowedModules(roleKey) {
    const allowedIds = ROLES_CONFIG[roleKey].allowedModules;
    return ALL_MODULES.filter((mod) => allowedIds.includes(mod.id));
  }

  function openModule(moduleId) {
    const mod = ALL_MODULES.find((m) => m.id === moduleId);
    if (!mod || !currentRole) return;

    activeModuleId = moduleId;
    openModules.add(moduleId);

    windowIcon.textContent = mod.icon;
    windowTitle.textContent = mod.title;
    windowScope.textContent = mod.scopeByRole[currentRole] || "";
    windowBody.innerHTML = mod.render(currentRole);

    appsGrid.hidden = true;
    windowEl.hidden = false;
    renderDock();
  }

  function showDesktopGrid() {
    activeModuleId = null;
    windowEl.hidden = true;
    windowEl.classList.remove("is-maximized");
    appsGrid.hidden = false;
    renderDock();
  }

  function closeModule(moduleId) {
    openModules.delete(moduleId);
    if (activeModuleId === moduleId) {
      showDesktopGrid();
    } else {
      renderDock();
    }
  }

  function renderDesktopGrid() {
    const modules = getAllowedModules(currentRole);
    appsGrid.innerHTML = modules.map((mod) => `
      <button type="button" class="desktop-app-tile desktop-app-tile--${mod.theme}" data-launch-module="${mod.id}">
        ${mod.badge ? `<span class="desktop-app-tile__badge">${mod.badge}</span>` : ""}
        <span class="desktop-app-tile__icon" aria-hidden="true">${mod.icon}</span>
        <span class="desktop-app-tile__title">${mod.title}</span>
        <span class="desktop-app-tile__desc">${mod.desc}</span>
      </button>
    `).join("");
  }

  function renderDock() {
    const modules = getAllowedModules(currentRole);
    const homeBtn = `
      <button type="button" class="dock-item ${activeModuleId === null ? "is-active" : ""}" data-dock-home="true" title="Afficher le bureau">
        <span class="dock-item__icon" aria-hidden="true">🏠</span>
        <span class="dock-item__label">Bureau</span>
        <span class="dock-item__dot" aria-hidden="true"></span>
      </button>
      <span class="dock-separator" aria-hidden="true"></span>
    `;

    const appBtns = modules.map((mod) => `
      <button type="button"
        class="dock-item dock-item--${mod.theme} ${activeModuleId === mod.id ? "is-active" : ""} ${openModules.has(mod.id) ? "is-open" : ""}"
        data-launch-module="${mod.id}"
        title="${mod.title}">
        <span class="dock-item__icon" aria-hidden="true">${mod.icon}</span>
        <span class="dock-item__label">${mod.title}</span>
        <span class="dock-item__dot" aria-hidden="true"></span>
      </button>
    `).join("");

    dockEl.innerHTML = homeBtn + appBtns;
  }

  function startSession(roleKey) {
    const cfg = ROLES_CONFIG[roleKey];
    if (!cfg) return;

    currentRole = roleKey;
    openModules.clear();
    activeModuleId = null;

    document.getElementById("admin-user-name").textContent = cfg.userName;
    document.getElementById("admin-user-role-tag").textContent = cfg.roleLabel;
    document.getElementById("desktop-role-info").textContent = cfg.subtitle;

    document.getElementById("admin-user-pill").hidden = false;
    document.getElementById("btn-admin-logout").hidden = false;
    loginScreen.hidden = true;
    desktopScreen.hidden = false;

    renderDesktopGrid();
    showDesktopGrid();
  }

  function logoutSession() {
    currentRole = null;
    openModules.clear();
    activeModuleId = null;
    document.getElementById("admin-user-pill").hidden = true;
    document.getElementById("btn-admin-logout").hidden = true;
    desktopScreen.hidden = true;
    loginScreen.hidden = false;
  }

  // Événements
  document.addEventListener("click", (event) => {
    const roleBtn = event.target.closest("[data-demo-role]");
    if (roleBtn) {
      startSession(roleBtn.dataset.demoRole);
      return;
    }

    const launchBtn = event.target.closest("[data-launch-module]");
    if (launchBtn) {
      openModule(launchBtn.dataset.launchModule);
      return;
    }

    if (event.target.closest("[data-dock-home]")) {
      showDesktopGrid();
    }
  });

  document.getElementById("btn-admin-logout")?.addEventListener("click", logoutSession);
  document.getElementById("btn-win-back-desktop")?.addEventListener("click", showDesktopGrid);
  document.getElementById("btn-win-minimize")?.addEventListener("click", showDesktopGrid);
  document.getElementById("btn-win-close")?.addEventListener("click", () => {
    if (activeModuleId) closeModule(activeModuleId);
  });
  document.getElementById("btn-win-maximize")?.addEventListener("click", () => {
    windowEl.classList.toggle("is-maximized");
  });

  // Horloge barre supérieure
  const clockEl = document.getElementById("os-clock");
  if (clockEl) {
    const updateClock = () => {
      clockEl.textContent = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    };
    updateClock();
    setInterval(updateClock, 30000);
  }
})();