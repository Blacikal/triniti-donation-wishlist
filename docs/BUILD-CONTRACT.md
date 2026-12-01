# BUILD CONTRACT — Triniti Donation Site

Frozen interface. Every file is written against this file; do not change it without changing the pages that depend on it.
Repo root: the folder that holds `index.html` and the other two pages.

## 0. Non-negotiables
- Pure static site. No build step, no bundler, no frameworks, no CDN, no external fonts, no npm dependencies.
- **Three pages**, all at the repository root: `index.html` (hero, the giving block, the three-card "Lend a Hand" block, about, two program sections), `donate.html` (the giving block on its own page: e-wallet QR and bank account, larger, with a copy button), `contact.html` (address, phone, WhatsApp, email, hours, map slot, two detail rows).
- Two UI languages only: English (default) and Bahasa Melayu. Both dictionaries live in `assets/js/i18n.js`; there is no third locale, no locale file on disk, and no language-specific page.
- **No data layer and no backend.** Nothing is fetched, nothing is posted: no JSON data file, no remote list, no polling timer, no `fetch`, no `XMLHttpRequest`, no API base URL. Every string, image path and link target comes from `assets/js/config.js`.
- **No form anywhere on the site.** No amount picker, no details form, no message box, no wizard, no step to complete. The only interaction is the copy-to-clipboard button on the account number.
- Must work on any static host (GitHub Pages, `main` branch, repository root) and under `python -m http.server`, and must also render correctly from `file://`.
- Accessible: semantic landmarks, visible focus, AA contrast, `aria-*` on the language switcher, honest disabled states rather than dead links, honours `prefers-reduced-motion`.
- No invented facts about the home. Every `org` and `content` value that the home has not supplied ships as `""`; `site.js` turns an empty value into a placeholder box. The only written-in values are the ones taken from the home's own profile sheet: name, address, founding year, number of children, registration number, and the draft wording of the story.

## 1. File ownership
- index.html, donate.html, contact.html, assets/css/style.css  -> pages and shell
- assets/js/site.js               -> shared header and footer, declarative content, placeholder rendering, WhatsApp link resolution
- assets/js/i18n.js               -> en + ms dictionaries, runtime switching, `document.documentElement.lang`
- assets/js/give.js               -> the copy-account button, and its disabled state. No other page script exists.
- assets/js/config.js             -> every editable string, image and NGO fact (single source of page text)

Classic scripts, no modules, loaded in this order at the end of `<body>`:
- index.html: config.js -> i18n.js -> site.js -> give.js
- donate.html: config.js -> i18n.js -> site.js -> give.js
- contact.html: config.js -> i18n.js -> site.js

A page whose own script is missing must still render its static text, because `i18n.js` and `site.js` do the shared work. `give.js` is the only page script, and it degrades to a permanently disabled button when absent.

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
- `data-cfg-img="path"` with `data-cfg-alt="path"` and `data-ph-size="1200x900"` — image slot. Always starts as a dashed `ph ph--image` box; when the path is filled it becomes an `<img>` and gains `ph--filled`; until then it shows `placeholder.image` and `placeholder.size` with the suggested size from `data-ph-size` (1200x900 on the hero, 1000x750 in the about and program splits, 900x900 in the QR slot, 64x64 on a card icon, 48x48 on the header mark).
- `data-cfg-whatsapp` — a node that *becomes* the WhatsApp link: when `org.whatsapp` is filled, the node gets the resolved `href`, loses `is-missing`, and its text becomes the number as written; while it is empty, the node keeps `is-missing`, is disabled, and carries the `title` from `whatsapp.missing`.
- `data-cfg-row="path"` — a whole table row that is removed from the DOM when the value is empty. Used for `content.donation.swift`: a placeholder line for a SWIFT code would only add a row nobody can use.
- `data-cfg-list="path.to.array"` — footer link columns. An empty array draws two placeholder rows.
- `placeholders: "hint"` writes the hint words (`placeholder.todo`, "To be filled in"); `placeholders: "blank"` keeps the dashed box but leaves it empty so the layout keeps its height.

### 2.4 The WhatsApp sentinel
Any `href` in `config.js` written as `"#whatsapp"` is resolved at render time into `https://wa.me/<digits>`, built from `org.whatsapp`:
- digits only, everything else dropped;
- one leading `0` is read as a Malaysian number and becomes `60`;
- a number that already starts with `60` is passed through.

`org.whatsappUrl`, when filled, overrides the built link entirely. When no number resolves, every such link is disabled by the same `disableLink` path as an empty href — a WhatsApp button never silently does nothing, and the missing number is visible rather than guessed.

Sponsorship and gifts of things have no page of their own: their cards and their footer links lead to `contact.html`, which carries the address, the phone number, the WhatsApp number and the visiting hours together — one place to write to. The Donate card and footer link lead to `donate.html`. The "Talk to us on WhatsApp" button at the foot of `donate.html` still points at `#whatsapp`, because there a message really is the whole interaction.

