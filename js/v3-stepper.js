/* Navigation step-by-step des formulaires COAB.
   Fonctionne pour N étapes : les fieldsets [id^="etape-"] sont affichés un par
   un, les fieldsets marqués [hidden] (conditions non remplies) et leurs
   boutons d'étape sont ignorés. */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form[data-coab-form]");
  if (!form) return;

  // Les fieldsets sont dans le formulaire, les boutons d'étape dans la nav
  // au-dessus (hors <form>) : on cherche les deux dans le document.
  const steps = Array.from(document.querySelectorAll("fieldset[id^='etape-']"));
  if (!steps.length) return;

  const stepperButtons = Array.from(document.querySelectorAll("[data-step-target]"));

  function isAvailable(fieldset) {
    return !fieldset.hidden && !fieldset.classList.contains("is-condition-hidden");
  }

  function buttonFor(targetId) {
    return stepperButtons.find((b) => b.getAttribute("data-step-target") === targetId) || null;
  }

  function visibleSteps() {
    return steps.filter(isAvailable);
  }

  function showStep(targetId, scroll = true) {
    const target = steps.find((fs) => fs.id === targetId);
    if (!target || !isAvailable(target)) return false;

    steps.forEach((fs) => {
      fs.classList.toggle("is-step-hidden", fs.id !== targetId);
    });
    stepperButtons.forEach((btn) => {
      if (btn.getAttribute("data-step-target") === targetId) {
        btn.setAttribute("aria-current", "step");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    if (scroll) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return true;
  }

  function showFirstVisible() {
    const first = visibleSteps()[0];
    if (first) showStep(first.id, false);
  }

  function syncButtons() {
    stepperButtons.forEach((btn) => {
      const target = steps.find((fs) => fs.id === btn.getAttribute("data-step-target"));
      btn.hidden = !target || !isAvailable(target);
    });
  }

  function stepIndex(fieldset) {
    return visibleSteps().indexOf(fieldset);
  }

  function goRelative(offset) {
    const current = steps.find((fs) => !fs.classList.contains("is-step-hidden"));
    if (!current) return;
    const vis = visibleSteps();
    const idx = stepIndex(current);
    const next = vis[idx + offset];
    if (next) showStep(next.id);
  }

  showFirstVisible();
  syncButtons();

  stepperButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      showStep(btn.getAttribute("data-step-target"));
    });
  });

  document.querySelectorAll("[data-next-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const explicit = btn.getAttribute("data-next-step");
      if (explicit && showStep(explicit)) return;
      goRelative(1);
    });
  });

  document.querySelectorAll("[data-prev-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const explicit = btn.getAttribute("data-prev-step");
      if (explicit && showStep(explicit)) return;
      goRelative(-1);
    });
  });

  /* Appelé après un changement de condition : masque les étapes devenues
     non pertinentes et réaffiche une étape valide si besoin. */
  window.coabRefreshSteps = function () {
    syncButtons();
    const current = steps.find((fs) => !fs.classList.contains("is-step-hidden"));
    if (!current || !isAvailable(current)) {
      showFirstVisible();
    }
  };
})();
