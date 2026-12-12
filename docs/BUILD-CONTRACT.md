# BUILD CONTRACT — Triniti Donation Site

Frozen interface. Every file is written against this file; do not change it without changing the pages that depend on it.
Repo root: the folder that holds `index.html` and the other four pages.

## 0. Non-negotiables
- Static site. No build step, no bundler, no frameworks, no CDN, no external fonts, no npm dependencies. Nothing in the published folder is compiled.
- **Five pages**, all at the repository root: `index.html` (hero, the giving block, the trust block, the three-card "Lend a Hand" block, about), `story.html` (how the home began, and a week there now, each half beside one picture), `donate.html` (the giving block on its own page, larger, with the trust block and a copy button), `receipt.html` (one question about a receipt, and the e-mail address to send it to), `contact.html` (address, contact person, both WhatsApp numbers, email, visiting hours, live Google map).
- Two UI languages only: English (default) and Bahasa Melayu. Both dictionaries live in `assets/js/i18n.js`; there is no third locale, no locale file on disk, and no language-specific page.
- **Everything about the home is written twice, in place.** A piece of prose in `assets/js/config.js` is an `{ en, ms }` pair; a list is a whole pair of arrays; a link, an icon path, a number and a true/false are written once, because they read the same in both languages. `site.js` resolves the pair at draw time from the visitor's language, so a page switched to Malay reads Malay prose rather than falling back to English. `en` alone is allowed — a Malay page then falls back to that entry's English instead of showing an empty box. Interface labels (buttons, field names, captions) stay in `i18n.js`.
- **No data layer.** No JSON data file, no remote list, no polling timer, no API base URL. Every string, image path and link target comes from `assets/js/config.js`. The published pages never fetch anything.
- **No server, no upload, no `backend/`.** This repository contains static files only. Nothing on the site accepts a file, posts a form, or talks to an API; there is no code path that could. A donor who needs to send a receipt is given the home's e-mail address and uses their own mail app — the site is a signpost, not a postbox.
- **No form anywhere on the site.** No amount picker, no details form for a donation, no message box, no wizard, no step to complete, no file input. The interactions are: the picture strip's dots, the copy-to-clipboard button, the language switch, the gift note, and the two buttons on the receipt page.
- Must work on any static host (GitHub Pages, `main` branch, repository root), under `python -m http.server`, and from `file://` with full parity — because nothing here needs an origin.
- Accessible: semantic landmarks, visible focus, AA contrast, `aria-*` on the language switcher, on the gift note (`role="dialog"`, `aria-modal`, labelled title, Escape to close, focus returned to the card that opened it) and on the receipt answer buttons (`aria-pressed`).
- No invented facts about the home. Every `org` and `content` value the home has not supplied ships as `""`; `site.js` turns an empty value into a placeholder box. The written-in values are the ones the home itself supplied: name, address, contact person, both mobile numbers, e-mail address, visiting hours, the Google Maps link and embed, founding year, number of children, registration number, the photographs used in the hero strip, the About block and the story page, the printed logo the header mark was cut from, the trust block and the story wording.

## 1. File ownership
- index.html, story.html, donate.html, receipt.html, contact.html, assets/css/style.css  -> pages and shell
- assets/js/site.js               -> shared header and footer, declarative content, placeholder rendering, WhatsApp link resolution, mail links, the map frame, the home page's picture strip, the gift note, the list renderer
- assets/js/i18n.js               -> en + ms dictionaries, runtime switching, `document.documentElement.lang`
- assets/js/give.js               -> the copy-account button, and its disabled state
- assets/js/receipt.js            -> the receipt question: which answer is showing, and nothing else
- assets/js/config.js             -> every editable string, image and NGO fact (single source of page text)

Classic scripts, no modules, loaded in this order at the end of `<body>`:
- index.html: config.js -> i18n.js -> site.js -> give.js
- story.html: config.js -> i18n.js -> site.js
- donate.html: config.js -> i18n.js -> site.js -> give.js
- receipt.html: config.js -> i18n.js -> site.js -> receipt.js
- contact.html: config.js -> i18n.js -> site.js

A page whose own script is missing must still render its static text, because `i18n.js` and `site.js` do the shared work. `give.js` degrades to a permanently disabled button when absent. `receipt.js` degrades to the question with neither answer open — which is why both answers live in the markup as `[hidden]` panels rather than being built by the script, and why the e-mail address in the "yes" panel is filled by `site.js` (`data-cfg-email`) rather than by `receipt.js`.

