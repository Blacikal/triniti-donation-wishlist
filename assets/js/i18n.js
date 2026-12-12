/* Triniti - translations and locale switching.
 *
 * Classic script, no modules, no dependencies, ES5 syntax.
 * Load order at the end of <body>: config.js -> i18n.js -> site.js -> page script.
 *
 * Languages: English and Bahasa Melayu. Nothing else.
 *
 * What lives here and what lives in config.js:
 *   - here: the labels of the interface (buttons, captions, field names) - the
 *     short strings that read the same wherever they appear;
 *   - config.js: the prose about the home, the card wording, the bank details,
 *     written twice in place as { en, ms }. site.js resolves that pair from the
 *     language the visitor is reading, so a page switched to Malay reads the
 *     Malay prose rather than falling back to English.
 * Nothing about the home itself is held here: this file only says how the
 * interface speaks.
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

    "nav.story": "Our story",
    "nav.contact": "Contact",
    "nav.donate": "Donate",
    "nav.receipt": "Receipt",
    "nav.label": "Main",

    "about.title": "About us",
    "about.story": "Read our story",
    "about.founded": "Founded",
    "about.serves": "In our care",
    "about.registered": "Registered",

    "storyPage.title": "Our story",

    "placeholder.todo": "To be filled in",
    "placeholder.image": "Image",
    "placeholder.size": "Suggested size {size}",

    "hero.label": "Pictures of the home",
    "hero.slide": "Show picture {n} of {total}",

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
    "contactPage.callPrompt": "Call us on",

    "map.title": "Map showing where the home is",

    /* The receipt page asks a question rather than taking a file: this website
     * has no way to receive one, so it says so and hands over the address. */
    "receiptPage.title": "Send your receipt",
    "receipt.ask": "Do you have a receipt to send?",
    "receipt.yes": "Yes, I have a receipt",
    "receipt.no": "No, I have a question",
    "receipt.howTitle": "Send it by e-mail to",
    "receipt.yesBody":
      "Attach the screenshot or the PDF from your bank or e-wallet app. " +
      "Nothing is uploaded to this page: the message goes straight to the home.",
    "receipt.noTitle": "Nothing to send, then",
    "receipt.noBody":
      "A receipt is only needed after you have paid. If you would like to help, " +
      "the two ways to give are on the donate page; anything else can go to the " +
      "contact page.",
    "receipt.back": "Back to the question",

    "footer.lastUpdated": "Last updated",

    "lang.label": "Change language",
    "lang.en": "English",
    "lang.ms": "Malay",

    "a11y.skip": "Skip to main content"
  };

  var ms = {
    "site.name": "Rumah Kanak-Kanak Triniti",
    "site.tagline": "Sebuah rumah kebajikan kanak-kanak di Petaling Jaya",

    "nav.story": "Kisah kami",
    "nav.contact": "Hubungi",
    "nav.donate": "Derma",
    "nav.receipt": "Resit",
    "nav.label": "Utama",

    "about.title": "Mengenai Kami",
    "about.story": "Kenali Kisah Kami dengan Lebih Lanjut",
    "about.founded": "Ditubuhkan",
    "about.serves": "Di bawah jagaan",
    "about.registered": "Berdaftar",

    "storyPage.title": "Kisah kami",

    "placeholder.todo": "Akan dikemas kini kemudian",
    "placeholder.image": "Imej",
    "placeholder.size": "Saiz disyorkan {size}",

    "hero.label": "Gambar-gambar rumah ini",
    "hero.slide": "Tunjukkan gambar {n} daripada {total}",

    "section.lendHand": "Hulurkan Bantuan",

    "donatePage.title": "Cara untuk menderma",

    "give.qrTitle": "QR e-dompet",
    "give.bankTitle": "Pemindahan Wang Melalui Bank",
    "give.bank": "Nama Bank",
    "give.accountName": "Nama Pemegang Akaun",
    "give.accountNo": "Nombor Akaun",
    "give.swift": "SWIFT",
    "give.copy": "Salin Nombor Akaun",
    "give.copied": "Disalin",
    "give.bankHint": "Sila lakukan pemindahan wang melalui aplikasi perbankan atau perkhidmatan perbankan dalam talian anda. Simpan bukti transaksi untuk tujuan pengesahan dan rujukan.",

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
    "contactPage.callPrompt": "Hubungi kami di",

    "map.title": "Peta yang menunjukkan lokasi rumah ini",

    "receiptPage.title": "Hantar resit anda",
    "receipt.ask": "Adakah anda mempunyai resit untuk dihantar?",
    "receipt.yes": "Ya, saya ada resit",
    "receipt.no": "Tidak, saya ada soalan",
    "receipt.howTitle": "Hantarkannya melalui e-mel ke",
    "receipt.yesBody":
      "Sertakan tangkapan skrin atau PDF daripada aplikasi bank atau e-dompet " +
      "anda. Tiada apa dimuat naik ke halaman ini: mesej itu terus sampai ke rumah.",
    "receipt.noTitle": "Tiada apa untuk dihantar",
    "receipt.noBody":
      "Resit hanya diperlukan selepas anda membuat bayaran. Jika anda ingin " +
      "membantu, dua cara memberi ada di halaman derma; perkara lain boleh " +
      "dirujuk di halaman hubungi.",
    "receipt.back": "Kembali ke soalan",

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
