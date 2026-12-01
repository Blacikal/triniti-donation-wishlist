# BUILD CONTRACT — Triniti Donation Site

Frozen interface. Every file is written against this file; do not change it without changing the pages that depend on it.
Repo root: the folder that holds `index.html` and the other three pages.

## 0. Non-negotiables
- Static site. No build step, no bundler, no frameworks, no CDN, no external fonts, no npm dependencies. Nothing in the published folder is compiled.
- **Four pages**, all at the repository root: `index.html` (hero, the giving block, the three-card "Lend a Hand" block, about), `donate.html` (the giving block on its own page: e-wallet QR and bank account, larger, with a copy button), `receipt.html` (upload proof of a payment already made), `contact.html` (address, contact person, both WhatsApp numbers, email, visiting hours, map slot).
- Two UI languages only: English (default) and Bahasa Melayu. Both dictionaries live in `assets/js/i18n.js`; there is no third locale, no locale file on disk, and no language-specific page.
- **No data layer.** No JSON data file, no remote list, no polling timer, no API base URL. Every string, image path and link target comes from `assets/js/config.js`. The published pages never fetch anything.
- **One deliberate exception: the receipt upload.** `receipt.html` posts one multipart form, and only when the donor presses Send, to the optional Cloudflare Worker in `backend/`. That folder is not part of the static site: it is deployed separately, it forwards the file to the home's e-mail address, and it stores nothing. With `content.receipt.endpoint` empty — the shipped state — nothing is posted at all and the form renders disabled. Do not add a second server-side piece.
- **No general form anywhere on the site.** No amount picker, no details form for a donation, no message box, no wizard, no step to complete. The interactions are: the copy-to-clipboard button, the language switch, the gift note, and the receipt upload.
- Must work on any static host (GitHub Pages, `main` branch, repository root) and under `python -m http.server`, and must also render correctly from `file://`. The receipt upload needs a real origin; under `file://` it falls back to the e-mail address.
- Accessible: semantic landmarks, visible focus, AA contrast, `aria-*` on the language switcher and on the gift note (`role="dialog"`, `aria-modal`, labelled title, Escape to close, focus returned to the card that opened it), honest disabled states rather than dead links, honours `prefers-reduced-motion`.
- No invented facts about the home. Every `org` and `content` value the home has not supplied ships as `""`; `site.js` turns an empty value into a placeholder box. The written-in values are the ones the home itself supplied: name, address, contact person, both mobile numbers, e-mail address, founding year, number of children, registration number, and the draft wording of the story.

## 1. File ownership
- index.html, donate.html, receipt.html, contact.html, assets/css/style.css  -> pages and shell
- assets/js/site.js               -> shared header and footer, declarative content, placeholder rendering, WhatsApp link resolution, the gift note
- assets/js/i18n.js               -> en + ms dictionaries, runtime switching, `document.documentElement.lang`
- assets/js/give.js               -> the copy-account button, and its disabled state
- assets/js/receipt.js            -> the receipt form: validation, the one POST, its status messages
- assets/js/config.js             -> every editable string, image and NGO fact (single source of page text)
- backend/worker.js, backend/wrangler.toml, backend/README.md -> the optional receipt forwarder; not published with the site

Classic scripts, no modules, loaded in this order at the end of `<body>`:
- index.html: config.js -> i18n.js -> site.js -> give.js
- donate.html: config.js -> i18n.js -> site.js -> give.js
- receipt.html: config.js -> i18n.js -> site.js -> receipt.js
- contact.html: config.js -> i18n.js -> site.js

A page whose own script is missing must still render its static text, because `i18n.js` and `site.js` do the shared work. `give.js` degrades to a permanently disabled button when absent; `receipt.js` degrades to a form that does nothing, which is why the shipped endpoint is empty and the e-mail address is shown in plain markup beside it.

## 2. DOM contract

### 2.1 Interface strings
Static text carries `data-i18n="key"` (textContent), `data-i18n-html="key"` (innerHTML), `data-i18n-aria="key"` (aria-label), `data-i18n-placeholder="key"` (placeholder attribute). All four kinds are applied by `I18N.apply(root)`.

