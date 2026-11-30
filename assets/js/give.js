/* Triniti - the giving block: e-wallet QR, bank account, copy button.
 *
 * Classic script, no modules, no dependencies, ES5 syntax.
 * Load order at the end of <body>: config.js -> i18n.js -> site.js -> give.js
 *
 * This file exists because the site no longer asks a donor to walk through a
 * flow. Giving is two static panels - scan the QR, or transfer to the account -
 * rendered from config.js by site.js like any other content. What is left for a
 * script is the one interaction that helps: copying the account number.
 *
 * Nothing here writes a fact. An empty account number renders as a
 * placeholder box and the copy button, which would copy nothing, stays
 * disabled. Nothing is sent anywhere; there is no form and no request.
 */
(function (window, document) {
  "use strict";

  var COPY_LABEL_MS = 2000;
  var copyTimers = {};

  function t(key, vars) {
    if (window.I18N && typeof window.I18N.t === "function") { return window.I18N.t(key, vars); }
    return key;
  }

  function get(path) {
    if (window.Site && typeof window.Site.get === "function") { return window.Site.get(path); }
    return undefined;
  }

  function filled(value) {
    return typeof value === "string" && value.replace(/^\s+|\s+$/g, "") !== "";
  }

  function setLabel(button, text) {
    button.textContent = text;
  }

  /* The number as it should be dialled or pasted: the spaces and dashes a
   * person reads are not part of it. */
  function digitsOf(text) {
    return String(filled(text) ? text : "").replace(/[^0-9]/g, "");
  }

  /* navigator.clipboard needs a secure origin, so it is tried first and the
   * old selection trick is the fallback for a plain file:// preview. */
  function legacyCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "readonly");
    field.style.position = "fixed";
    field.style.top = "-1000px";
    field.style.opacity = "0";
    document.body.appendChild(field);
    var copied = false;
    try {
      field.select();
      copied = document.execCommand("copy");
    } catch (e) {
      copied = false;
    }
    document.body.removeChild(field);
    return copied;
  }

  function copyText(text, done) {
    if (window.navigator && window.navigator.clipboard && window.navigator.clipboard.writeText) {
      window.navigator.clipboard.writeText(text).then(
        function () { done(true); },
        function () { done(legacyCopy(text)); }
      );
      return;
    }
    done(legacyCopy(text));
  }

  function sourceText(id) {
    var node = document.getElementById(id);
    if (!node) { return ""; }
    var value = node.getAttribute("data-cfg");
    var configured = value ? get(value) : node.textContent;
    return filled(configured) ? String(configured) : "";
  }

  function flash(button, ok) {
    var key = button.id || "copy";
    if (copyTimers[key]) { window.clearTimeout(copyTimers[key]); }
    setLabel(button, ok ? t("give.copied") : t("give.copy"));
    if (!ok) { return; }
    copyTimers[key] = window.setTimeout(function () {
      copyTimers[key] = null;
      setLabel(button, t("give.copy"));
    }, COPY_LABEL_MS);
  }

  function syncButtons() {
    var buttons = document.querySelectorAll("[data-copy-target]");
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var text = sourceText(button.getAttribute("data-copy-target"));
      var usable = digitsOf(text) !== "";
      if (usable) {
        button.removeAttribute("disabled");
        button.removeAttribute("aria-disabled");
        setLabel(button, t("give.copy"));
      } else {
        button.setAttribute("disabled", "disabled");
        button.setAttribute("aria-disabled", "true");
        setLabel(button, t("give.copy"));
      }
    }
  }

  function onClick(event) {
    var node = event.target;
    var button = null;
    while (node && node !== document) {
      if (node.getAttribute && node.getAttribute("data-copy-target")) {
        button = node;
        break;
      }
      node = node.parentNode;
    }
    if (!button || button.getAttribute("disabled")) { return; }
    var text = sourceText(button.getAttribute("data-copy-target"));
    if (digitsOf(text) === "") { return; }
    copyText(text, function (ok) { flash(button, ok); });
  }

  function init() {
    if (document.addEventListener) {
      document.addEventListener("click", onClick);
    }
    syncButtons();
    window.addEventListener("i18n:changed", syncButtons);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
