/* Triniti - the receipt page: send proof of a payment that was already made.
 *
 * Classic script, no modules, no dependencies, ES5 syntax.
 * Load order at the end of <body>: config.js -> i18n.js -> site.js -> receipt.js
 *
 * WHY THIS PAGE EXISTS
 * Giving is two static panels (the QR and the account number), so the home
 * never learns who paid. A donor who wants an acknowledgement - or the home,
 * which has to keep its accounts straight - needs a way to hand over the
 * receipt. This page is that way: the donor picks the receipt file, fills in
 * four short fields, and the file is forwarded to the home's own e-mail
 * address.
 *
 * WHAT IS SENT WHERE
 * The form posts the file as multipart/form-data to content.receipt.endpoint,
 * which is the Cloudflare Worker in backend/worker.js. The worker forwards it
 * to org.email and stores nothing. This page sends the file to nowhere else,
 * keeps no copy, and never reads its contents.
 *
 * IF THE ENDPOINT IS EMPTY
 * The upload is simply not connected yet. The form is then rendered disabled,
 * with the home's e-mail address shown as a mailto link, so the page is useful
 * on the day it ships and never claims to have sent something it did not send.
 */
(function (window, document) {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var MAX_NAME = 120;
  var MAX_AMOUNT = 40;

  var form = null;
  var status = null;
  var sendButton = null;
  var fileInput = null;
  var fileHint = null;
  var busy = false;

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

  function el(id) {
    return document.getElementById(id);
  }

  function value(id) {
    var node = el(id);
    return node && typeof node.value === "string" ? node.value : "";
  }

  function trimmed(id) {
    return value(id).replace(/^\s+|\s+$/g, "");
  }

  function receiptCfg() {
    var cfg = get("content.receipt");
    return cfg && typeof cfg === "object" ? cfg : {};
  }

  function maxMb() {
    var n = Number(receiptCfg().maxMb);
    return n > 0 ? n : 8;
  }

  function endpoint() {
    var url = receiptCfg().endpoint;
    return filled(url) ? String(url) : "";
  }

  function emailAddress() {
    var address = get("org.email");
    return filled(address) ? String(address) : "";
  }

  /* ---------- status ---------- */

  function say(text, kind) {
    if (!status) { return; }
    status.textContent = text || "";
    status.className = "receipt-status" + (kind ? " receipt-status--" + kind : "");
  }

  /* The home's address, on the button and in the fallback note, so a donor
   * who would rather use their own mail app can. */
  function syncMailLink() {
    var link = el("receipt-mail");
    var address = emailAddress();
    if (!link) { return; }
    if (address === "") {
      link.removeAttribute("href");
      link.textContent = t("placeholder.todo");
      link.className = "receipt-aside__mail is-missing";
      return;
    }
    link.href = "mailto:" + address;
    link.textContent = address;
    link.className = "receipt-aside__mail";
  }

  function syncFileHint() {
    if (!fileHint) { return; }
    fileHint.textContent = t("receipt.fileHint", { size: maxMb() });
  }

  /* ---------- validation ---------- */

  function method() {
    var inputs = form ? form.querySelectorAll('input[name="method"]') : [];
    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].checked) { return inputs[i].value; }
    }
    return "";
  }

  function chosenFile() {
    if (!fileInput || !fileInput.files || fileInput.files.length === 0) { return null; }
    return fileInput.files[0];
  }

  function fieldError(node, on) {
    if (!node) { return; }
    if (on) { node.setAttribute("aria-invalid", "true"); }
    else { node.removeAttribute("aria-invalid"); }
  }

  /* Returns "" when the form is ready to send, or the key of the message that
   * explains what is missing. Only the file is required: a receipt with no
   * name on it is still a receipt the home can use. */
  function problem() {
    fieldError(fileInput, false);
    fieldError(el("r-email"), false);

    if (!chosenFile()) {
      fieldError(fileInput, true);
      return "receipt.needFile";
    }
    if (chosenFile().size > maxMb() * 1024 * 1024) {
      fieldError(fileInput, true);
      return "receipt.tooBig";
    }
    var mail = trimmed("r-email");
    if (mail !== "" && !EMAIL_RE.test(mail)) {
      fieldError(el("r-email"), true);
      return "receipt.badEmail";
    }
    return "";
  }

  /* ---------- sending ---------- */

  function setBusy(on) {
    busy = on;
    if (!sendButton) { return; }
    if (on) {
      sendButton.setAttribute("disabled", "disabled");
      sendButton.setAttribute("aria-disabled", "true");
      sendButton.textContent = t("receipt.sending");
    } else {
      sendButton.removeAttribute("disabled");
      sendButton.removeAttribute("aria-disabled");
      sendButton.textContent = t("receipt.send");
    }
  }

  function buildBody() {
    var body = new window.FormData();
    body.append("name", trimmed("r-name").slice(0, MAX_NAME));
    body.append("email", trimmed("r-email"));
    body.append("amount", trimmed("r-amount").slice(0, MAX_AMOUNT));
    body.append("date", value("r-date"));
    body.append("method", method());
    body.append("receipt", chosenFile(), chosenFile().name);
    return body;
  }

  function succeeded() {
    say(t("receipt.ok"), "ok");
    if (form) { form.reset(); }
    syncFileHint();
  }

  function failed() {
    say(t("receipt.err", { email: emailAddress() || "\u2014" }), "err");
  }

  function submit(event) {
    if (event) { event.preventDefault(); }
    if (busy) { return; }

    var url = endpoint();
    if (url === "") {
      /* Not connected is a state, not a failure: it keeps the neutral colour of
       * the page. Red is kept for something that actually went wrong. */
      say(t("receipt.offline", { email: emailAddress() || "\u2014" }), "note");
      return;
    }

    var blocker = problem();
    if (blocker !== "") {
      say(t(blocker, { size: maxMb(), email: emailAddress() || "\u2014" }), "err");
      return;
    }

    if (!window.fetch || typeof window.fetch !== "function" || !window.FormData) {
      say(t("receipt.offline", { email: emailAddress() || "\u2014" }), "note");
      return;
    }

    setBusy(true);
    say("", "");
    window.fetch(url, { method: "POST", body: buildBody() }).then(
      function (response) {
        setBusy(false);
        if (response && response.ok) { succeeded(); }
        else { failed(); }
      },
      function () {
        setBusy(false);
        failed();
      }
    );
  }

  /* ---------- wiring ---------- */

  function syncEnabled() {
    if (!form || !sendButton) { return; }
    var connected = endpoint() !== "";
    if (!connected) {
      sendButton.setAttribute("disabled", "disabled");
      sendButton.setAttribute("aria-disabled", "true");
      say(t("receipt.offline", { email: emailAddress() || "\u2014" }), "note");
      return;
    }
    sendButton.removeAttribute("disabled");
    sendButton.removeAttribute("aria-disabled");
  }

  function onLocaleChanged() {
    syncFileHint();
    syncMailLink();
    if (!busy) { sendButton.textContent = t("receipt.send"); }
    if (endpoint() === "") {
      say(t("receipt.offline", { email: emailAddress() || "\u2014" }), "note");
    }
  }

  function init() {
    form = el("receipt-form");
    if (!form) { return; }
    status = el("receipt-status");
    sendButton = el("receipt-send");
    fileInput = el("r-file");
    fileHint = el("r-file-hint");

    form.setAttribute("action", endpoint() || "#");
    form.addEventListener("submit", submit);

    if (fileInput) {
      fileInput.addEventListener("change", function () {
        if (status && status.textContent === t("receipt.needFile")) { say("", ""); }
        fieldError(fileInput, false);
      });
    }

    syncFileHint();
    syncMailLink();
    syncEnabled();
    window.addEventListener("i18n:changed", onLocaleChanged);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