### 2.2 Language switcher
- `#lang-switcher` in the header and `#lang-switcher-footer` in the footer are both rendered by `site.js`, never hand-written in the HTML.
- Each holds exactly two `<button type="button">` elements, `data-locale="en"` and `data-locale="ms"`, inside a wrapper with `role="group"` and `data-i18n-aria="lang.label"`.
- The current language's button carries `aria-pressed="true"`. There is no third button.

### 2.3 Declarative content
Markup hooks read by `site.js`; the value comes from `config.js`:
- `data-cfg="path.to.value"` — text. Non-empty string -> textContent. `null` -> the node is removed from the DOM. Empty string -> the node keeps its place, gains `is-missing`, and shows the hint.
- `data-cfg-href="path.to.value"` — link target. Empty or null -> `disableLink`: `href` removed, `aria-disabled="true"`, `tabindex="-1"`, `is-disabled` class.
- `data-cfg-img="path"` with `data-cfg-alt="path"` and `data-ph-size="1200x900"` — image slot. Always starts as a dashed `ph ph--image` box; when the path is filled it becomes an `<img>` and gains `ph--filled`; until then it shows `placeholder.image` and `placeholder.size` with the suggested size from `data-ph-size` (1200x900 on the hero, 1000x750 in the about split, 900x900 in the QR slot, 64x64 on a card icon, 48x48 on the header mark, 1200x800 on the map).
- `data-cfg-whatsapp` — a node that *becomes* the WhatsApp link: when the number is filled, the node gets the resolved `href`, loses `is-missing`, and its text becomes the number as written; while it is empty, the node is dealt with as described under 2.4. `data-cfg-whatsapp="2"` reads `org.whatsapp2` instead of `org.whatsapp`.
- `data-cfg-row="path"` — a whole table row that is removed from the DOM when the value is empty. Used for `content.donation.swift`: a placeholder line for a SWIFT code would only add a row nobody can use.
- `data-cfg-list="path.to.array"` — footer link columns. An empty array draws two placeholder rows.
- `data-whatsapp-row` — a container around a `data-cfg-whatsapp` node; when that number is empty the whole container is removed rather than left as a grey stub. Used for the two contact rows.
- `data-modal-card="<index>"` — a card that opens the gift note instead of following its link, when `content.cards[<index>].modal === true`.
- `data-modal-close` — anything that closes the gift note (the backdrop and the Close button).
- `placeholders: "hint"` writes the hint words (`placeholder.todo`, "To be filled in"); `placeholders: "blank"` keeps the dashed box but leaves it empty so the layout keeps its height.

### 2.4 The WhatsApp sentinels
Any `href` in `config.js` written as `"#whatsapp"` is resolved at render time into `https://wa.me/<digits>`, built from `org.whatsapp`; `"#whatsapp2"` builds it from `org.whatsapp2`:
- digits only, everything else dropped;
- one leading `0` is read as a Malaysian number and becomes `60`;
- a number that already starts with `60` is passed through.

`org.whatsappUrl`, when filled, overrides the link built from `org.whatsapp` only — a custom link is about the main number. The home gave two mobile numbers, so both are WhatsApp numbers; neither is a landline and `org.phone` no longer exists.

When a number does not resolve, the link does not sit there half-alive: a `data-cfg-whatsapp` node inside a `[data-whatsapp-row]` container takes the whole row with it, and a bare node falls back to `disableLink` plus the `whatsapp.missing` title.

### 2.5 The gift note
`site.js` renders one `#gift-note` element into `<body>` on every page: a `.modal` holding `.modal__backdrop[data-modal-close]` and `.modal__box[role="dialog"][aria-modal="true"][aria-labelledby="gift-note-title"]`, a `#gift-note-title`, a body paragraph, and two actions — an `a.btn--primary` to `contact.html` and a `button.btn--ghost[data-modal-close]`.

- It is rendered once and kept in the page so its wording follows the language switch; `[hidden]` keeps it out of sight until a card is clicked.
- Clicking a `[data-modal-card]` whose config entry has `modal: true` calls `preventDefault` and opens the note; the card's own `href` is left pointing at `contact.html`, so a visitor without JavaScript still lands on the contact page.
- Escape closes it, `[data-modal-close]` closes it, `body.has-modal` stops the page behind it from scrolling, and focus returns to the card that opened it.
- The wording is dictionary text (`modal.giftTitle`, `modal.giftBody`, `modal.goto`, `modal.close`), never config.js — this note is the site speaking, not the home.