### 2.5 Element ids each page must provide
- Every page: `#site-header`, `#main`, `#site-footer`, `#year`, `#last-updated`.
- index.html: `#hero-cta` (its `href` ships as `donate.html`, and `content.hero.ctaHref` replaces it), `#donate` (the anchor the header's About/Donate links and the "#donate" target use), `#account-number` (the `<dd>` carrying the account digits), `#copy-account` (the copy button).
- donate.html: `#account-number`, `#copy-account`.
- contact.html: no script-bound ids beyond the shared ones.

`give.js` binds through `data-copy-target="account-number"` rather than through the button id, so a second button can be added by copying the markup.

### 2.6 The giving block
- Two cards side by side on a wide screen, stacked on a phone. The first holds the e-wallet QR slot; the second holds the bank table.
- The bank table is a `<dl class="bank-table">` of `.bank-row` pairs: bank name, account name, account number, and an optional SWIFT row. Labels are i18n; values are config.
- The copy button reads the account number from `#account-number`'s `data-cfg` path, so what is copied is exactly what is displayed. While `content.donation.accountNumber` is empty or has no digits, the button carries `disabled` and `aria-disabled="true"` — it never copies an empty string.
- Copying uses `navigator.clipboard.writeText` where the origin allows it and falls back to a hidden `<textarea>` plus `document.execCommand("copy")` under `file://`. The label flashes `give.copied` for 2000 ms, then returns to `give.copy`.
- The block writes nothing to the browser: no `localStorage`, no `sessionStorage`, no cookie, no rewrite of the page address.

### 2.7 CSS classes the scripts emit (the shell must style every one)
`.ph`, `.ph--text`, `.ph--image`, `.ph--icon`, `.ph__size`, `.ph--filled`, `.is-missing`, `.is-disabled`, `.give-card`, `.give-card__title`, `.give-card__qr`, `.give-card__note`, `.give-card__name`, `.give-card__hint`, `.qr-slot`, `.bank-table`, `.bank-row`, `.bank-row--account`, `.bank-label`, `.bank-value`, `.bank-value--account`, `.copy-btn`, `.give__grid`, `.give__more`, `.contact-strip`.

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

`setLocale` sets `document.documentElement.lang` to `"en"` or `"ms"`, re-applies, then dispatches `window` CustomEvent `"i18n:changed"` with `detail {locale}`.

Key convention: dotted, lowercase-camel segments grouped by owner — `site.*`, `nav.*`, `section.*`, `about.*`, `give.*`, `whatsapp.*`, `donatePage.*`, `contactPage.*`, `placeholder.*`, `footer.*`, `lang.*`, `a11y.*`. Either dictionary is the list of record: do not copy a key list into this file, because a copied list drifts from the dictionaries and nobody notices until a label prints its own key.

Interpolation variables: `placeholder.size {size}`. There is no other interpolated key.

Groups that must not come back, because the pages they served are gone: `volunteer.*`, `sponsorPage.*`, `giftPage.*`, `step.*`, `steps.*`, `flow.*`, `method.*`, `pay.*`, `done.*`, `form.*`, `tier.*`, `card.*` (the old four-card titles), `donate.customAmount`, `donate.other`.

## 4. config.js (for reference)
The file assigns one global object that every script reads. Keys:
```js
{
  defaultLocale: "en",
  placeholders: "hint",       // "hint" | "blank"
  org:    { name, address, phone, whatsapp, whatsappUrl, email, hours, mapsUrl },
  content:{ logo, hero{ image, imageAlt, title, subtitle, ctaLabel, ctaHref, cta2Label, cta2Href },
            donation{ title, intro, pageTitle, pageSubtitle, currency,
                      qrImage, qrCaption, ewalletName,
                      bankName, accountName, accountNumber, swift, donateHref },
            cards[3],         // icon, title, body, href: "contact.html", "contact.html", "donate.html"
            about{ body, founded, residents, registration, image, imageAlt },
            programs[2],      // image, imageAlt, title, body
            contactPage{ subtitle, mapImage, mapAlt },
            footer{col1..col4} }
}
```
- §0's rule holds: `org.name`, `org.address`, `content.about.founded`, `content.about.residents` and `content.about.registration` are the written-in values from the profile sheet. Everything else that the home has not supplied is `""`.
- `org.phone`, `org.whatsapp`, `org.email`, `org.hours`, the bank details and the QR path are empty on purpose. An empty value renders as a placeholder box, and every WhatsApp link stays disabled.
- There is no `api` object, no base URL and no polling interval. Those keys are gone and must not be reintroduced.

## 5. Visual direction
Warm, trustworthy, and light — a children's home, not a startup landing page and not an institution's annual report. Deep green `#12694d` as the primary, on cream `#fbf8f2` grounds, with a mint `#eaf6ee` for the giving block, ink `#16211c` for text, and a warm ochre `#b8862b` used only as a single accent line. White cards on the cream ground, `--r-lg` / `--r-pill` radii, one sticky header. Where an icon or photograph belongs the page ships an empty dashed placeholder box until a real image is supplied — the design must look deliberate with the boxes in place, because that is how it ships. Shell max width 1120px, fluid type with `clamp()`, the three-card block and the giving block collapsing to a single column on narrow screens, generous whitespace, motion removed under `prefers-reduced-motion: reduce`. A placeholder box and a disabled link must both be distinguishable at a glance, and neither may look like an error.
