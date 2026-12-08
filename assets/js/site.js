/* Triniti - shared renderer for all pages.
 *
 * Classic script, no modules, no dependencies, ES5 syntax.
 * Load order at the end of <body>: config.js -> i18n.js -> site.js -> page script.
 *
 * Public API (window.Site):
 *   cfg, get(path), t(key, vars), whatsapp(), renderHeader(), renderFooter(),
 *   applyContent(root), init()
 *
 * #site-header and #site-footer are empty containers in every page; this file
 * owns their contents. Nothing here writes a fact: every value comes from
 * config.js, and an empty value renders as a placeholder box.
 *
 * LINKS THAT OPEN WHATSAPP
 * Any href in config.js written as "#whatsapp" is turned into the home's
 * wa.me link here, built once from org.whatsapp; "#whatsapp2" builds it from
 * org.whatsapp2 instead. While a number is empty every link to it is rendered
 * disabled - no href, aria-disabled, is-disabled - so nobody lands on a broken
 * WhatsApp address, and the missing number is visible instead of hidden. A
 * link marked data-cfg-whatsapp that sits inside [data-whatsapp-row] takes its
 * whole row with it instead, because a contact row that reads "WhatsApp" and
 * then holds nothing is worse than no row at all.
 * org.whatsappUrl overrides the link built from org.whatsapp.
 *
 * THE MAP
 * [data-cfg-frame] holds the address of a Google Maps embed. The real map is
 * shown, in an iframe, rather than a picture of a map; an empty address falls
 * back to the placeholder box. Nothing else on the site loads a third-party
 * frame.
 *
 * THE GIFT NOTE
 * A card in config.js with modal: true (Sponsor A Child, Gift Of Love) is
 * something this website cannot take: those are arranged by message. Clicking
 * one opens a short note in the current language instead of navigating, with
 * one button that goes on to the contact page. Without JavaScript the card
 * still works, because its href points at that page.
 */
