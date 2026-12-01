/* Triniti - the receipt page.
 *
 * Classic script, no modules, no dependencies, ES5 syntax.
 * Load order at the end of <body>: config.js -> i18n.js -> site.js -> receipt.js
 *
 * WHAT THIS PAGE IS, AND IS NOT
 * The home needs the proof of a payment to record a donation and to thank the
 * donor. This website cannot take a file - it has no server of its own, and it
 * says so instead of showing a form that would fail. So the page asks one
 * question: is there a receipt to send? "Yes" reveals the home's e-mail
 * address, which is a mailto: link the donor's own mail app can use. "No"
 * points at the donate and contact pages.
 *
 * Nothing here sends anything anywhere. There is no fetch, no FormData and no
 * file input; the only state is which answer was chosen, and it lives in this
 * page. Nothing is written to storage, so a reload starts at the question
 * again - which is the honest behaviour for a page that keeps no record.
 */
(function (window, document) {
  "use strict";

  /* ---------- small helpers ---------- */

  function t(key, vars) {
    if (window.I18N && typeof window.I18N.t === "function") { return window.I18N.t(key, vars); }
    return key;
  }

  function el(id) { return document.getElementById(id); }

  /* ---------- the answer ---------- */

  var choiceRow = null;
  var panels = { yes: null, no: null };
  var chosen = "";

  /* Only one answer is visible at a time, and the two buttons carry the state
   * so a screen reader hears which one is pressed. */
  function show(answer) {
    chosen = answer;
    var keys = ["yes", "no"];
    for (var i = 0; i < keys.length; i++) {
      var panel = panels[keys[i]];
      if (panel) { panel.hidden = keys[i] !== answer; }
    }
    if (!choiceRow) { return; }
    var buttons = choiceRow.querySelectorAll("[data-answer]");
    for (var b = 0; b < buttons.length; b++) {
      var value = buttons[b].getAttribute("data-answer");
      var pressed = value === answer ? "true" : "false";
      buttons[b].setAttribute("aria-pressed", pressed);
      if (value === "yes" || value === "no") {
        buttons[b].className = value === answer
          ? "btn btn--primary choice"
          : "btn btn--ghost choice";
      }
    }
  }

  /* A click anywhere in the card is read from the closest element that
   * declares an answer, so the buttons do not each need a listener. */
  function onCardClick(event) {
    var node = event.target;
    while (node && node !== document) {
      if (node.getAttribute && node.getAttribute("data-answer")) {
        var answer = node.getAttribute("data-answer");
        show(answer === "reset" ? "" : answer);
        return;
      }
      node = node.parentNode;
    }
  }

  /* ---------- start ---------- */

  function init() {
    choiceRow = el("receipt-choice");
    panels.yes = el("receipt-answer-yes");
    panels.no = el("receipt-answer-no");
    if (!choiceRow) { return; }

    choiceRow.addEventListener("click", onCardClick);
    if (panels.yes) { panels.yes.addEventListener("click", onCardClick); }
    if (panels.no) { panels.no.addEventListener("click", onCardClick); }

    /* A language switch rewrites the wording through data-i18n; the open
     * answer must survive it, so only the pressed state is re-synced. */
    document.addEventListener("i18n:changed", function () { show(chosen); });

    show("");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
