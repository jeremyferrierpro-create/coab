/* Logique spécifique au formulaire jeune : orientation selon l'âge */
(() => {
  "use strict";

  const dateInput = document.getElementById("date_naissance");
  const note = document.getElementById("age-orientation");
  if (!dateInput || !note) return;

  function updateOrientation() {
    const value = dateInput.value;
    if (!value) {
      note.hidden = true;
      note.textContent = "";
      return;
    }
    const birth = new Date(value + "T00:00:00");
    if (Number.isNaN(birth.getTime())) {
      note.hidden = true;
      return;
    }
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;

    note.hidden = false;
    if (age < 18) {
      note.textContent =
        "La cohabitation solidaire s’adresse aux jeunes majeurs : COAB vous orientera vers la solution adaptée à votre situation.";
    } else if (age < 30) {
      note.textContent =
        "Vous avez moins de 30 ans : la cohabitation intergénérationnelle solidaire (CIS) est possible, et l’hébergement temporaire chez l’habitant (HTH) peut être envisagé pour un besoin ponctuel.";
    } else {
      note.textContent =
        "Au-delà de 30 ans, la cohabitation solidaire classique n’est pas accessible : COAB étudiera avec vous une autre solution d’hébergement.";
    }
  }

  dateInput.addEventListener("change", updateOrientation);
  dateInput.addEventListener("input", updateOrientation);
  updateOrientation();
})();
