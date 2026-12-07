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
  });
})();