## 2. DOM contract

### 2.1 Interface strings
Static text carries `data-i18n="key"` (textContent), `data-i18n-html="key"` (innerHTML), `data-i18n-aria="key"` (aria-label), `data-i18n-placeholder="key"` (placeholder attribute). All four kinds are applied by `I18N.apply(root)`.

### 2.2 Language switcher
- `#lang-switcher` in the header and `#lang-switcher-footer` in the footer are both rendered by `site.js`, never hand-written in the HTML.
- Each holds exactly two `<button type="button">` elements, `data-locale="en"` and `data-locale="ms"`, inside a wrapper with `role="group"` and `data-i18n-aria="lang.label"`.
- The current language's button carries `aria-pressed="true"`. There is no third button.

### 2.3 Declarative content
Markup hooks read by `site.js`; the value comes from `config.js`:

`Site.get(path)` is the only reader of `config.js`, and it resolves `{ en, ms }` on the way down the path, not only at the end. A path can therefore step *through* a pair: `content.story.began` is `{ en: [...], ms: [...] }`, and `data-cfg="content.story.began.0"` reaches the first paragraph of the current language. A `{ en, ms }` object is recognised by having those two keys and nothing else; everything else — `href`, `modal`, `currency` — is copied through untouched.

- `data-cfg="path.to.value"` — text. Non-empty string -> textContent. `null` -> the node is removed from the DOM. Empty string -> the node keeps its place, gains `is-missing`, and shows the hint.
- `data-cfg-href="path.to.value"` — link target. Empty or null -> `disableLink`: `href` removed, `aria-disabled="true"`, `tabindex="-1"`, `is-disabled` class.
- `data-cfg-img="path"` with `data-cfg-alt="path"` and `data-ph-size="WxH"` — image slot. Always starts as a dashed `ph ph--image` box; when the path is filled it becomes an `<img>` and gains `ph--filled`; until then it shows `placeholder.image` and `placeholder.size` with the suggested size from `data-ph-size` (1000x750 in the about split, 900x900 in the QR slot, 64x64 on a card icon).
- `data-cfg-slides="path"` with `data-ph-size="1200x540"` — the picture strip at the top of the home page. The path holds an array of `{ src, alt }`; `site.js` builds one cross-fading `figure.hero-carousel__slide` and one dot per entry. It rebuilds only when the set of `src` values changes, so switching language re-words the dots without reloading a picture. The rotation stops when there are fewer than two usable entries, when `prefers-reduced-motion: reduce` is set, when a dot has been pressed, or while a pointer or focus is inside the strip. An empty array falls back to the same dashed box as an image slot.
- `data-cfg-frame="path"` — a live `<iframe>` slot, used for the Google map. When the value is a URL, the slot loses its dashed look (gains `map-slot--live`) and holds one `iframe[src][title=<map.title>][loading="lazy"][referrerpolicy="no-referrer-when-downgrade"][allowfullscreen]`; when it is empty the slot falls back to the dashed `ph ph--image` box showing `placeholder.image` and `placeholder.size` from `data-ph-size`. Re-rendering with the same URL only refreshes the frame's `title`, so a language switch never reloads the map.
- `data-cfg-email="path"` — a node that *becomes* a mail link and shows the address itself: gets `href="mailto:<address>"`, loses `is-missing`, its text becomes the address as written. Empty -> see `data-email-row`. `data-cfg-email-link="path"` does the same without replacing the node's text, for a link whose label is dictionary text.
- `data-cfg-whatsapp` — a node that *becomes* the WhatsApp link: when the number is filled, the node gets the resolved `href`, loses `is-missing`, and its text becomes the number as written; while it is empty, the node is dealt with as described under 2.4. `data-cfg-whatsapp="2"` reads `org.whatsapp2` instead of `org.whatsapp`.
- `data-cfg-tel` — the same number as something a phone can dial: `href="tel:+60…"`, digits from `org.whatsapp`, text becomes the number as written. `data-cfg-tel="2"` reads `org.whatsapp2`. An empty number removes the surrounding `[data-cfg-tel-row]`. Used for the number beside "Questions?" in the contact strip, so the number is typed once in config and both the dial link and the WhatsApp link come from it.
- `data-cfg-row="path"` — a whole table row that is removed from the DOM when the value is empty. Used for `content.donation.swift`: a placeholder line for a SWIFT code would only add a row nobody can use.
- `data-cfg-points="path.to.array"` — a bulleted list, used by the trust block and the About points. Each entry is either a string or `{ lead, body }`: a string becomes one `li.point`; an object becomes `strong.point__lead` followed by `span.point__body`, so the first clause can be bold while the sentence stays plain text. Everything is written with `textContent` — a `{ lead, body }` pair is never turned into HTML. An empty array, or an entry with nothing in it, draws the usual dashed placeholder row.
- `data-cfg-list="path.to.array"` — footer link columns. An empty array draws two placeholder rows.
- `data-cfg-slides="path.to.array"` — the home page's picture strip, built from `content.hero.images`; see 2.3 above and 2.10 below.
- `data-whatsapp-row` — a container around a `data-cfg-whatsapp` node; when that number is empty the whole container is removed rather than left as a grey stub. Used for the two contact rows.
- `data-cfg-tel-row` — the same idea for `data-cfg-tel`: an empty number takes the row with it, so the strip never shows "Call us on" with nothing after it.
- `data-email-row` — the same idea for `data-cfg-email`: an empty `org.email` takes the whole row with it, so the contact page and the receipt page never show a dead address.
- `data-modal-card="<index>"` — a card that opens the gift note instead of following its link, when `content.cards[<index>].modal === true`.
- `data-modal-close` — anything that closes the gift note (the backdrop and the Close button).
- `placeholders: "hint"` writes the hint words (`placeholder.todo`, "To be filled in"); `placeholders: "blank"` keeps the dashed box but leaves it empty so the layout keeps its height.

