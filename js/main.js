(() => {
  "use strict";

  const root = document.documentElement;
  const FONT_MIN = 0.85;
  const FONT_MAX = 1.3;
  const FONT_STEP = 0.1;
  const STORAGE_SCALE = "coab_font_scale";
  const STORAGE_CONTRAST = "coab_high_contrast";

  /* ------------------------------------------------------------------------
     1. Barre d'accessibilité (taille du texte + contraste élevé)
     ------------------------------------------------------------------------ */
  let fontScale = 1;
  const fontButtons = document.querySelectorAll("[data-font-action]");
  const contrastBtn = document.querySelector("[data-contrast-toggle]");

  function applyFontScale(scale) {
    fontScale = Math.min(FONT_MAX, Math.max(FONT_MIN, Math.round(scale * 100) / 100));
    root.style.setProperty("--font-scale", String(fontScale));

    fontButtons.forEach((btn) => {
      const action = btn.getAttribute("data-font-action");
      const isActive =
        (action === "reset" && fontScale === 1) ||
        (action === "decrease" && fontScale < 1) ||
        (action === "increase" && fontScale > 1);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem(STORAGE_SCALE, String(fontScale));
    } catch (_) {
      /* Ignore storage restrictions */
    }
  }

  function applyContrast(enabled) {
    if (enabled) {
      root.setAttribute("data-contrast", "high");
    } else {
      root.removeAttribute("data-contrast");
    }
    if (contrastBtn) {
      contrastBtn.setAttribute("aria-pressed", String(enabled));
    }
    try {
      localStorage.setItem(STORAGE_CONTRAST, enabled ? "1" : "0");
    } catch (_) {
      /* Ignore storage restrictions */
    }
  }

  try {
    const savedScale = parseFloat(localStorage.getItem(STORAGE_SCALE) || "1");
    if (!Number.isNaN(savedScale) && savedScale !== 1) {
      applyFontScale(savedScale);
    }
    if (localStorage.getItem(STORAGE_CONTRAST) === "1") {
      applyContrast(true);
    }
  } catch (_) {
    /* Ignore storage restrictions */
  }

  fontButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-font-action");
      if (action === "decrease") applyFontScale(fontScale - FONT_STEP);
      else if (action === "increase") applyFontScale(fontScale + FONT_STEP);
      else applyFontScale(1);
    });
  });

  if (contrastBtn) {
    contrastBtn.addEventListener("click", () => {
      const active = root.getAttribute("data-contrast") === "high";
      applyContrast(!active);
    });
  }

  /* ------------------------------------------------------------------------
     2. Accordéon FAQ (+ / −)
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const icon = item.querySelector(".faq-item__icon");
    item.addEventListener("toggle", () => {
      if (icon) {
        icon.textContent = item.open ? "−" : "+";
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Carrousel Témoignages (boutons ← / →)
     ------------------------------------------------------------------------ */
  const track = document.querySelector("[data-testimonials-track]");
  const prevBtn = document.querySelector("[data-carousel-prev]");
  const nextBtn = document.querySelector("[data-carousel-next]");

  if (track && prevBtn && nextBtn) {
    const rotateCards = (direction) => {
      const cards = Array.from(track.children);
      if (cards.length < 2) return;
      if (direction === "next") {
        track.appendChild(cards[0]);
      } else {
        track.insertBefore(cards[cards.length - 1], cards[0]);
      }
    };

    prevBtn.addEventListener("click", () => rotateCards("prev"));
    nextBtn.addEventListener("click", () => rotateCards("next"));
  }

  /* ------------------------------------------------------------------------
     4. Modale accessible (Contact par profil, Proposer ma ville)
     ------------------------------------------------------------------------ */
  const dialog = document.getElementById("coab-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");
  let lastTrigger = null;

  const MODAL_CONFIGS = {
    jeune: {
      title: "Je cherche un logement",
      intro: "Vous avez entre 18 et 30 ans et cherchez une chambre solidaire en Ariège ? Contactez Coab au 06 50 77 46 27 ou laissez vos coordonnées ci-dessous.",
      placeholderMsg: "Précisez votre situation (études, emploi, secteur recherché en Ariège)…"
    },
    accueillant: {
      title: "J’ai une chambre libre",
      intro: "Vous disposez d'une chambre libre en Ariège et souhaitez accueillir un·e jeune ? L'équipe Coab vous accompagne à chaque étape.",
      placeholderMsg: "Indiquez votre commune et vos disponibilités pour un premier échange…"
    },
    prescripteur: {
      title: "Je suis prescripteur",
      intro: "Vous représentez un service social, une mission locale ou un établissement ? Orientez une personne vers Coab en précisant votre structure.",
      placeholderMsg: "Nom de votre structure et précisions sur l'orientation…"
    },
    ville: {
      title: "Proposer ma ville en Ariège",
      intro: "Coab peut accompagner des projets de cohabitation partout en Ariège. Indiquez-nous votre commune !",
      placeholderMsg: "Nom de votre commune en Ariège et votre besoin (accueillir ou chercher un logement)…"
    }
  };

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function openContactModal(roleKey) {
    const cfg = MODAL_CONFIGS[roleKey] || MODAL_CONFIGS.accueillant;
    if (!dialog || !dialogTitle || !dialogBody) return;

    dialogTitle.textContent = cfg.title;
    clearNode(dialogBody);

    const p = document.createElement("p");
    p.textContent = cfg.intro;
    dialogBody.appendChild(p);

    const form = document.createElement("form");
    form.className = "coab-dialog__form";

    const nameField = document.createElement("div");
    nameField.className = "coab-dialog__field";
    const nameLabel = document.createElement("label");
    nameLabel.setAttribute("for", "coab-name");
    nameLabel.textContent = "Nom et prénom";
    const nameInput = document.createElement("input");
    nameInput.id = "coab-name";
    nameInput.type = "text";
    nameInput.required = true;
    nameInput.autocomplete = "name";
    nameField.append(nameLabel, nameInput);

    const contactField = document.createElement("div");
    contactField.className = "coab-dialog__field";
    const contactLabel = document.createElement("label");
    contactLabel.setAttribute("for", "coab-contact");
    contactLabel.textContent = "Téléphone ou e-mail";
    const contactInput = document.createElement("input");
    contactInput.id = "coab-contact";
    contactInput.type = "text";
    contactInput.required = true;
    contactField.append(contactLabel, contactInput);

    const msgField = document.createElement("div");
    msgField.className = "coab-dialog__field";
    const msgLabel = document.createElement("label");
    msgLabel.setAttribute("for", "coab-msg");
    msgLabel.textContent = "Votre message";
    const msgArea = document.createElement("textarea");
    msgArea.id = "coab-msg";
    msgArea.rows = 3;
    msgArea.placeholder = cfg.placeholderMsg;
    msgField.append(msgLabel, msgArea);

    const consentField = document.createElement("div");
    consentField.className = "coab-dialog__field";
    const consentLabel = document.createElement("label");
    consentLabel.setAttribute("for", "coab-consent");
    consentLabel.textContent =
      "J'accepte que COAB utilise ces informations pour me recontacter.";
    const consentInput = document.createElement("input");
    consentInput.type = "checkbox";
    consentInput.id = "coab-consent";
    consentInput.required = true;
    consentField.append(consentLabel, consentInput);

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "coab-dialog__submit";
    submit.textContent = "Envoyer ma demande";

    const status = document.createElement("p");
    status.className = "coab-dialog__status";
    status.hidden = true;
    status.setAttribute("role", "status");

    form.append(nameField, contactField, msgField, consentField, submit, status);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!consentInput.checked) {
        status.textContent =
          "Merci de cocher la case d'accord pour envoyer votre message.";
        status.hidden = false;
        return;
      }
      submit.disabled = true;
      submit.textContent = "Envoi en cours…";
      try {
        const tokenRes = await fetch("api/token.php", {
          credentials: "same-origin",
          headers: { Accept: "application/json" }
        });
        const { token } = await tokenRes.json();
        const res = await fetch("api/soumettre.php", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-Requested-With": "XMLHttpRequest",
            "X-CSRF-Token": token || ""
          },
          body: JSON.stringify({
            type: "contact",
            fields: {
              nom: nameInput.value.trim(),
              contact: contactInput.value.trim(),
              message: msgArea.value.trim(),
              consentement_rgpd: consentInput.checked ? "on" : ""
            },
            submitted_at: new Date().toISOString(),
            source: roleKey
          })
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.ok) throw new Error(json.error || "erreur");
        status.textContent =
          "Merci ! Votre message a bien été envoyé. COAB vous recontacte rapidement.";
      } catch (_) {
        status.textContent =
          "L'envoi a échoué. Appelez le 06 50 77 46 27 ou écrivez à coab.ariege@gmail.com.";
      }
      status.hidden = false;
      submit.disabled = false;
      submit.textContent = "Envoyer ma demande";
    });

    dialogBody.appendChild(form);
    dialog.showModal();
  }

  document.querySelectorAll("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      lastTrigger = el;
      openContactModal(el.getAttribute("data-open-modal"));
    });
  });

  if (dialog) {
    const closeBtn = dialog.querySelector("[data-close-dialog]");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => dialog.close());
    }
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    });
  }
})();
