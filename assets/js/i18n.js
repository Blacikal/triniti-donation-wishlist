/* Triniti - translations and locale switching.
 *
 * Classic script, no modules, no dependencies, ES5 syntax.
 * Load order at the end of <body>: config.js -> i18n.js -> site.js -> page script.
 *
 * Languages: English and Bahasa Melayu. Nothing else.
 *
 * What lives here and what lives in config.js:
 *   - here: the labels of the interface (buttons, captions, field names) - the
 *     short strings that must read naturally in both languages;
 *   - config.js: the prose about the home, the card wording, the bank details.
 *     That prose is written in English only, because it is the home's own
 *     wording and a machine translation of it would be worse than none. A page
 *     switched to Malay keeps those paragraphs in English.
 *
 * Public API (window.I18N):
 *   locales, defaultLocale, dict, t(key, vars), getLocale(), setLocale(code),
 *   apply(root), intlLocale(), number(n), date(iso), init()
 */
(function (window, document) {
  "use strict";

  var STORAGE_KEY = "triniti.lang";
  var DEFAULT_LOCALE = "en";
  var LOCALES = ["en", "ms"];
  var INTL_LOCALES = { en: "en-MY", ms: "ms-MY" };
  var HTML_LANGS = { en: "en", ms: "ms" };
  var APPLY_ATTRS = [
    ["data-i18n", "text"],
    ["data-i18n-html", "html"],
    ["data-i18n-aria", "aria"],
    ["data-i18n-placeholder", "placeholder"]
  ];

  var en = {
    "site.name": "Rumah Kanak-Kanak Triniti",
    "site.tagline": "A children's home in Petaling Jaya",

    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.donate": "Donate",
    "nav.receipt": "Receipt",
    "nav.label": "Main",

    "about.title": "About us",
    "about.founded": "Founded",
    "about.serves": "In our care",
    "about.registered": "Registered",

    "placeholder.todo": "To be filled in",
    "placeholder.image": "Image",
    "placeholder.size": "Suggested size {size}",

    "section.lendHand": "Lend a Hand",

    "donatePage.title": "Ways to donate",

    "give.qrTitle": "E-wallet QR",
    "give.bankTitle": "Bank transfer",
    "give.bank": "Bank",
    "give.accountName": "Account name",
    "give.accountNo": "Account number",
    "give.swift": "SWIFT",
    "give.copy": "Copy account number",
    "give.copied": "Copied",
    "give.bankHint": "Transfer from your own bank app and keep the receipt.",

    "whatsapp.cta": "WhatsApp us",
    "whatsapp.missing": "WhatsApp number not added yet",

    /* The note that opens when a visitor clicks Sponsor A Child or Gift Of
     * Love. Those two cannot be done on this website, so the note says so and
     * hands the visitor over to the contact page. */
    "modal.giftTitle": "Sponsorship and gifts are arranged by message",
    "modal.giftBody":
      "If you would like to give the children a gift, or sponsor a child " +
      "through their schooling, please contact us directly.",
    "modal.goto": "Go to the contact page",
    "modal.close": "Close",

    "contactPage.title": "Contact us",
    "contactPage.person": "Contact person",
    "contactPage.address": "Address",
    "contactPage.whatsapp": "WhatsApp",
    "contactPage.whatsapp2": "WhatsApp, second number",
    "contactPage.email": "Email",
    "contactPage.hours": "Visiting hours",
    "contactPage.map": "Open map",
    "contactPage.questions": "Questions?",

    /* The receipt page. */
    "receiptPage.title": "Send your receipt",
    "receipt.helpTitle": "How to send it",
    "receipt.name": "Your name",
    "receipt.email": "Your e-mail",
    "receipt.amount": "Amount",
    "receipt.date": "Date paid",
    "receipt.method": "Paid by",
    "receipt.methodQr": "E-wallet QR",
    "receipt.methodBank": "Bank transfer",
    "receipt.methodOther": "Something else",
    "receipt.file": "Receipt file",
    "receipt.fileHint": "Image or PDF, up to {size} MB.",
    "receipt.send": "Send receipt",
    "receipt.sending": "Sending…",
    "receipt.optional": "optional",
    "receipt.ok": "Thank you. Your receipt has reached the home.",
    "receipt.err": "The receipt could not be sent. Please try again, or e-mail it to {email}.",
    "receipt.badEmail": "That e-mail address looks incomplete. Check it, or leave the field empty.",
    "receipt.needFile": "Choose the receipt file first.",
    "receipt.tooBig": "That file is larger than {size} MB.",
    "receipt.offline": "Upload is not connected yet. Please e-mail your receipt to {email}.",
    "receipt.or": "Or send it by e-mail to",

    "footer.lastUpdated": "Last updated",

    "lang.label": "Change language",
    "lang.en": "English",
    "lang.ms": "Malay",

    "a11y.skip": "Skip to main content"
  };

  var ms = {
    "site.name": "Rumah Kanak-Kanak Triniti",
    "site.tagline": "Sebuah rumah kebajikan kanak-kanak di Petaling Jaya",

    "nav.about": "Tentang",
    "nav.contact": "Hubungi",
    "nav.donate": "Derma",
    "nav.receipt": "Resit",
    "nav.label": "Utama",

    "about.title": "Tentang kami",
    "about.founded": "Ditubuhkan",
    "about.serves": "Di bawah jagaan",
    "about.registered": "Berdaftar",

    "placeholder.todo": "Akan diisi kemudian",
    "placeholder.image": "Imej",
    "placeholder.size": "Saiz disyorkan {size}",

    "section.lendHand": "Hulurkan Bantuan",

    "donatePage.title": "Cara untuk menderma",

    "give.qrTitle": "QR e-dompet",
    "give.bankTitle": "Pindahan bank",
    "give.bank": "Bank",
    "give.accountName": "Nama akaun",
    "give.accountNo": "Nombor akaun",
    "give.swift": "SWIFT",
    "give.copy": "Salin nombor akaun",
    "give.copied": "Disalin",
    "give.bankHint": "Pindahkan dari aplikasi bank anda dan simpan resit.",

    "whatsapp.cta": "WhatsApp kami",
    "whatsapp.missing": "Nombor WhatsApp belum ditambah",

    "modal.giftTitle": "Penajaan dan sumbangan barangan diurus melalui mesej",
    "modal.giftBody":
      "Jika anda ingin memberikan hadiah kepada anak-anak, atau menaja " +
      "seorang anak sehingga tamat persekolahan, sila hubungi kami terus.",
    "modal.goto": "Pergi ke halaman hubungi",
    "modal.close": "Tutup",

    "contactPage.title": "Hubungi kami",
    "contactPage.person": "Orang untuk dihubungi",
    "contactPage.address": "Alamat",
    "contactPage.whatsapp": "WhatsApp",
    "contactPage.whatsapp2": "WhatsApp, nombor kedua",
    "contactPage.email": "E-mel",
    "contactPage.hours": "Waktu melawat",
    "contactPage.map": "Buka peta",
    "contactPage.questions": "Ada soalan?",

    "receiptPage.title": "Hantar resit anda",
    "receipt.helpTitle": "Cara menghantarnya",
    "receipt.name": "Nama anda",
    "receipt.email": "E-mel anda",
    "receipt.amount": "Jumlah",
    "receipt.date": "Tarikh bayaran",
    "receipt.method": "Dibayar melalui",
    "receipt.methodQr": "QR e-dompet",
    "receipt.methodBank": "Pindahan bank",
    "receipt.methodOther": "Lain-lain",
    "receipt.file": "Fail resit",
    "receipt.fileHint": "Imej atau PDF, sehingga {size} MB.",
    "receipt.send": "Hantar resit",
    "receipt.sending": "Menghantar…",
    "receipt.optional": "pilihan",
    "receipt.ok": "Terima kasih. Resit anda telah sampai ke rumah.",
    "receipt.err": "Resit tidak dapat dihantar. Sila cuba lagi, atau e-mel ke {email}.",
    "receipt.badEmail": "Alamat e-mel itu nampak tidak lengkap. Sila semak, atau biarkan ruang itu kosong.",
    "receipt.needFile": "Pilih fail resit dahulu.",
    "receipt.tooBig": "Fail itu melebihi {size} MB.",
    "receipt.offline": "Muat naik belum disambungkan. Sila e-mel resit anda ke {email}.",
    "receipt.or": "Atau hantar melalui e-mel ke",

    "footer.lastUpdated": "Kemas kini terakhir",

    "lang.label": "Tukar bahasa",
    "lang.en": "Bahasa Inggeris",
    "lang.ms": "Bahasa Melayu",

    "a11y.skip": "Langkau ke kandungan utama"
  };

  var dict = { en: en, ms: ms };
  var current = DEFAULT_LOCALE;
  var switcherBound = false;
  var numberFormats = {};
  var dateFormats = {};

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isLocale(code) {
    return LOCALES.indexOf(code) !== -1;
  }

  function lookup(key) {
    var table = dict[current];
    if (table && has(table, key)) { return table[key]; }
    if (has(dict[DEFAULT_LOCALE], key)) { return dict[DEFAULT_LOCALE][key]; }
    return null;
  }

  function interpolate(text, vars) {
    if (!vars) { return text; }
    return text.replace(/\{(\w+)\}/g, function (match, name) {
      if (has(vars, name) && vars[name] !== null && typeof vars[name] !== "undefined") {
        return String(vars[name]);
      }
      return match;
    });
  }

  function t(key, vars) {
    if (typeof key !== "string") { return ""; }
    var text = lookup(key);
    if (text === null) { return key; }
    return interpolate(text, vars);
  }

  function getLocale() {
    return current;
  }

  function intlLocale() {
    return INTL_LOCALES[current] || INTL_LOCALES[DEFAULT_LOCALE];
  }

  function number(n) {
    var value = typeof n === "number" ? n : Number(n);
    if (!isFinite(value)) { return ""; }
    var tag = intlLocale();
    if (!has(numberFormats, tag)) {
      try {
        numberFormats[tag] = new Intl.NumberFormat(tag);
      } catch (e) {
        numberFormats[tag] = null;
      }
    }
    var formatter = numberFormats[tag];
    if (!formatter) { return String(value); }
    try {
      return formatter.format(value);
    } catch (e2) {
      return String(value);
    }
  }

  function date(iso) {
    if (!iso) { return ""; }
    var when = new Date(iso);
    if (isNaN(when.getTime())) { return ""; }
    var tag = intlLocale();
    if (!has(dateFormats, tag)) {
      try {
        dateFormats[tag] = new Intl.DateTimeFormat(tag, {
          year: "numeric",
          month: "short",
          day: "numeric"
        });
      } catch (e) {
        dateFormats[tag] = null;
      }
    }
    var formatter = dateFormats[tag];
    if (formatter) {
      try {
        return formatter.format(when);
      } catch (e2) {
        /* fall through to the built-in formatter below */
      }
    }
    try {
      return when.toLocaleDateString(tag);
    } catch (e3) {
      return when.toISOString().slice(0, 10);
    }
  }

  function applyNode(node, mode, key) {
    if (!node || !key) { return; }
    var text = lookup(key);
    if (text === null) { return; }
    if (mode === "text") {
      node.textContent = text;
    } else if (mode === "html") {
      node.innerHTML = text;
    } else if (mode === "aria") {
      if (node.setAttribute) { node.setAttribute("aria-label", text); }
    } else if (mode === "placeholder") {
      if (node.setAttribute) { node.setAttribute("placeholder", text); }
    }
  }

  function apply(root) {
    var scope = root || (typeof document !== "undefined" ? document : null);
    if (!scope) { return; }
    for (var a = 0; a < APPLY_ATTRS.length; a++) {
      var attr = APPLY_ATTRS[a][0];
      var mode = APPLY_ATTRS[a][1];
      var nodes = scope.querySelectorAll ? scope.querySelectorAll("[" + attr + "]") : [];
      for (var i = 0; i < nodes.length; i++) {
        applyNode(nodes[i], mode, nodes[i].getAttribute(attr));
      }
      if (scope.getAttribute) {
        applyNode(scope, mode, scope.getAttribute(attr));
      }
    }
  }

  function classHas(node, name) {
    if (!node || !node.className) { return false; }
    var list = String(node.className).split(/\s+/);
    for (var i = 0; i < list.length; i++) {
      if (list[i] === name) { return true; }
    }
    return false;
  }

  /* Every language group on the page, header and footer alike, keeps
   * aria-pressed on the one button whose locale is current. */
  function markActive() {
    if (typeof document === "undefined" || !document.querySelectorAll) { return; }
    var groups = document.querySelectorAll(".lang");
    for (var g = 0; g < groups.length; g++) {
      if (!groups[g].querySelectorAll) { continue; }
      var buttons = groups[g].querySelectorAll("[data-locale]");
      for (var i = 0; i < buttons.length; i++) {
        var pressed = buttons[i].getAttribute("data-locale") === current ? "true" : "false";
        buttons[i].setAttribute("aria-pressed", pressed);
      }
    }
  }

  function persist(code) {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {
      /* storage can throw in private mode; the choice simply is not remembered */
    }
  }

  function readStored() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return isLocale(stored) ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function dispatchChanged(code) {
    if (!window || typeof window.dispatchEvent !== "function") { return; }
    var event = null;
    try {
      if (typeof window.CustomEvent === "function") {
        event = new window.CustomEvent("i18n:changed", { detail: { locale: code } });
      } else if (document && document.createEvent) {
        event = document.createEvent("CustomEvent");
        event.initCustomEvent("i18n:changed", false, false, { locale: code });
      }
    } catch (e) {
      event = null;
    }
    if (!event) { return; }
    try {
      window.dispatchEvent(event);
    } catch (e2) {
      /* a listener that throws must not break the language switch */
    }
  }

  function setLocale(code) {
    current = isLocale(code) ? code : DEFAULT_LOCALE;
    persist(current);
    if (typeof document !== "undefined") {
      if (document.documentElement) {
        document.documentElement.lang = HTML_LANGS[current];
      }
      apply(document);
      markActive();
    }
    dispatchChanged(current);
    markActive();
    return current;
  }

  /* Walk up from the click target to a [data-locale] button that sits inside
   * a .lang group; anything else on the page is ignored. */
  function switcherButton(target) {
    var node = target;
    var button = null;
    while (node && node !== document) {
      if (!button && node.getAttribute && node.getAttribute("data-locale")) { button = node; }
      if (classHas(node, "lang")) { return button; }
      node = node.parentNode;
    }
    return null;
  }

  /* Delegation on document, bound once. Both language groups are re-rendered
   * from scratch on every locale change, so a listener on the group node would
   * die with it; document outlives every render. */
  function bindSwitcher() {
    if (switcherBound || typeof document === "undefined" || !document.addEventListener) { return; }
    document.addEventListener("click", function (event) {
      var button = switcherButton(event.target);
      if (!button) { return; }
      var code = button.getAttribute("data-locale");
      if (!isLocale(code)) { return; }
      setLocale(code);
    });
    switcherBound = true;
  }

  function resolveLocale() {
    var stored = readStored();
    if (stored) { return stored; }

    var config = window.TRINITI_CONFIG;
    if (config && isLocale(config.defaultLocale)) { return config.defaultLocale; }

    var navigator = window.navigator;
    var list = (navigator && navigator.languages) || [];
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i]).toLowerCase();
      if (tag.indexOf("ms") === 0) { return "ms"; }
      if (tag.indexOf("en") === 0) { return "en"; }
    }

    var single = (navigator && navigator.language) || "";
    single = String(single).toLowerCase();
    if (single.indexOf("ms") === 0) { return "ms"; }

    return DEFAULT_LOCALE;
  }

  function onReady() {
    bindSwitcher();
    if (typeof document !== "undefined") {
      apply(document);
      markActive();
    }
  }

  function init() {
    if (typeof document === "undefined") { return current; }
    bindSwitcher();
    setLocale(resolveLocale());
    if (document.readyState === "loading" && document.addEventListener) {
      document.addEventListener("DOMContentLoaded", onReady);
    } else {
      onReady();
    }
    return current;
  }

  window.I18N = {
    locales: LOCALES,
    defaultLocale: DEFAULT_LOCALE,
    dict: dict,
    t: t,
    getLocale: getLocale,
    setLocale: setLocale,
    apply: apply,
    intlLocale: intlLocale,
    number: number,
    date: date,
    init: init
  };

  init();
})(window, document);