### 2.4 The WhatsApp sentinels and mail links
Any `href` in `config.js` written as `"#whatsapp"` is resolved at render time into `https://wa.me/<digits>`, built from `org.whatsapp`; `"#whatsapp2"` builds it from `org.whatsapp2`:
- digits only, everything else dropped;
- one leading `0` is read as a Malaysian number and becomes `60`;
- a number that already starts with `60` is passed through.

`org.whatsappUrl`, when filled, overrides the link built from `org.whatsapp` only — a custom link is about the main number. The home gave two mobile numbers, so both are WhatsApp numbers; neither is a landline and `org.phone` no longer exists.

When a number does not resolve, the link does not sit there half-alive: a `data-cfg-whatsapp` node inside a `[data-whatsapp-row]` container takes the whole row with it, and a bare node falls back to `disableLink` plus the `whatsapp.missing` title.

An e-mail address needs no sentinel: `data-cfg-email` and `data-cfg-email-link` build `mailto:` themselves, and an empty `org.email` removes the `[data-email-row]` that holds it. The address is typed once.

### 2.5 The gift note
`site.js` renders one `#gift-note` element into `<body>` on every page: a `.modal` holding `.modal__backdrop[data-modal-close]` and `.modal__box[role="dialog"][aria-modal="true"][aria-labelledby="gift-note-title"]`, a `#gift-note-title`, a body paragraph, and two actions — an `a.btn--primary` to `contact.html` and a `button.btn--ghost[data-modal-close]`.

- It is rendered once and kept in the page so its wording follows the language switch; `[hidden]` keeps it out of sight until a card is clicked.
- Clicking a `[data-modal-card]` whose config entry has `modal: true` calls `preventDefault` and opens the note; the card's own `href` is left pointing at `contact.html`, so a visitor without JavaScript still lands on the contact page.
- Escape closes it, `[data-modal-close]` closes it, `body.has-modal` stops the page behind it from scrolling, and focus returns to the card that opened it.
- The wording is dictionary text (`modal.giftTitle`, `modal.giftBody`, `modal.goto`, `modal.close`), never config.js — this note is the site speaking, not the home.

Sponsorship and gifts of things have no page of their own and no form. Their cards and their footer links lead to `contact.html`, which carries the address, both WhatsApp numbers and the visiting hours together — one place to write to. The Donate card and footer link lead to `donate.html`.

### 2.6 Element ids each page must provide
- Every page: `#site-header`, `#main`, `#site-footer`, `#year`, `#last-updated`.
- index.html: `#hero-cta` (its `href` ships as `donate.html`, and `content.hero.ctaHref` replaces it), `#hero-slides` (the strip `site.js` fills with pictures), `#donate` (the anchor the "#donate" target uses), `#account-number` (the `<dd>` carrying the account digits), `#copy-account` (the copy button), `#about`, and the three `[data-modal-card]` cards.
- story.html: no script-bound ids beyond the shared ones.
- donate.html: `#account-number`, `#copy-account`.
- receipt.html: `#receipt-choice`, `#receipt-answer-yes`, `#receipt-answer-no`.
- contact.html: no script-bound ids beyond the shared ones.