Sponsorship and gifts of things have no page of their own and no form. Their cards and their footer links lead to `contact.html`, which carries the address, both WhatsApp numbers and the visiting hours together — one place to write to. The Donate card and footer link lead to `donate.html`.

### 2.6 Element ids each page must provide
- Every page: `#site-header`, `#main`, `#site-footer`, `#year`, `#last-updated`.
- index.html: `#hero-cta` (its `href` ships as `donate.html`, and `content.hero.ctaHref` replaces it), `#donate` (the anchor the header's About link and the "#donate" target use), `#account-number` (the `<dd>` carrying the account digits), `#copy-account` (the copy button), and the three `[data-modal-card]` cards.
- donate.html: `#account-number`, `#copy-account`.
- receipt.html: `#receipt-form`, `#r-name`, `#r-email`, `#r-amount`, `#r-date`, `#r-file`, `#r-file-hint`, `#receipt-send`, `#receipt-status`, `#receipt-mail`.
- contact.html: no script-bound ids beyond the shared ones.

`give.js` binds through `data-copy-target="account-number"` rather than through the button id, so a second button can be added by copying the markup.

### 2.7 The giving block
- Two cards side by side on a wide screen, stacked on a phone. The first holds the e-wallet QR slot; the second holds the bank table.
- The bank table is a `<dl class="bank-table">` of `.bank-row` pairs: bank name, account name, account number, and an optional SWIFT row. Labels are i18n; values are config.
- The copy button reads the account number from `#account-number`'s `data-cfg` path, so what is copied is exactly what is displayed. While `content.donation.accountNumber` is empty or has no digits, the button carries `disabled` and `aria-disabled="true"` — it never copies an empty string.
- Copying uses `navigator.clipboard.writeText` where the origin allows it and falls back to a hidden `<textarea>` plus `document.execCommand("copy")` under `file://`. The label flashes `give.copied` for 2000 ms, then returns to `give.copy`.
- The block writes nothing to the browser: no `localStorage`, no `sessionStorage`, no cookie, no rewrite of the page address.

### 2.8 The receipt form
- The form is `method="post"`, `enctype` multipart, and posts to `content.receipt.endpoint`. The file field accepts images and PDFs; the page checks the size against `content.receipt.maxMb` before sending, and the worker checks it again.
- Only the file is required. A receipt with no name on it is still a receipt the home can use.
- The endpoint is read at submit time, not at load time, so a caretaker can paste the URL and reload without touching the script.
- Empty endpoint -> the Send button carries `disabled` and `aria-disabled="true"` and `#receipt-status` carries the `receipt.offline` message with the home's e-mail address in it. The address is also a `mailto:` link in the aside, so the page is useful before the worker exists.
- Success shows `receipt.ok` and resets the form. Failure shows `receipt.err` with the e-mail address as the fallback. The reason stays in the worker's log; the page never prints a stack trace at a donor.
- "Not connected yet" is a state of the page, not a failure: it is written in `.receipt-status--note` ink, while `.receipt-status--err` red is kept for something that actually went wrong. A donor never sees red for a decision the home made.
- Nothing about the upload is stored: no `localStorage`, no cookie, no copy of the file anywhere on the site.

### 2.9 CSS classes the scripts emit (the shell must style every one)
`.ph`, `.ph--text`, `.ph--image`, `.ph--icon`, `.ph__size`, `.ph--filled`, `.is-missing`, `.is-disabled`, `.give-card`, `.give-card__title`, `.give-card__qr`, `.give-card__note`, `.give-card__name`, `.give-card__hint`, `.qr-slot`, `.bank-table`, `.bank-row`, `.bank-row--account`, `.bank-label`, `.bank-value`, `.bank-value--account`, `.copy-btn`, `.give__grid`, `.give__more`, `.contact-strip`, `.modal`, `.modal__backdrop`, `.modal__box`, `.modal__title`, `.modal__body`, `.modal__actions`, `.has-modal`, `.receipt-card`, `.receipt-form`, `.receipt-grid`, `.receipt-aside`, `.receipt-aside__title`, `.receipt-aside__body`, `.receipt-aside__mail`, `.receipt-status`, `.receipt-status--ok`, `.receipt-status--note`, `.receipt-status--err`, `.field`, `.field--file`, `.field__label`, `.field__optional`, `.field__input`, `.field__hint`, `.radio-row`.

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

Key convention: dotted, lowercase-camel segments grouped by owner — `site.*`, `nav.*`, `section.*`, `about.*`, `give.*`, `whatsapp.*`, `modal.*`, `donatePage.*`, `receiptPage.*`, `receipt.*`, `contactPage.*`, `placeholder.*`, `footer.*`, `lang.*`, `a11y.*`. Either dictionary is the list of record: do not copy a key list into this file, because a copied list drifts from the dictionaries and nobody notices until a label prints its own key.

Interpolation variables: `placeholder.size {size}`, and on the receipt page `{size}` and `{email}` (`receipt.fileHint`, `receipt.tooBig`, `receipt.err`, `receipt.offline`).

Groups that must not come back, because the pages they served are gone: `volunteer.*`, `sponsorPage.*`, `giftPage.*`, `step.*`, `steps.*`, `flow.*`, `method.*`, `pay.*`, `done.*`, `form.*`, `tier.*`, `card.*` (the old four-card titles), `donate.customAmount`, `donate.other`, `contactPage.phone` (there is no landline number; the two mobiles are `contactPage.whatsapp` and `contactPage.whatsapp2`).

## 4. config.js (for reference)
The file assigns one global object that every script reads. Keys:
```js
{
  defaultLocale: "en",
  placeholders: "hint",       // "hint" | "blank"
  org:    { name, address, contactPerson, whatsapp, whatsapp2, whatsappUrl, email, hours, mapsUrl },
  content:{ logo, hero{ image, imageAlt, title, subtitle, ctaLabel, ctaHref, cta2Label, cta2Href },
            donation{ title, intro, pageTitle, pageSubtitle, currency,
                      qrImage, qrCaption, ewalletName,
                      bankName, accountName, accountNumber, swift, donateHref },
            cards[3],         // icon, title, body, href, modal ("contact.html"/true, "contact.html"/true, "donate.html"/false)
            about{ body, founded, residents, registration, image, imageAlt },
            contactPage{ subtitle, mapImage, mapAlt },
            receipt{ title, subtitle, endpoint, note, maxMb },
            footer{col1..col4} }
}
```
- §0's rule holds: `org.name`, `org.address`, `org.contactPerson`, `org.whatsapp`, `org.whatsapp2`, `org.email`, `content.about.founded`, `content.about.residents` and `content.about.registration` are the values the home supplied. Everything else that the home has not supplied is `""`.
- `org.hours`, `org.mapsUrl`, the bank details, the QR path and `content.receipt.endpoint` are empty on purpose. An empty value renders as a placeholder box; an empty endpoint keeps the receipt form disabled with the e-mail fallback showing.
- There is no `content.programs`, no `org.phone`, no `api` object, no base URL and no polling interval. Those keys are gone and must not be reintroduced.

## 5. Visual direction
Warm, bright, and trustworthy — a children's home, not a startup landing page and not an institution's annual report. Deep green `--green-700: #0a6f4a` as the primary on a warm paper `--paper: #fffdf8`, mint `--mint-50: #f1fbf5` grounds for the giving block and the contact strip, butter `--butter-50: #fff9ea` behind the account number, ink `--ink-900: #15241d` for text, and one warm accent `--sun-500: #f4a715` used sparingly (the focus ring, the amount row). White cards on the paper ground, `--r-md` / `--r-lg` / `--r-pill` radii, one sticky header that stays put while the page scrolls. Where an icon or photograph belongs the page ships an empty dashed placeholder box until a real image is supplied — the design must look deliberate with the boxes in place, because that is how it ships. Shell max width 1160px, fluid type with `clamp()`, the three-card block, the giving block, the contact grid and the receipt form collapsing to a single column on narrow screens, generous whitespace, motion removed under `prefers-reduced-motion: reduce`. A placeholder box and a disabled link must both be distinguishable at a glance, and neither may look like an error.
