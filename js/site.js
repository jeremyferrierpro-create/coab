/* COAB — Injection des informations du site (coordonnées, etc.).
   Source unique : config/site.php exposée via api/site.php.
   Remplace dans le DOM les occurrences du téléphone et de l'e-mail,
   puis met à jour les liens tel: et mailto:. Aucune donnée en dur. */
(() => {
  "use strict";

  const FALLBACK = {
    telephone_display: "06 50 77 46 27",
    telephone_e164: "+33650774627",
    email: "coab.ariege@gmail.com"
  };

  async function chargerConfig() {
    try {
      const res = await fetch("api/site.php", {
        headers: { Accept: "application/json" }
      });
      if (!res.ok) return FALLBACK;
      const json = await res.json();
      return {
        telephone_display:
          json?.association?.telephone_display || FALLBACK.telephone_display,
        telephone_e164:
          json?.association?.telephone_e164 || FALLBACK.telephone_e164,
        email: json?.association?.email || FALLBACK.email,
        json
      };
    } catch (_) {
      return FALLBACK;
    }
  }

  function remplacerTexte(racine, paires) {
    const walker = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("script, style, noscript")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const noeuds = [];
    let n;
    while ((n = walker.nextNode())) noeuds.push(n);

    noeuds.forEach((node) => {
      let texte = node.nodeValue;
      paires.forEach(([recherche, remplacement]) => {
        texte = texte.split(recherche).join(remplacement);
      });
      if (texte !== node.nodeValue) node.nodeValue = texte;
    });
  }

  async function chargerContenu() {
    try {
      const res = await fetch("api/contenu.php", {
        headers: { Accept: "application/json" }
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    }
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function appliquerTemoignages(contenu) {
    const track = document.querySelector("[data-testimonials-track]");
    if (!track) return;
    const temoignages = (contenu.temoignages || []).filter((t) => t.actif !== false);
    if (!temoignages.length) return;

    const carte = (t) => {
      const citations = (t.citations || []).slice(0, 3);
      const blocs = citations.map((c, i) => `
        <blockquote class="testimonial-card__quote${i > 0 ? " testimonial-card__quote--second" : ""}">
          « ${esc(c.texte)} »
        </blockquote>
        <p class="testimonial-card__author${i === 0 ? " testimonial-card__author--dark" : ""}">
          ${c.surligne ? `<span class="author-teal">${esc(c.auteur)}</span>` : `<strong>${esc(c.auteur)}</strong>`} — ${esc(c.role)}
        </p>`).join("");
      return `<article class="testimonial-card" data-testimonial-card>
        ${t.titre ? `<h4 class="testimonial-card__title">${esc(t.titre)}</h4>` : ""}
        ${t.meta ? `<p class="testimonial-card__meta">${esc(t.meta)}</p>` : ""}
        ${blocs}
      </article>`;
    };

    // Le carrousel fait tourner les enfants : on duplique si besoin pour
    // conserver une boucle fluide avec un seul témoignage.
    let cards = temoignages.map(carte).join("");
    if (temoignages.length === 1) cards += cards + cards;
    track.innerHTML = cards;
  }

  function appliquerPhotos(contenu) {
    (contenu.photos || []).forEach((p) => {
      const img = p.cle === "pourquoi"
        ? document.querySelector(".pourquoi__photo img")
        : document.querySelector(`[data-contenu-photo="${p.cle}"]`);
      if (!img || !p.src) return;
      img.src = p.src;
      if (p.alt) img.alt = p.alt;
    });
  }

  function appliquerVideos(contenu) {
    const videos = (contenu.videos || []).filter((v) => v.actif !== false && v.url);
    if (!videos.length) return;
    let section = document.getElementById("videos");
    if (!section) {
      section = document.createElement("section");
      section.id = "videos";
      section.className = "section-values";
      const temoins = document.getElementById("temoignages");
      if (temoins && temoins.nextElementSibling) {
        temoins.parentNode.insertBefore(section, temoins.nextElementSibling);
      } else {
        document.body.appendChild(section);
      }
    }
    section.innerHTML = `
      <div class="lavender-panel lavender-panel--values">
        <h3 class="teal-subtitle testimonials-heading">Ils en parlent en vidéo</h3>
        <div class="values-columns">
          ${videos.map((v) => `
            <article class="values-col">
              <h3>${esc(v.titre || "Vidéo")}</h3>
              <p><a class="btn btn--primary" href="${esc(v.url)}" target="_blank" rel="noopener">Voir la vidéo</a></p>
            </article>`).join("")}
        </div>
      </div>`;
  }

  function appliquerBandeau(contenu) {
    const b = contenu.bandeau || {};
    if (!b.titre && !b.texte) return;
    let el = document.querySelector("[data-contenu-bandeau]");
    if (!el) {
      el = document.createElement("div");
      el.setAttribute("data-contenu-bandeau", "");
      el.className = "contenu-bandeau";
      const main = document.querySelector("main") || document.body;
      main.insertBefore(el, main.firstChild);
    }
    el.innerHTML = `
      ${b.titre ? `<h2>${esc(b.titre)}</h2>` : ""}
      ${b.texte ? `<p>${esc(b.texte)}</p>` : ""}
      ${b.lien_url && b.lien_libelle ? `<p><a href="${esc(b.lien_url)}">${esc(b.lien_libelle)}</a></p>` : ""}`;
  }

  chargerConfig().then((cfg) => {
    window.COAB_SITE = cfg.json || null;

    remplacerTexte(document.body, [
      ["+33650774627", cfg.telephone_e164],
      ["06 50 77 46 27", cfg.telephone_display],
      ["coab.ariege@gmail.com", cfg.email]
    ]);

    document
      .querySelectorAll('a[href^="tel:"]')
      .forEach((a) => (a.href = "tel:" + cfg.telephone_e164));
    document
      .querySelectorAll('a[href^="mailto:"]')
      .forEach((a) => (a.href = "mailto:" + cfg.email));

    chargerContenu().then((contenu) => {
      if (!contenu) return;
      window.COAB_CONTENU = contenu;
      appliquerTemoignages(contenu);
      appliquerPhotos(contenu);
      appliquerVideos(contenu);
      appliquerBandeau(contenu);
    });
  });
})();