`give.js` binds through `data-copy-target="account-number"` rather than through the button id, so a second button can be added by copying the markup.

### 2.7 The giving block
- Two cards side by side on a wide screen, stacked on a phone. The first holds the e-wallet QR slot; the second holds the bank table.
- The bank table is a `<dl class="bank-table">` of `.bank-row` pairs: bank name, account name, account number, and an optional SWIFT row. Labels are i18n; values are config.
- The copy button reads the account number from `#account-number`'s `data-cfg` path, so what is copied is exactly what is displayed. While `content.donation.accountNumber` is empty or has no digits, the button carries `disabled` and `aria-disabled="true"` — it never copies an empty string.
- Copying uses `navigator.clipboard.writeText` where the origin allows it and falls back to a hidden `<textarea>` plus `document.execCommand("copy")` under `file://`. The label flashes `give.copied` for 2000 ms, then returns to `give.copy`.
- The block writes nothing to the browser: no `localStorage`, no `sessionStorage`, no cookie, no rewrite of the page address.

### 2.8 The receipt question
- `receipt.html` holds a question (`receipt.ask`) and exactly two `button[type="button"][data-answer]`: `"yes"` and `"no"`. Neither is a link and neither submits anything.
- Both answers exist in the markup as `[hidden]` panels, `#receipt-answer-yes` and `#receipt-answer-no`. `receipt.js` only toggles `hidden` and the pressed state, so the page reads correctly with JavaScript absent or broken, and the panels' wording still follows the language switch through `data-i18n`.
- The pressed button carries `aria-pressed="true"` and `btn--primary`; the other carries `aria-pressed="false"` and `btn--ghost`. A `[data-answer="reset"]` button inside either panel returns to the question with neither panel open.
- The "yes" panel names the address as a `mailto:` link fed by `data-cfg-email` from `org.email`. It never says the site sent anything, because the site cannot send anything.
- There is no `<form>`, no `<input>`, no `<input type="file">`, no `fetch`, no `FormData`, no `content.receipt.endpoint` and no `content.receipt.maxMb` anywhere in the repository. A future change that reintroduces an upload path changes this contract first.
- The choice is not persisted: no `localStorage`, no cookie, no query parameter. A reload starts at the question, which is the honest state for a page that keeps no record.

### 2.9 CSS classes the scripts emit (the shell must style every one)
`.ph`, `.ph--text`, `.ph--image`, `.ph--icon`, `.ph__size`, `.ph--filled`, `.is-missing`, `.is-disabled`, `.give-card`, `.give-card__title`, `.give-card__qr`, `.give-card__note`, `.give-card__name`, `.give-card__hint`, `.qr-slot`, `.bank-table`, `.bank-row`, `.bank-row--account`, `.bank-label`, `.bank-value`, `.bank-value--account`, `.copy-btn`, `.give__grid`, `.give__more`, `.contact-strip`, `.contact-strip__lead`, `.contact-strip__call`, `.contact-strip__phone`, `.map-slot`, `.map-slot--live`, `.hero-carousel`, `.hero-carousel__track`, `.hero-carousel__slide`, `.hero-carousel__dots`, `.hero-carousel__dot`, `.modal`, `.modal__backdrop`, `.modal__box`, `.modal__title`, `.modal__body`, `.modal__actions`, `.has-modal`, `.receipt-shell`, `.receipt-card`, `.receipt-card__question`, `.receipt-card__note`, `.choice-row`, `.choice`, `.receipt-answer`, `.receipt-answer__title`, `.receipt-answer__mail`, `.receipt-answer__address`, `.receipt-answer__body`, `.receipt-answer__links`, `.receipt-answer__back`, `.trust`, `.trust__title`, `.trust__points`, `.trust__closing`, `.point`, `.point__lead`, `.point__body`, `.care-list`, `.split__lead`, `.split__more`, `.brand__mark`, `.story-part`.

