/* Migliorie al sito Viaggi Granturismo (versione GitHub Pages) */
(function () {
  "use strict";

  var EMAIL = "info@viaggigranturismo.it";
  var PHONE = "+39029841718";

  /* Menu che cambia aspetto scorrendo */
  var bar = document.querySelector(".fascia_menu");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (bar) bar.classList.toggle("is-scrolled", y > 40);
    if (topBtn) topBtn.classList.toggle("show", y > 600);
  }

  /* Pulsanti flottanti */
  var fab = document.createElement("div");
  fab.className = "gt-fab";
  fab.innerHTML =
    '<a class="gt-call" href="tel:' + PHONE + '" aria-label="Chiama Viaggi Granturismo">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>' +
    '<a class="gt-mail" href="mailto:' + EMAIL + '" aria-label="Scrivi una email">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg></a>' +
    '<button class="gt-top" type="button" aria-label="Torna su">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg></button>';
  document.body.appendChild(fab);
  var topBtn = fab.querySelector(".gt-top");
  topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Moduli: su un sito statico si inviano aprendo l'email gia' compilata */
  document.querySelectorAll("form[data-mailto]").forEach(function (form) {
    var err = form.querySelector(".gt-form-error");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var privacy = form.querySelector('input[name="privacy"]');
      if (privacy && !privacy.checked) {
        if (err) { err.textContent = "Per inviare la richiesta devi accettare l'informativa privacy."; err.classList.add("show"); }
        privacy.focus();
        return;
      }
      if (err) err.classList.remove("show");
      var lines = [];
      var subject = form.getAttribute("data-subject") || "Richiesta dal sito";
      form.querySelectorAll("input, textarea").forEach(function (f) {
        if (!f.name || f.type === "checkbox" || f.type === "file") return;
        if (f.name === "subject" && f.value) { subject = f.value; return; }
        var label = f.getAttribute("placeholder") || f.name;
        if (f.value) lines.push(label + ": " + f.value);
      });
      var note = form.getAttribute("data-footer");
      if (note) lines.push("", note);
      window.location.href = "mailto:" + form.getAttribute("data-mailto") +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
    });
  });
})();