(function (window, document) {
  "use strict";

  var cfg = window.TRINITI_CONFIG || {};
  var PLACEHOLDER_MODE = cfg.placeholders === "blank" ? "blank" : "hint";
  var WHATSAPP_SENTINEL = "#whatsapp";
  var WHATSAPP_SENTINEL_2 = "#whatsapp2";

  /* ---------- small helpers ---------- */

  function t(key, vars) {
    if (window.I18N && typeof window.I18N.t === "function") { return window.I18N.t(key, vars); }
    return key;
  }

  /* ---------- prose in two languages ---------- */

  /* The home's own wording is written twice in config.js, as { en, ms }; a
   * href, an icon path and a true/false are written once. The reading language
   * is resolved here, at the point of use, so switching language re-reads the
   * prose instead of leaving it in English. */
  function readingLocale() {
    if (window.I18N && typeof window.I18N.getLocale === "function") {
      return window.I18N.getLocale();
    }
    return "en";
  }

  function isArray(value) {
    return Object.prototype.toString.call(value) === "[object Array]";
  }

  /* { en, ms } and nothing else - the marker for a piece of prose written
   * twice. A list of links also has keys, so the test is on the whole set. */
  function isTextPair(value) {
    if (!value || typeof value !== "object" || isArray(value)) { return false; }
    var keys = 0;
    for (var key in value) {
      if (!Object.prototype.hasOwnProperty.call(value, key)) { continue; }
      if (key !== "en" && key !== "ms") { return false; }
      keys++;
    }
    return keys > 0;
  }

  function localize(value) {
    var copy;
    var i;
    var key;
    if (value === null || typeof value !== "object") { return value; }
    if (isArray(value)) {
      copy = [];
      for (i = 0; i < value.length; i++) { copy.push(localize(value[i])); }
      return copy;
    }
    if (isTextPair(value)) {
      key = readingLocale();
      if (Object.prototype.hasOwnProperty.call(value, key)) { return localize(value[key]); }
      return localize(value.en);
    }
    copy = {};
    for (key in value) {
      if (Object.prototype.hasOwnProperty.call(value, key)) { copy[key] = localize(value[key]); }
    }
    return copy;
  }

  function get(path) {
    if (typeof path !== "string" || path === "") { return undefined; }
    var parts = path.split(".");
    var value = cfg;
    for (var i = 0; i < parts.length; i++) {
      if (value === null || typeof value === "undefined") { return undefined; }
      value = value[parts[i]];
      /* A path can walk through a pair - "content.story.began.0" steps into
       * { en: [...], ms: [...] } before it reaches the entry. Resolve the pair
       * the moment it is met, or the step after it lands nowhere. */
      if (isTextPair(value)) { value = localize(value); }
    }
    return localize(value);
  }

  function isFilled(value) {
    return typeof value === "string" && value.replace(/^\s+|\s+$/g, "") !== "";
  }

  function el(tag, cls) {
    var node = document.createElement(tag);
    if (cls) { node.className = cls; }
    return node;
  }

  function addClass(node, name) {
    if (!node || !node.className) { if (node) { node.className = name; } return; }
    var list = String(node.className).split(/\s+/);
    for (var i = 0; i < list.length; i++) {
      if (list[i] === name) { return; }
    }
    node.className = (String(node.className) + " " + name).replace(/^\s+|\s+$/g, "");
  }

  function removeClass(node, name) {
    if (!node || !node.className) { return; }
    var list = String(node.className).split(/\s+/);
    var kept = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] !== "" && list[i] !== name) { kept.push(list[i]); }
    }
    node.className = kept.join(" ");
  }

  function disableLink(node) {
    if (!node) { return; }
    node.removeAttribute("href");
    node.setAttribute("aria-disabled", "true");
    node.setAttribute("tabindex", "-1");
    addClass(node, "is-disabled");
  }

  function enableLink(node, href) {
    if (!node) { return; }
    node.setAttribute("href", href);
    node.removeAttribute("aria-disabled");
    node.removeAttribute("tabindex");
    removeClass(node, "is-disabled");
  }

  /* ---------- whatsapp ---------- */

  /* A Malaysian mobile number is written "012-345 6789" or "+60 12-345 6789".
   * wa.me wants digits only: keep them, drop everything else, and turn one
   * leading 0 into the 60 country code. Anything else is passed through as
   * digits, so an already-international number works unchanged. */
  function whatsappDigits(raw) {
    var digits = String(isFilled(raw) ? raw : "").replace(/[^0-9]/g, "");
    if (digits === "") { return ""; }
    if (digits.indexOf("0") === 0) { digits = "6" + digits; }
    if (digits.indexOf("60") !== 0) { digits = "60" + digits; }
    return digits;
  }

  /* The resolved wa.me link, or "" when the number is missing. Computed on
   * each call rather than cached: config.js may be edited while the page is
   * open, and the cost is two regular expressions.
   *
   * The home gave two mobile numbers, so both are WhatsApp numbers. `slot` is
   * 1 for org.whatsapp and 2 for org.whatsapp2; org.whatsappUrl overrides the
   * first one only, because a custom link is about the main number. */
  function whatsapp(slot) {
    if (slot === 2) {
      var digits2 = whatsappDigits(get("org.whatsapp2"));
      return digits2 === "" ? "" : "https://wa.me/" + digits2;
    }
    var explicit = get("org.whatsappUrl");
    if (isFilled(explicit)) { return explicit; }
    var digits = whatsappDigits(get("org.whatsapp"));
    return digits === "" ? "" : "https://wa.me/" + digits;
  }

  /* Turn a configured href into the one the browser should follow.
   * Returns "" when the link cannot work yet. */
  function resolveHref(href) {
    if (!isFilled(href)) { return ""; }
    if (href === WHATSAPP_SENTINEL) { return whatsapp(); }
    if (href === WHATSAPP_SENTINEL_2) { return whatsapp(2); }
    return href;
  }

  /* ---------- placeholders ---------- */

  /* Text placeholder: "hint" writes the words, "blank" writes nothing.
   * Both modes add is-missing, and the stylesheet gives that class a
   * min-height so the box never collapses. */
  function markMissing(node) {
    if (!node) { return; }
    addClass(node, "is-missing");
    node.textContent = PLACEHOLDER_MODE === "blank" ? "" : t("placeholder.todo");
  }

  function clearMissing(node) {
    if (!node) { return; }
    removeClass(node, "is-missing");
  }

  /* A slot whose data-ph-size declares both dimensions at 64px or less is an
   * icon, not a picture: it gets ph--icon (which drops the picture padding and
   * minimum height) and its caption is hidden. Its own box then comes from the
   * declared dimensions through --ph-icon-w/--ph-icon-h, so a slot without any
   * layout rule of its own is still square instead of collapsing. */
  var ICON_MAX_PX = 64;

  function iconDims(size) {
    var match = /^\s*(\d+)\s*x\s*(\d+)\s*$/i.exec(String(size));
    if (!match) { return null; }
    var w = Number(match[1]);
    var h = Number(match[2]);
    if (w > ICON_MAX_PX || h > ICON_MAX_PX) { return null; }
    return { w: w, h: h };
  }

  /* Image slot: always dashed, always labelled, in both placeholder modes. */
  function renderImageSlot(node) {
    var path = node.getAttribute("data-cfg-img");
    var src = get(path);
    var altPath = node.getAttribute("data-cfg-alt");
    var alt = altPath ? get(altPath) : "";
    var size = node.getAttribute("data-ph-size") || "";
    var icon = iconDims(size);

    node.innerHTML = "";
    addClass(node, "ph");
    addClass(node, "ph--image");
    if (icon) {
      addClass(node, "ph--icon");
      node.style.setProperty("--ph-icon-w", icon.w + "px");
      node.style.setProperty("--ph-icon-h", icon.h + "px");
    }

    if (isFilled(src)) {
      var img = el("img");
      img.setAttribute("src", src);
      img.setAttribute("alt", isFilled(alt) ? alt : "");
      node.appendChild(img);
      addClass(node, "ph--filled");
      return;
    }

    removeClass(node, "ph--filled");
    var label = el("span", icon ? "ph__size sr-only" : "ph__size");
    var words = t("placeholder.image");
    if (size) { words = words + " \u00b7 " + t("placeholder.size", { size: size }); }
    label.textContent = words;
    node.appendChild(label);
  }

  /* ---------- declarative content ---------- */

  function applyTextNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var value = get(node.getAttribute("data-cfg"));
      if (value === null) {
        if (node.parentNode) { node.parentNode.removeChild(node); }
        continue;
      }
      if (isFilled(value)) {
        clearMissing(node);
        node.textContent = value;
      } else {
        markMissing(node);
      }
    }
  }

  function applyHrefNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-href]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var raw = get(node.getAttribute("data-cfg-href"));
      var href = resolveHref(raw);
      if (href !== "") {
        enableLink(node, href);
      } else {
        disableLink(node);
      }
    }
  }

  /* A node that shows a WhatsApp number and links to it. The whole element
   * is the link, so the number the visitor reads is the number they reach.
   * data-cfg-whatsapp="2" makes it show and link org.whatsapp2. A node whose
   * number is missing is not left behind as a grey stub: the number was never
   * given, so the whole row goes. */
  function applyWhatsAppNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-whatsapp]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var slot = String(node.getAttribute("data-cfg-whatsapp")) === "2" ? 2 : 1;
      var href = whatsapp(slot);
      var number = get(slot === 2 ? "org.whatsapp2" : "org.whatsapp");
      if (href === "") {
        var row = node.closest ? node.closest("[data-whatsapp-row]") : null;
        if (row && row.parentNode) { row.parentNode.removeChild(row); continue; }
        markMissing(node);
        disableLink(node);
        node.setAttribute("title", t("whatsapp.missing"));
        continue;
      }
      clearMissing(node);
      enableLink(node, href);
      node.removeAttribute("title");
      node.textContent = isFilled(number) ? number : t("whatsapp.cta");
    }
  }

  /* The same number, as something a phone can dial. The digits are read from
   * the config, so a corrected number changes here too: the number is typed
   * once, in org.whatsapp. A number that is missing takes its row with it,
   * the way a missing WhatsApp number does. */
  function telHref(raw) {
    var digits = whatsappDigits(raw);
    return digits === "" ? "" : "tel:+" + digits;
  }

  function applyTelNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-tel]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var slot = String(node.getAttribute("data-cfg-tel")) === "2" ? 2 : 1;
      var number = get(slot === 2 ? "org.whatsapp2" : "org.whatsapp");
      var href = telHref(number);
      if (href === "") {
        var row = node.closest ? node.closest("[data-cfg-tel-row]") : null;
        if (row && row.parentNode) { row.parentNode.removeChild(row); continue; }
        markMissing(node);
        disableLink(node);
        continue;
      }
      clearMissing(node);
      enableLink(node, href);
      node.textContent = number;
    }
  }

  function applyImageNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-img]");
    for (var i = 0; i < nodes.length; i++) { renderImageSlot(nodes[i]); }
  }

  /* "mailto:" and nothing else: the address is typed once, in org.email, and
   * every mail link on the site is derived from it. Two hooks, because a mail
   * link is used two ways - a row that reads as the address itself
   * (data-cfg-email) and a button whose label is a word, not an address
   * (data-cfg-email-link). */
  function mailHref(raw) {
    var value = isFilled(raw) ? String(raw).replace(/^\s+|\s+$/g, "") : "";
    if (value === "") { return ""; }
    return /^mailto:/i.test(value) ? value : "mailto:" + value;
  }

  function applyEmailNodes(root) {
    var selectors = ["[data-cfg-email]", "[data-cfg-email-link]"];
    for (var s = 0; s < selectors.length; s++) {
      var nodes = root.querySelectorAll(selectors[s]);
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var address = get("org.email");
        var href = mailHref(address);
        if (href === "") {
          var row = node.closest ? node.closest("[data-email-row]") : null;
          if (row && row.parentNode) { row.parentNode.removeChild(row); continue; }
          markMissing(node);
          disableLink(node);
          continue;
        }
        clearMissing(node);
        enableLink(node, href);
        if (selectors[s] === "[data-cfg-email]") { node.textContent = String(address); }
      }
    }
  }

  /* A live map where a picture of a map would otherwise sit: an iframe is the
   * only way to show the real Google map rather than a screenshot of one. The
   * address lives in config, so leaving it "" falls back to the same dashed
   * placeholder an unfilled image slot would show. */
  function applyFrameNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-frame]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var src = get(node.getAttribute("data-cfg-frame"));
      var size = node.getAttribute("data-ph-size") || "";
      var existing = node.querySelector("iframe");

      if (isFilled(src)) {
        /* Switching language re-renders the content; the map itself must not
         * be reloaded for that, only its title re-worded. */
        if (existing && existing.getAttribute("src") === src) {
          existing.setAttribute("title", t("map.title"));
          continue;
        }
        node.innerHTML = "";
        removeClass(node, "ph");
        removeClass(node, "ph--image");
        removeClass(node, "is-missing");
        addClass(node, "map-slot--live");
        var frame = el("iframe");
        frame.setAttribute("src", src);
        frame.setAttribute("title", t("map.title"));
        frame.setAttribute("loading", "lazy");
        frame.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
        frame.setAttribute("allowfullscreen", "allowfullscreen");
        node.appendChild(frame);
        continue;
      }

      node.innerHTML = "";
      removeClass(node, "map-slot--live");
      addClass(node, "ph");
      addClass(node, "ph--image");
      addClass(node, "is-missing");
      var label = el("span", "ph__size");
      var words = t("placeholder.image");
      if (size) { words = words + " \u00b7 " + t("placeholder.size", { size: size }); }
      label.textContent = words;
      node.appendChild(label);
    }
  }

  /* ---------- the pictures at the top of the home page ---------- */

  /* One slot, one picture at a time, each fading into the next. The quiet
   * rules matter more than the fade: the rotation never starts for a visitor
   * whose system asks for reduced motion, it holds still while a pointer or
   * the focus rests on the slot, and pressing a dot stops it for good. A page
   * that keeps moving under someone who has just chosen a picture is a page
   * arguing with them. */
  var SLIDE_MS = 1000;

  var slideHost = null;
  var slideList = [];
  var slideAt = 0;
  var slideTimer = null;
  var slideChosen = false;   /* a dot was pressed: the visitor is in charge */
  var slideHeld = false;     /* the pointer or the focus is on the slot */
  var slideSignature = "";

  function reducedMotion() {
    return !!(window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function slidesOf(node) {
    var raw = get(node.getAttribute("data-cfg-slides"));
    var list = [];
    if (!raw || typeof raw.length !== "number") { return list; }
    for (var i = 0; i < raw.length; i++) {
      var entry = raw[i];
      if (!entry || !isFilled(entry.src)) { continue; }
      list.push({
        src: String(entry.src),
        alt: isFilled(entry.alt) ? String(entry.alt) : ""
      });
    }
    return list;
  }

  function stopSlides() {
    if (slideTimer) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  function startSlides() {
    stopSlides();
    if (slideChosen || slideHeld || reducedMotion()) { return; }
    if (slideList.length < 2) { return; }
    slideTimer = window.setInterval(function () {
      if (document.hidden) { return; }
      slideAt = (slideAt + 1) % slideList.length;
      syncSlides();
    }, SLIDE_MS);
  }

  /* Repaints whatever is already in the DOM: the fade is a class the browser
   * can animate, so switching pictures is one class change, not a rebuild. */
  function syncSlides() {
    if (!slideHost) { return; }
    var frames = slideHost.querySelectorAll(".hero-carousel__slide");
    for (var f = 0; f < frames.length; f++) {
      /* The pictures stay put when the language changes; only what they say
       * out loud is re-worded. */
      var picture = frames[f].querySelector("img");
      if (picture && slideList[f]) { picture.setAttribute("alt", slideList[f].alt); }
      if (f === slideAt) {
        addClass(frames[f], "is-active");
        frames[f].removeAttribute("aria-hidden");
      } else {
        removeClass(frames[f], "is-active");
        frames[f].setAttribute("aria-hidden", "true");
      }
    }
    var dots = slideHost.querySelectorAll("[data-slide]");
    for (var d = 0; d < dots.length; d++) {
      var current = Number(dots[d].getAttribute("data-slide")) === slideAt;
      dots[d].setAttribute("aria-label", t("hero.slide", { n: d + 1, total: slideList.length }));
      if (current) {
        addClass(dots[d], "is-active");
        dots[d].setAttribute("aria-current", "true");
      } else {
        removeClass(dots[d], "is-active");
        dots[d].removeAttribute("aria-current");
      }
    }
  }

  function renderSlidePlaceholder(node) {
    node.innerHTML = "";
    node.className = "hero-carousel";
    addClass(node, "ph");
    addClass(node, "ph--image");
    addClass(node, "is-missing");
    var size = node.getAttribute("data-ph-size") || "";
    var label = el("span", "ph__size");
    var words = t("placeholder.image");
    if (size) { words = words + " \u00b7 " + t("placeholder.size", { size: size }); }
    label.textContent = words;
    node.appendChild(label);
  }

  function buildSlides(node) {
    node.innerHTML = "";
    node.className = "hero-carousel";
    removeClass(node, "is-missing");

    var track = el("div", "hero-carousel__track");
    for (var i = 0; i < slideList.length; i++) {
      var frame = el("figure", "hero-carousel__slide");
      var img = el("img");
      img.setAttribute("src", slideList[i].src);
      img.setAttribute("alt", slideList[i].alt);
      if (i === 0) {
        img.setAttribute("fetchpriority", "high");
      } else {
        img.setAttribute("loading", "lazy");
      }
      frame.appendChild(img);
      track.appendChild(frame);
    }
    node.appendChild(track);

    if (slideList.length > 1) {
      var dots = el("div", "hero-carousel__dots");
      dots.setAttribute("role", "group");
      dots.setAttribute("data-i18n-aria", "hero.label");
      for (var d = 0; d < slideList.length; d++) {
        var dot = el("button", "hero-carousel__dot");
        dot.setAttribute("type", "button");
        dot.setAttribute("data-slide", String(d));
        dots.appendChild(dot);
      }
      node.appendChild(dots);
    }

    syncSlides();
  }

  function wireSlides(node) {
    node.addEventListener("mouseenter", function () { slideHeld = true; stopSlides(); });
    node.addEventListener("mouseleave", function () { slideHeld = false; startSlides(); });
    node.addEventListener("focusin", function () { slideHeld = true; stopSlides(); });
    node.addEventListener("focusout", function () { slideHeld = false; startSlides(); });
    node.addEventListener("click", function (event) {
      var target = event.target;
      var dot = target && target.closest ? target.closest("[data-slide]") : null;
      if (!dot) { return; }
      slideChosen = true;
      slideAt = Number(dot.getAttribute("data-slide")) || 0;
      stopSlides();
      syncSlides();
    });
  }

  function applySlideNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-slides]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var list = slidesOf(node);
      var signature = "";
      for (var s = 0; s < list.length; s++) { signature = signature + list[s].src + "|"; }

      slideHost = node;
      slideList = list;

      if (list.length === 0) {
        slideSignature = signature;
        stopSlides();
        renderSlidePlaceholder(node);
        continue;
      }

      var changed = signature !== slideSignature;
      if (changed) { slideAt = 0; }
      if (slideAt >= list.length) { slideAt = 0; }

      /* A language change re-runs this; the pictures must stay where they are
       * and only their spoken labels are re-worded. */
      if (changed || !node.querySelector(".hero-carousel__track")) {
        slideSignature = signature;
        buildSlides(node);
        if (!node.getAttribute("data-slides-wired")) {
          node.setAttribute("data-slides-wired", "1");
          wireSlides(node);
        }
        startSlides();
      } else {
        syncSlides();
      }
    }
  }

  /* A whole table row that only makes sense when its value is filled in:
   * the SWIFT code of a Malaysian account, for example. Empty value, no row -
   * a placeholder would only add a line nobody can use. */
  function applyRowNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-row]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (!isFilled(get(node.getAttribute("data-cfg-row")))) {
        if (node.parentNode) { node.parentNode.removeChild(node); }
        continue;
      }
      var cell = node.querySelector("[data-cfg]");
      if (cell) { clearMissing(cell); }
    }
  }

  function placeholderRow() {
    var row = el("li", "ph ph--text");
    addClass(row, "is-missing");
    row.textContent = PLACEHOLDER_MODE === "blank" ? "" : t("placeholder.todo");
    return row;
  }

  function applyListNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-list]");
    for (var i = 0; i < nodes.length; i++) {
      var host = nodes[i];
      var links = get(host.getAttribute("data-cfg-list"));
      host.innerHTML = "";
      if (!links || !links.length) {
        host.appendChild(placeholderRow());
        host.appendChild(placeholderRow());
        continue;
      }
      for (var j = 0; j < links.length; j++) {
        var entry = links[j] || {};
        var row = el("li");
        var href = resolveHref(entry.href);
        if (href !== "") {
          var anchor = el("a");
          anchor.setAttribute("href", href);
          anchor.textContent = isFilled(entry.label) ? entry.label : t("placeholder.todo");
          if (!isFilled(entry.label)) { addClass(anchor, "is-missing"); }
          row.appendChild(anchor);
        } else {
          var slot = el("span", "is-missing");
          slot.textContent = isFilled(entry.label) ? entry.label : (PLACEHOLDER_MODE === "blank" ? "" : t("placeholder.todo"));
          if (entry.href === WHATSAPP_SENTINEL) { slot.setAttribute("title", t("whatsapp.missing")); }
          row.appendChild(slot);
        }
        host.appendChild(row);
      }
    }
  }

  /* A points list is a list of sentences, not a list of links: the trust block
   * on the home and donate pages, and the four things every child is given.
   * An entry written { lead, body } prints the lead in bold and the rest after
   * it; an entry written as a plain string prints as one line. Both are built
   * with text nodes, so nothing in the config can inject markup. */
  function applyPointNodes(root) {
    var nodes = root.querySelectorAll("[data-cfg-points]");
    for (var i = 0; i < nodes.length; i++) {
      var host = nodes[i];
      var points = get(host.getAttribute("data-cfg-points"));
      host.innerHTML = "";
      if (!points || !points.length) {
        host.appendChild(placeholderRow());
        host.appendChild(placeholderRow());
        continue;
      }
      for (var j = 0; j < points.length; j++) {
        var entry = points[j];
        var row = el("li", "point");
        if (typeof entry === "string") {
          if (!isFilled(entry)) {
            addClass(row, "ph ph--text is-missing");
            row.textContent = PLACEHOLDER_MODE === "blank" ? "" : t("placeholder.todo");
          } else {
            row.textContent = entry;
          }
        } else {
          var point = entry || {};
          if (isFilled(point.lead)) {
            var lead = el("strong", "point__lead");
            lead.textContent = point.lead;
            row.appendChild(lead);
          }
          if (isFilled(point.body)) {
            var body = el("span", "point__body");
            body.textContent = (isFilled(point.lead) ? " " : "") + point.body;
            row.appendChild(body);
          }
          if (!row.firstChild) {
            addClass(row, "ph ph--text is-missing");
            row.textContent = PLACEHOLDER_MODE === "blank" ? "" : t("placeholder.todo");
          }
        }
        host.appendChild(row);
      }
    }
  }

  function applyContent(root) {
    var scope = root || document;
    if (!scope || !scope.querySelectorAll) { return; }
    applyTextNodes(scope);
    applyHrefNodes(scope);
    applyWhatsAppNodes(scope);
    applyTelNodes(scope);
    applyEmailNodes(scope);
    applyRowNodes(scope);
    applyImageNodes(scope);
    applyFrameNodes(scope);
    applySlideNodes(scope);
    applyListNodes(scope);
    applyPointNodes(scope);
  }

  /* ---------- header ---------- */

  var NAV = [
    { href: "story.html", key: "nav.story", page: "story" },
    { href: "donate.html", key: "nav.donate", page: "donate" },
    { href: "receipt.html", key: "nav.receipt", page: "receipt" },
    { href: "contact.html", key: "nav.contact", page: "contact" }
  ];

  function currentPage() {
    if (!document.body || !document.body.getAttribute) { return ""; }
    return document.body.getAttribute("data-page") || "";
  }

  function navList(page) {
    var html = "";
    for (var i = 0; i < NAV.length; i++) {
      var active = NAV[i].page !== "" && NAV[i].page === page;
      html = html + '<li><a class="site-nav__link" href="' + NAV[i].href + '"' +
        (active ? ' aria-current="page"' : '') +
        ' data-i18n="' + NAV[i].key + '"></a></li>';
    }
    return html;
  }

  function langButtons(id) {
    return '<div class="lang" id="' + id + '" role="group" data-i18n-aria="lang.label">' +
      '<button class="lang__btn" type="button" data-locale="en" aria-pressed="false" data-i18n="lang.en"></button>' +
      '<button class="lang__btn" type="button" data-locale="ms" aria-pressed="false" data-i18n="lang.ms"></button>' +
      '</div>';
  }

  function headerMarkup(page) {
    return '<header class="site-header">' +
      '<div class="site-header__inner shell">' +
        '<a class="brand" href="index.html">' +
          '<img class="brand__mark" src="assets/img/logo.png" alt="" width="40" height="40">' +
          '<span class="brand__text">' +
            '<span class="brand__name" data-i18n="site.name"></span>' +
            '<span class="brand__tagline" data-i18n="site.tagline"></span>' +
          '</span>' +
        '</a>' +
        '<nav class="site-nav" data-i18n-aria="nav.label">' +
          '<ul class="site-nav__list">' + navList(page) + '</ul>' +
        '</nav>' +
        langButtons("lang-switcher") +
        '<a class="btn btn--primary site-header__donate" href="donate.html"' +
          (page === "donate" ? ' aria-current="page"' : '') +
          ' data-i18n="nav.donate"></a>' +
      '</div>' +
    '</header>';
  }

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) { return; }
    var page = currentPage();
    host.setAttribute("data-page", page);
    host.innerHTML = headerMarkup(page);
    applyContent(host);
  }

  /* ---------- footer ---------- */

  function footerColumn(index) {
    var n = String(index);
    return '<div class="footer__col">' +
      '<h2 class="footer__col-title" data-cfg="content.footer.col' + n + 'Title"></h2>' +
      '<ul class="footer__links" data-cfg-list="content.footer.col' + n + 'Links"></ul>' +
    '</div>';
  }

  function footerMarkup() {
    return '<footer class="site-footer">' +
      '<div class="footer__inner shell">' +
        '<div class="footer__cols">' +
          footerColumn(1) + footerColumn(2) + footerColumn(3) + footerColumn(4) +
        '</div>' +
        '<div class="footer__bottom">' +
          '<p class="footer__meta">' +
            '<span class="footer__meta-item">&copy; <span id="year"></span> ' +
              '<span data-i18n="site.name"></span></span>' +
            '<span class="footer__sep" aria-hidden="true">&middot;</span>' +
            '<span class="footer__meta-item"><span data-i18n="footer.lastUpdated"></span> ' +
              '<span id="last-updated">&mdash;</span></span>' +
          '</p>' +
          langButtons("lang-switcher-footer") +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) { return; }
    host.innerHTML = footerMarkup();
    applyContent(host);
    setYear();
    syncLangPressed();
  }

  /* ---------- language ---------- */

  function syncLangPressed() {
    if (!document.querySelectorAll) { return; }
    var locale = window.I18N && window.I18N.getLocale ? window.I18N.getLocale() : "en";
    var groups = ["lang-switcher", "lang-switcher-footer"];
    for (var g = 0; g < groups.length; g++) {
      var group = document.getElementById(groups[g]);
      if (!group || !group.querySelectorAll) { continue; }
      var buttons = group.querySelectorAll("[data-locale]");
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute("aria-pressed",
          buttons[i].getAttribute("data-locale") === locale ? "true" : "false");
      }
    }
  }

  /* ---------- the gift note ---------- */

  /* Sponsor A Child and Gift Of Love cannot be done on this website; they are
   * arranged by message with the home. A click on either card opens this note
   * instead of following the link, in whichever language the page is in. The
   * card's href is left alone, so with JavaScript off the visitor still lands
   * on the contact page - the note is an improvement, not the only way in. */
  var modalHost = null;
  var modalReturnFocus = null;

  function modalMarkup() {
    return '<div class="modal" id="gift-note" hidden>' +
      '<div class="modal__backdrop" data-modal-close></div>' +
      '<div class="modal__box" role="dialog" aria-modal="true"' +
        ' aria-labelledby="gift-note-title">' +
        '<h2 class="modal__title" id="gift-note-title" data-i18n="modal.giftTitle"></h2>' +
        '<p class="modal__body" data-i18n="modal.giftBody"></p>' +
        '<div class="modal__actions">' +
          '<a class="btn btn--primary" href="contact.html" data-i18n="modal.goto"></a>' +
          '<button class="btn btn--ghost" type="button" data-modal-close' +
            ' data-i18n="modal.close"></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function modalOpen() {
    return !!(modalHost && !modalHost.hasAttribute("hidden"));
  }

  function openModal(trigger) {
    if (!modalHost) { return; }
    modalReturnFocus = trigger || null;
    modalHost.removeAttribute("hidden");
    addClass(document.body, "has-modal");
    var first = modalHost.querySelector(".modal__actions .btn");
    if (first && first.focus) { first.focus(); }
  }

  function closeModal() {
    if (!modalHost) { return; }
    modalHost.setAttribute("hidden", "hidden");
    removeClass(document.body, "has-modal");
    if (modalReturnFocus && modalReturnFocus.focus) { modalReturnFocus.focus(); }
    modalReturnFocus = null;
  }

  function cardModal(index) {
    var cards = get("content.cards");
    if (!cards || !cards[index]) { return false; }
    return cards[index].modal === true;
  }

  function onDocumentClick(event) {
    var node = event.target;
    while (node && node !== document) {
      if (node.getAttribute) {
        if (node.getAttribute("data-modal-close") !== null) {
          event.preventDefault();
          closeModal();
          return;
        }
        var card = node.getAttribute("data-modal-card");
        if (card !== null) {
          if (!cardModal(Number(card))) { return; }
          event.preventDefault();
          openModal(node);
          return;
        }
      }
      node = node.parentNode;
    }
  }

  function onDocumentKey(event) {
    if (event.key === "Escape" && modalOpen()) {
      event.preventDefault();
      closeModal();
    }
  }

  function renderModal() {
    modalHost = document.createElement("div");
    modalHost.innerHTML = modalMarkup();
    modalHost = modalHost.firstChild;
    document.body.appendChild(modalHost);
    applyContent(modalHost);
    applyI18n(modalHost);
  }

  /* ---------- init ---------- */

  function setYear() {
    var node = document.getElementById("year");
    if (node) { node.textContent = String(new Date().getFullYear()); }
  }

  function applyI18n(root) {
    if (window.I18N && typeof window.I18N.apply === "function") {
      window.I18N.apply(root || document);
    }
  }

  function onLocaleChanged() {
    renderHeader();
    renderFooter();
    applyContent(document);
    applyI18n(document);
    if (modalHost) { applyI18n(modalHost); }
    setYear();
    syncLangPressed();
  }

  function init() {
    renderHeader();
    renderFooter();
    renderModal();
    applyContent(document);
    applyI18n(document);
    setYear();
    window.addEventListener("i18n:changed", onLocaleChanged);
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onDocumentKey);
    syncLangPressed();
  }

  window.Site = {
    cfg: cfg,
    get: get,
    t: t,
    whatsapp: whatsapp,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    applyContent: applyContent,
    init: init
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