### 2.10 The picture strip at the top of the home page
- One `[data-cfg-slides]` node in the hero, and nothing else: the track, the slides and the dots are all built by `site.js` from `content.hero.images`.
- Each slide is a `figure.hero-carousel__slide` holding one `img`; the first carries `fetchpriority="high"` and the rest `loading="lazy"`. Slides cross-fade through `.is-active` and are marked `aria-hidden` when they are not the one on screen.
- The dots are the only control: `button.hero-carousel__dot[type="button"][data-slide="<index>"]` inside `.hero-carousel__dots[role="group"]`. The current one carries `is-active` and `aria-current="true"`, and its `aria-label` is `hero.slide` interpolated with `{n}` and `{total}`.
- The strip advances every 1000 ms, each picture fading into the next over 380 ms, and stops for good once a dot is pressed; it also holds while the pointer or focus is inside it, and it does not start at all when there is one picture, when `prefers-reduced-motion: reduce` is set, or when the tab is hidden. Nothing is persisted — a reload starts at the first picture.
- Re-rendering with the same set of `src` values only refreshes the dots, so a language switch never reloads a photograph. A genuinely different list resets to the first slide and rebuilds.
- No autoplay timer exists anywhere else on the site, and this one is the only moving thing on any page.

## 3. i18n contract (assets/js/i18n.js)

`window.I18N` exposes:
- `locales = ["en","ms"]`, `defaultLocale = "en"`
- `dict = { en: {...}, ms: {...} }` with identical key sets; a key missing from a dictionary renders as the key itself
- `t(key, vars)`: `{name}` interpolation
- `getLocale()`, `setLocale(code)`
- `apply(root)`: walks the four data-i18n* attribute kinds
- `intlLocale()`: `"en-MY"` for en, `"ms-MY"` for ms
- `number(value)` and `date(value)` formatted through `intlLocale()`

Persistence: `localStorage["triniti.lang"]` is the only thing the site stores on a visitor's device. Initial locale = stored -> `defaultLocale` -> navigator language -> `"en"`.

`setLocale` sets `document.documentElement.lang` to `"en"` or `"ms"`, re-applies, then dispatches `window` CustomEvent `"i18n:changed"` with `detail {locale}`. `site.js` responds by re-rendering the header, the footer and the gift note, so the note is never left in the previous language.

Key convention: dotted, lowercase-camel segments grouped by owner — `site.*`, `nav.*`, `section.*`, `about.*`, `storyPage.*`, `give.*`, `whatsapp.*`, `modal.*`, `map.*`, `donatePage.*`, `receiptPage.*`, `receipt.*`, `contactPage.*`, `placeholder.*`, `footer.*`, `lang.*`, `a11y.*`. Either dictionary is the list of record: do not copy a key list into this file, because a copied list drifts from the dictionaries and nobody notices until a label prints its own key.

Interpolation variables: `placeholder.size {size}`, and `hero.slide {n}` / `{total}` for the dots. The receipt page needs none: it shows no figures and no sizes any more.

`map.title` is the `title` attribute of the map iframe, and `hero.label` is the `aria-label` of the dot group and the `hero.slide` key is each dot's own — these are the keys whose job is accessibility rather than layout.

Groups that must not come back, because the pages they served are gone: `volunteer.*`, `nav.about` (the header item is `nav.story` now), `sponsorPage.*`, `giftPage.*`, `step.*`, `steps.*`, `flow.*`, `method.*`, `pay.*`, `done.*`, `form.*`, `tier.*`, `card.*` (the old four-card titles), `donate.customAmount`, `donate.other`, `contactPage.phone` (there is no landline number; the two mobiles are `contactPage.whatsapp` and `contactPage.whatsapp2`), and the upload keys `receipt.file`, `receipt.fileHint`, `receipt.send`, `receipt.sending`, `receipt.optional`, `receipt.ok`, `receipt.err`, `receipt.badEmail`, `receipt.needFile`, `receipt.tooBig`, `receipt.offline`, `receipt.or`, `receipt.helpTitle` (the page no longer has a form, a file field or a status line).

