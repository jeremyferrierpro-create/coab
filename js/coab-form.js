/* ==========================================================================
   COAB — Module partagé des formulaires (accueillants, jeunes, prescripteurs)
   - Affichage conditionnel : [data-if-field][data-if-values]
   - Recherche de commune : [data-communes-picker] (API geo.api.gouv.fr)
   - Cases à cocher : maximum [data-max-check], exclusivité [data-exclusive]
   - Validation + envoi JSON vers api/soumettre.php (fetch + CSRF)
   ========================================================================== */
(() => {
  "use strict";

  const DEPT_ARIEGE = "09";

  /* ----------------------------------------------------------------------
     Utilitaires
     -------------------------------------------------------------------- */
  function norm(str) {
    return (str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function isInsideHidden(el) {
    return !!el.closest("[hidden], .is-condition-hidden");
  }

  function setError(form, key, msg) {
    const el =
      form.querySelector('[data-error-for="' + key + '"]') ||
      document.getElementById("error-" + key);
    if (el) el.textContent = msg || "";
  }

  function markInvalid(el, form, key, msg) {
    setError(form, key, msg);
    if (el && el.setAttribute) {
      if (el.type === "radio" || el.type === "checkbox") {
        const group = form.querySelectorAll(
          'input[name="' + el.name + '"]'
        );
        group.forEach((g) => g.setAttribute("aria-invalid", "true"));
      } else {
        el.setAttribute("aria-invalid", "true");
      }
    }
  }

  function clearInvalid(el, form, key) {
    setError(form, key, "");
    if (el) {
      if (el.setAttribute) {
        if (el.type === "radio" || el.type === "checkbox") {
          form
            .querySelectorAll('input[name="' + el.name + '"]')
            .forEach((g) => g.removeAttribute("aria-invalid"));
        } else {
          el.removeAttribute("aria-invalid");
        }
      }
    }
  }

  /* ----------------------------------------------------------------------
     1. Affichage conditionnel
     data-if-field="nomOuId" data-if-values="valeur1|valeur2|checked"
     - select / input texte : correspondance sur .value
     - radio : valeur de l'option cochée
     - checkbox : état coché ("checked" dans les valeurs) ou sa valeur
     -------------------------------------------------------------------- */
  function sourceValue(form, fieldKey) {
    const byName = form.querySelectorAll('[name="' + fieldKey + '"]');
    const byId = document.getElementById(fieldKey);
    const controls = [];
    const seen = new Set();
    [...byName, ...(byId ? [byId] : [])].forEach((c) => {
      if (!seen.has(c)) {
        seen.add(c);
        controls.push(c);
      }
    });
    if (!controls.length) return null;

    const first = controls[0];
    if (first.type === "radio") {
      const checked = controls.find((c) => c.checked);
      return checked ? checked.value : "";
    }
    if (first.type === "checkbox") {
      // Groupe de cases : on retourne toutes les valeurs cochées
      return controls.filter((c) => c.checked).map((c) => c.value || "checked");
    }
    return first.value || "";
  }

  function conditionMatch(current, values) {
    if (Array.isArray(current)) {
      return values.some((v) => current.includes(v));
    }
    return values.includes(current);
  }

  function syncConditions(form) {
    form.querySelectorAll("[data-if-field]").forEach((el) => {
      const field = el.getAttribute("data-if-field");
      const values = (el.getAttribute("data-if-values") || "")
        .split("|")
        .map((v) => v.trim())
        .filter(Boolean);
      const current = sourceValue(form, field);
      const match = conditionMatch(current, values);
      el.hidden = !match;
      el.classList.toggle("is-condition-hidden", !match);
    });
    if (typeof window.coabRefreshSteps === "function") {
      window.coabRefreshSteps();
    }
  }

  /* ----------------------------------------------------------------------
     2. Cases à cocher : maximum et exclusivité
     -------------------------------------------------------------------- */
  function bindCheckboxRules(form) {
    // Maximum d'options cochables dans un groupe
    form.querySelectorAll("[data-max-check]").forEach((group) => {
      const max = parseInt(group.getAttribute("data-max-check"), 10);
      const boxes = () =>
        Array.from(group.querySelectorAll('input[type="checkbox"]'));
      const hint = group.querySelector("[data-max-hint]");

      const update = () => {
        const checkedCount = boxes().filter((b) => b.checked).length;
        if (hint) {
          hint.textContent =
            "Vous pouvez en choisir " +
            max +
            " maximum (" +
            checkedCount +
            " / " +
            max +
            " sélectionné" +
            (checkedCount > 1 ? "s" : "") +
            ")";
        }
        boxes().forEach((b) => {
          if (!b.checked && checkedCount >= max) {
            b.disabled = true;
            b.closest(".choice-card")?.classList.add("is-disabled");
          } else {
            b.disabled = false;
            b.closest(".choice-card")?.classList.remove("is-disabled");
          }
        });
      };

      group.addEventListener("change", (e) => {
        if (e.target.type !== "checkbox") return;
        const checkedCount = boxes().filter((b) => b.checked).length;
        if (checkedCount > max) {
          e.target.checked = false;
        }
        update();
      });
      update();
    });

    // Option exclusive (« Aucun », « Indifférent »…) : cocher l'exclut les
    // autres du même name, et inversement.
    form.querySelectorAll('input[type="checkbox"][data-exclusive]').forEach((box) => {
      box.addEventListener("change", () => {
        if (!box.checked) return;
        form
          .querySelectorAll('input[type="checkbox"][name="' + box.name + '"]')
          .forEach((other) => {
            if (other !== box) other.checked = false;
          });
      });
    });
    form
      .querySelectorAll('input[type="checkbox"]:not([data-exclusive])')
      .forEach((box) => {
        box.addEventListener("change", () => {
          if (!box.checked) return;
          const exclusive = form.querySelector(
            'input[type="checkbox"][name="' + box.name + '"][data-exclusive]'
          );
          if (exclusive) exclusive.checked = false;
        });
      });
  }

  /* ----------------------------------------------------------------------
     3. Recherche de commune (geo.api.gouv.fr)
     data-source="ariege" : liste des communes du département 09 (chargée
     une fois) ; data-source="france" : recherche nationale.
     -------------------------------------------------------------------- */
  const communeCache = {};

  async function getAriegeCommunes() {
    if (!communeCache.ariege) {
      const res = await fetch(
        "https://geo.api.gouv.fr/departements/" +
          DEPT_ARIEGE +
          "/communes?fields=nom,codesPostaux&format=json"
      );
      if (!res.ok) throw new Error("API communes indisponible");
      communeCache.ariege = await res.json();
    }
    return communeCache.ariege;
  }

  async function searchCommunes(query, source) {
    const q = norm(query);
    if (source === "ariege") {
      const all = await getAriegeCommunes();
      return all
        .filter((c) => norm(c.nom).includes(q))
        .slice(0, 8);
    }
    const url =
      "https://geo.api.gouv.fr/communes?nom=" +
      encodeURIComponent(query) +
      "&fields=nom,codesPostaux,departement&limit=8";
    const res = await fetch(url);
    if (!res.ok) return [];
    const list = await res.json();
    return list.map((c) => ({
      nom: c.nom + (c.departement ? " (" + c.departement.code + ")" : ""),
      codesPostaux: c.codesPostaux || []
    }));
  }

  function bindCommunePickers(form) {
    form.querySelectorAll("[data-communes-picker]").forEach((picker) => {
      const input = picker.querySelector(".commune-search");
      const addBtn = picker.querySelector(".communes-picker__add-btn");
      const list = picker.querySelector(".selected-communes");
      const hidden = picker.querySelector('input[type="hidden"]');
      const suggestions = picker.querySelector(".commune-suggestions");
      const source = picker.getAttribute("data-source") || "ariege";
      if (!input || !list || !hidden) return;

      const selected = new Set();
      let debounce = null;
      let activeIndex = -1;

      function render() {
        list.innerHTML = "";
        selected.forEach((city) => {
          const li = document.createElement("li");
          li.className = "selected-commune-pill";
          const label = document.createElement("span");
          label.textContent = city;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("aria-label", "Retirer " + city);
          btn.textContent = "×";
          btn.addEventListener("click", () => {
            selected.delete(city);
            render();
          });
          li.append(label, btn);
          list.appendChild(li);
        });
        hidden.value = Array.from(selected).join(", ");
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
      }

      function addCommune(raw) {
        const clean = (raw || "").trim();
        if (!clean) return;
        // Si la suggestion affiche « Nom (dept) », on garde le nom complet
        // saisi par l'utilisateur pour la France.
        selected.add(clean);
        input.value = "";
        hideSuggestions();
        render();
      }

      function hideSuggestions() {
        if (suggestions) {
          suggestions.hidden = true;
          suggestions.innerHTML = "";
        }
        activeIndex = -1;
      }

      async function showSuggestions() {
        const q = input.value.trim();
        if (q.length < 2 || !suggestions) {
          hideSuggestions();
          return;
        }
        try {
          const results = await searchCommunes(q, source);
          suggestions.innerHTML = "";
          if (!results.length) {
            hideSuggestions();
            return;
          }
          results.forEach((c, i) => {
            const li = document.createElement("li");
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "commune-suggestion";
            btn.setAttribute("role", "option");
            const name = document.createElement("span");
            name.textContent = c.nom;
            btn.appendChild(name);
            if (c.codesPostaux && c.codesPostaux.length) {
              const cp = document.createElement("span");
              cp.className = "commune-suggestion__cp";
              cp.textContent = " — " + c.codesPostaux.slice(0, 2).join(" / ");
              btn.appendChild(cp);
            }
            btn.addEventListener("mousedown", (e) => {
              e.preventDefault();
              addCommune(c.nom);
            });
            li.appendChild(btn);
            suggestions.appendChild(li);
          });
          suggestions.hidden = false;
        } catch (_) {
          hideSuggestions();
        }
      }

      input.addEventListener("input", () => {
        clearTimeout(debounce);
        debounce = setTimeout(showSuggestions, 250);
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const first = suggestions?.querySelector(".commune-suggestion");
          if (first && !suggestions.hidden) {
            first.dispatchEvent(new MouseEvent("mousedown"));
          } else {
            addCommune(input.value);
          }
        } else if (e.key === "Escape") {
          hideSuggestions();
        }
      });
      input.addEventListener("blur", () => {
        setTimeout(hideSuggestions, 150);
      });
      if (addBtn) {
        addBtn.addEventListener("click", () => addCommune(input.value));
      }
      render();
    });
  }

  /* ----------------------------------------------------------------------
     4. Collecte des données + envoi
     -------------------------------------------------------------------- */
  function collectData(form) {
    const data = {};
    // Nombre de cases à cocher par name : une seule case = valeur simple,
    // plusieurs = tableau.
    const checkboxCounts = {};
    form
      .querySelectorAll('input[type="checkbox"][name]')
      .forEach((c) => {
        checkboxCounts[c.name] = (checkboxCounts[c.name] || 0) + 1;
      });

    const controls = form.querySelectorAll("input, select, textarea");
    controls.forEach((el) => {
      const name = el.name;
      if (!name || el.disabled) return;
      if (isInsideHidden(el)) return;
      if (["submit", "button", "file"].includes(el.type)) {
        if (el.type === "file" && el.files && el.files.length) {
          data[name + "_nom_fichier"] = el.files[0].name;
        }
        return;
      }
      if (el.type === "checkbox") {
        if (!el.checked) return;
        if (checkboxCounts[name] > 1) {
          if (data[name] === undefined) data[name] = [];
          data[name].push(el.value);
        } else {
          data[name] = el.value;
        }
        return;
      }
      if (el.type === "radio") {
        if (el.checked) data[name] = el.value;
        return;
      }
      data[name] = el.value;
    });
    return data;
  }

  async function getCsrfToken() {
    try {
      const res = await fetch("api/token.php", {
        credentials: "same-origin",
        headers: { Accept: "application/json" }
      });
      if (!res.ok) return null;
      const json = await res.json();
      return json.token || null;
    } catch (_) {
      return null;
    }
  }

  function validate(form) {
    let firstInvalid = null;
    let valid = true;

    // Contrôles HTML classiques
    form
      .querySelectorAll("input[required], select[required], textarea[required]")
      .forEach((el) => {
        if (isInsideHidden(el)) return;
        if (["file", "submit", "button"].includes(el.type)) return;
        const key = el.id || el.name;
        let ok = true;
        if (el.type === "hidden") {
          // Champs porteurs (ex. communes sélectionnées)
          ok = el.value.trim() !== "";
        } else if (el.type === "checkbox") {
          ok = el.checked;
        } else if (el.type === "radio") {
          ok = !!form.querySelector(
            'input[type="radio"][name="' + el.name + '"]:checked'
          );
        } else {
          ok = el.value.trim() !== "" && el.checkValidity();
        }
        if (ok) {
          clearInvalid(el, form, key);
        } else {
          valid = false;
          markInvalid(el, form, key, "Ce champ est obligatoire.");
          if (!firstInvalid) firstInvalid = el;
        }
      });

    // Groupes de choix (radio / checkboxes) déclarés requis
    form.querySelectorAll("[data-required-group]").forEach((group) => {
      const key = group.getAttribute("data-required-group");
      if (isInsideHidden(group, form)) return;
      const controls = Array.from(
        group.querySelectorAll('input[type="checkbox"], input[type="radio"]')
      ).filter((c) => !isInsideHidden(c));
      const ok = controls.some((c) => c.checked);
      if (ok) {
        clearInvalid(controls[0], form, key);
      } else {
        valid = false;
        setError(form, key, "Veuillez faire au moins un choix.");
        controls.forEach((c) => c.setAttribute("aria-invalid", "true"));
        if (!firstInvalid) firstInvalid = group;
      }
    });

    if (!valid) {
      const target = firstInvalid;
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        if (target.focus) target.focus({ preventScroll: true });
      }
    }
    return valid;
  }

  function bindSubmit(form) {
    const submitBtn = form.querySelector('[type="submit"]');
    const errorBox = document.getElementById("form-submit-error");
    const confirmation = document.getElementById("form-confirmation");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorBox) errorBox.hidden = true;

      if (!validate(form)) return;

      const payload = {
        type: form.getAttribute("data-type") || "",
        fields: collectData(form),
        submitted_at: new Date().toISOString()
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.originalLabel = submitBtn.innerHTML;
        submitBtn.textContent = "Envoi en cours…";
      }

      try {
        const token = await getCsrfToken();
        const headers = {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest"
        };
        if (token) headers["X-CSRF-Token"] = token;

        const res = await fetch(
          form.getAttribute("data-endpoint") || "api/soumettre.php",
          {
            method: "POST",
            credentials: "same-origin",
            headers,
            body: JSON.stringify(payload)
          }
        );
        const json = await res.json().catch(() => ({}));

        if (res.ok && json.ok) {
          form.hidden = true;
          if (confirmation) {
            confirmation.hidden = false;
            confirmation.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          return;
        }
        throw new Error(json.error || "Erreur serveur (" + res.status + ").");
      } catch (err) {
        if (errorBox) {
          errorBox.textContent =
            "L'envoi a échoué : " +
            (err && err.message ? err.message : "erreur réseau") +
            " Réessayez ou appelez le " +
            ((window.COAB_SITE &&
              window.COAB_SITE.association &&
              window.COAB_SITE.association.telephone_display) ||
              "06 50 77 46 27") +
            ".";
          errorBox.hidden = false;
          errorBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          if (submitBtn.dataset.originalLabel) {
            submitBtn.innerHTML = submitBtn.dataset.originalLabel;
          }
        }
      }
    });
  }

  /* ----------------------------------------------------------------------
     Initialisation
     -------------------------------------------------------------------- */
  document.querySelectorAll("form[data-coab-form]").forEach((form) => {
    syncConditions(form);
    form.addEventListener("input", () => syncConditions(form));
    form.addEventListener("change", () => syncConditions(form));
    bindCheckboxRules(form);
    bindCommunePickers(form);
    bindSubmit(form);
  });
})();