## 4. config.js (for reference)
The file assigns one global object that every script reads. Keys:
```js
{
  defaultLocale: "en",
  placeholders: "hint",       // "hint" | "blank"
  org:    { name, address, contactPerson, whatsapp, whatsapp2, whatsappUrl, email, hours, mapsUrl },
  content:{ hero{ images[], title, subtitle, ctaLabel, ctaHref, cta2Label, cta2Href },
            donation{ title, intro, pageTitle, pageSubtitle, currency,
                      qrImage, qrCaption, ewalletName,
                      bankName, accountName, accountNumber, swift, donateHref },
            cards[3],         // icon, title, body, href, modal ("contact.html"/true, "contact.html"/true, "donate.html"/false)
            trust{ title, points[], closing },
            about{ title, body, careTitle, care[], closing, closing2, storyLabel, storyHref,
                   founded, residents, registration, image, imageAlt },
            story{ lead, beganTitle, began[], beganImage, beganAlt,
                   lifeTitle, life[], lifeImage, lifeAlt },
            contactPage{ subtitle, mapEmbed },
            receipt{ title, subtitle, note },
            footer{col1..col4} }
}
```
- §0's rule holds: `org.name`, `org.address`, `org.contactPerson`, `org.whatsapp`, `org.whatsapp2`, `org.email`, `org.hours`, `org.mapsUrl`, `content.contactPage.mapEmbed`, `content.about.founded`, `content.about.residents` and `content.about.registration` are the values the home supplied. Everything else that the home has not supplied is `""`.
- `org.hours` is one string, written the way the home writes it: `9.30 am - 11.30 am, and 2.00 pm - 5.00 pm`. It is not split into opening and closing fields, because the home's day has two halves and the string says so more clearly than a schema would.
- `org.mapsUrl` is the short `maps.app.goo.gl` link the home supplied, which is what **Open map** opens; `content.contactPage.mapEmbed` is the Google Maps embed address for the frame itself. They are separate on purpose: one is for a person's phone, the other for the iframe.
- The bank details and the QR path are empty on purpose; an empty value renders as a placeholder box.
- `content.hero.images` is an array of `{ src, alt }`, one entry per picture in the strip; `content.hero.image` / `imageAlt` are gone. An empty entry (or an empty array) leaves the dashed box in the hero.
- The card icons are files under `assets/img/` (`icon-sponsor.svg`, `icon-gift.svg`, `icon-give.svg`), drawn for this site in the same burnt orange the buttons use. The About picture is `assets/img/about.jpg`; the story page has `assets/img/story-began.jpg` and `assets/img/story-life.jpg`; `assets/img/logo.png` is the header mark.
- There is no `content.logo`. The header mark is a fixed file, `assets/img/logo.png` — the trinity knot lifted from the printed logo and cut clean of its curved lettering, so the same picture works under an English or a Malay name — and the name and tagline beside it stay dictionary text (`site.name`, `site.tagline`).
- `content.trust` and `content.about.care` are lists of `{ lead, body }`; `content.story.began` and `content.story.life` are lists of plain paragraphs. A list item is written with `textContent`, so no wording in `config.js` can inject HTML.
- The About block prints two closing paragraphs, `content.about.closing` and `content.about.closing2`, because the home's text ends on a second, shorter line. Both are plain strings; an empty `closing2` prints nothing but leaves the gap it would have taken, so clear it only together with the markup.
- There is no `content.programs`, no `org.phone`, no `api` object, no base URL, no polling interval, no `content.receipt.endpoint` and no `content.receipt.maxMb`. Those keys are gone and must not be reintroduced.

## 5. Visual direction
Warm, bright, and trustworthy — a children's home, not a startup landing page and not an institution's annual report. Burnt orange `--orange-700: #9a3407` as the primary on a warm paper `--paper: #fffaf4`, cream `--cream-50: #fff7f0` grounds for the trust block and the contact strip, honey `--honey-50: #fffbea` behind the account number, ink `--ink-900: #24180f` for text, and one hotter accent `--amber-500: #f59e0b` used sparingly (the focus ring, the trust bullets). White cards on the paper ground, `--r-md` / `--r-lg` / `--r-pill` radii, one sticky header that stays put while the page scrolls. The home page's hero is a cross-fading strip of the home's own photographs behind four small dots — the only motion on the site, and it stops when asked. Where a picture belongs and none has been supplied the page ships an empty dashed placeholder box, and the design must look deliberate with the boxes in place, because that is how it ships. Shell max width 1160px, fluid type with `clamp()`, the three-card block, the giving block, the trust block, the contact grid, the receipt card and both story halves collapsing to a single column on narrow screens, generous whitespace, motion removed under `prefers-reduced-motion: reduce`. A placeholder box and a disabled link must both be distinguishable at a glance, and neither may look like an error. The map frame is the one place where a third party draws on the page: it sits in the same rounded slot as any image would, edge to edge, with no browser-chrome look of its own.
