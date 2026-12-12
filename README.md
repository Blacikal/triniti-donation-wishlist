# Triniti Digital Donation Site

A small static website for **Rumah Kanak-Kanak Triniti**, a children's home in Petaling Jaya, Malaysia: what the home is, and the ways a stranger can help it without phoning the office first.

It is built for two kinds of people. Donors get a fast, honest page that still works on an old phone with a weak connection. The people who look after the home get a site they never type into: every word on it comes from one configuration file, and nothing on the site is entered through the site itself — not even a receipt file, which goes to the home's own e-mail because this site has nowhere to keep it.

**Live site:** https://blacikal.github.io/triniti-donation-wishlist/ — published from branch `main` by GitHub Pages. The address follows the repository name, so rename the repository only if you also update this line.

---

## What the site does

- **Five pages, one story** — the home, the home's own history, the ways to give, the receipt question, and how to reach it.
- **The home page opens on the home's own photographs** — four pictures from the outings the children have taken, cross-fading behind four small dots. The dots are the only control: press one and the strip stops where you put it. It also stops for `prefers-reduced-motion`, holds still while the pointer or focus is inside it, and never starts on a page with one picture or in a hidden tab. Nothing about it is stored, so a reload starts again at the first photograph.
- **Giving comes first** — the e-wallet QR and the bank account sit directly under the hero on the home page, before any story. Two things to read, nothing to fill in. Directly under them sits a trust block — the five registrations and audits the home can point to — and the same block appears on the donate page, written once in `content.trust` so the two can never drift apart.
- **Three cards on the home page** — titled *Lend a Hand*: **Sponsor A Child**, **Gift Of Love**, **Donate**. The first two cannot be done on a website, so a click opens a short note saying so — in English or Malay, following the header switch — with one button to the contact page. The third card opens the donate page.
- **No form, no wizard, no amount picker** — the donate page is the QR and the account number, plus a copy button. There is no step to complete and nothing is submitted anywhere.
- **A receipt page that asks instead of pretending** — a donor who has already paid needs to get the proof to the home, and this site cannot receive a file. So the page asks the question and, if the answer is yes, shows the home's e-mail address. Nothing is uploaded and nothing is stored. See [The receipt question](#the-receipt-question).
- **Two languages** — English (default) and Bahasa Melayu, switched from the header and remembered in the browser. That choice is the only thing the site stores on a visitor's device: `localStorage`, key `triniti.lang`.
- **An About block and an Our story page** — the home's own words. About carries the four things every child is given and a link to `story.html`, which tells the founding and an ordinary week in full, with a picture beside each half.
- **Zero hosting cost** — plain files on GitHub Pages. No database, no monthly bill, no server to keep alive.
- **No build step** — no npm, no bundler, no framework, no CDN, no external fonts. What is in the repository is what the browser runs.

---

## The five pages

The site is five pages and two languages — English and Bahasa Melayu — and every page shares the same header, footer and language buttons.

| Page | What it is for |
| --- | --- |
| `index.html` | The home page. A picture strip, the giving block (QR + bank account), the trust block, the three *Lend a Hand* cards, and an About block. |
| `story.html` | *Our story* — how the home began in 1999, and what a week there looks like now. |
| `donate.html` | The same giving block on its own page, larger, with the trust block under it: e-wallet QR and bank transfer with a copy button, then a way to reach the home. |
| `receipt.html` | One question — is there a receipt to send? — and, if yes, the e-mail address to send it to. |
| `contact.html` | How to reach the home. Address, the person to contact, both WhatsApp numbers, email, visiting hours, and the live Google map. |

---

## Architecture in one screen

Everything is static, and the browser does all the work. Each page loads plain classic scripts from the repository — no modules, no build step, no CDN, and no network request of its own.

```
index.html runs these, in this order, at the end of <body>:
  assets/js/config.js   -> the content: NGO facts, every editable string and image
  assets/js/i18n.js     -> the English and Bahasa Melayu dictionaries
  assets/js/site.js     -> renders the shared header and footer, applies declarative
                           content, and runs the gift note on the two cards
  assets/js/give.js     -> the copy-account button (the only interaction on the site)

story.html   runs config.js, i18n.js, site.js, and no page script.
donate.html  runs config.js, i18n.js, site.js, then give.js.
receipt.html runs config.js, i18n.js, site.js, then receipt.js.
contact.html runs config.js, i18n.js, site.js, and no page script.

assets/js/config.js  = the only code file a caretaker should need to edit
```

There is no list to load, no data file, no background timer and no polling anywhere on the site — every page is complete the moment the HTML, the CSS and the scripts arrive. Nothing on the site ever sends a form, a file or a fetch: there is no code path that could.

**Two languages, one file.** The site is read in English and in Bahasa Melayu, so the prose in `config.js` is written twice in place — `{ en: "...", ms: "..." }` — and a list is a whole pair of arrays. `site.js` picks the half that matches the language buttons at draw time, so nothing is duplicated into a second file and switching language re-reads the prose. Links, image paths, phone numbers and yes/no flags are written once, because they read the same in both. Interface labels (buttons, field names, captions) live in `assets/js/i18n.js` instead.

`assets/js/give.js` does one thing: it copies the account number to the clipboard and says "Copied" for two seconds. While the account number is empty the button stays disabled rather than copying nothing. The script sends no request and writes nothing to the page address.

---

## The receipt question

The home needs the proof of a payment to record a donation and to thank the donor. This site cannot take a file, so `receipt.html` does not offer a form that would fail. It asks one question:

- **"Yes, I have a receipt"** reveals the home's e-mail address, `org.email` in `config.js`, as a `mailto:` link. The donor attaches the screenshot or PDF from their own bank or e-wallet app.
- **"No, I have a question"** points at the donate page and the contact page instead.

There is no upload, no endpoint to configure, and no server anywhere in the repository. Nothing is written to storage either, so a reload starts at the question again — which is the honest state for a page that keeps no record of anything.

---

## How placeholder content works

Every editable value in `assets/js/config.js` ships as an empty string, and `assets/js/site.js` decides what to draw on the page.

| In `assets/js/config.js` | On the page |
| --- | --- |
| A non-empty string | the text, or the image |
| `""` | a dashed box carrying the hint "To be filled in" |
| `null` in a text slot | that node is removed from the page entirely |

- `placeholders: "hint"` writes the hint words. `placeholders: "blank"` keeps the dashed box but leaves it empty, so the layout keeps its height.
- Images are always dashed and labelled until a path is filled in. The label reads "Image · Suggested size", followed by the size the page asks for in the element's `data-ph-size` attribute — 1000x750 in the About split, 900x900 in the QR slot, 64x64 on a card icon.
- An empty list — `content.footer.col1Links` — draws two dashed rows.
- The hint words are dictionary entries (`placeholder.todo`, `placeholder.image`, `placeholder.size`), so they appear in the visitor's language.
- A link whose `href` value is empty is disabled: no `href`, `aria-disabled="true"`, and no keyboard tab stop.

### Links that open WhatsApp

Any `href` in `config.js` written as `"#whatsapp"` becomes the home's `wa.me` link, built once from `org.whatsapp`; `"#whatsapp2"` builds it from `org.whatsapp2`. The home gave two mobile numbers, so both are WhatsApp numbers and both are shown as links on the contact page. A number is written the way a person writes it — `012-345 6789` or `+60 12-345 6789` — and `site.js` keeps the digits, turning one leading `0` into the `60` country code. While a number is empty, every link to it disappears from the page rather than sitting there greyed out.

The same number is printed beside "Questions?" at the foot of every page. There it is a `tel:` link, so tapping it on a phone starts a call; the digits still come from `org.whatsapp`, so the dial link and the WhatsApp link are the same value typed once.

The markup hooks are `data-cfg` (text), `data-cfg-href` (link target), `data-cfg-img` plus `data-cfg-alt` and `data-ph-size` (image slot), `data-cfg-slides` (the home page's picture strip, from an array of paths), `data-cfg-frame` (a live Google Maps embed, with `data-ph-size` used for the fallback box), `data-cfg-email` (a node that shows the address and mails it) and `data-cfg-email-link` (a link that only mails it), `data-cfg-whatsapp` (a node that shows the number and links to it; `="2"` for the second number), `data-cfg-tel` (the same number as a `tel:` link; `="2"` for the second number), `data-cfg-row` (a whole row that disappears when its value is empty), `data-cfg-list` (footer link columns), `data-email-row`, `data-whatsapp-row` and `data-cfg-tel-row` (a row that disappears when its address or number is empty), and `data-modal-card` (a card that opens the gift note instead of navigating).

### The picture strip

The top of the home page is `#hero-slides`, one empty element carrying `data-cfg-slides="content.hero.images"`. `site.js` builds everything inside it: one `figure` per entry of that array, each holding one `img`, and one dot per entry. The first picture loads eagerly and the rest lazily.

The strip turns over once a second, with a short cross-fade between pictures, and stops for good the moment a dot is pressed — a visitor who has chosen a picture is not made to lose it. It also holds while the pointer or the keyboard focus is inside it, does not start at all under `prefers-reduced-motion: reduce` or in a background tab, and needs at least two pictures to run. Switching language re-words the dots (`hero.slide`, `hero.label`) without reloading a photograph, because the strip is only rebuilt when the list of paths actually changes. Nothing is written to the browser: a reload starts at the first picture.

The four photographs, the About picture and the two pictures on the story page are files under `assets/img/`, and the three card icons are small SVGs drawn for this site in the same burnt orange the buttons use. To change a picture, replace the file or point the `src` at another path — there is no build step and no resizing step.

The header mark is `assets/img/logo.png`: the home's own trinity knot, lifted from a photograph of the printed logo and cleaned up to sit on a transparent background. It has no words in it — the name beside it is `site.name`, in the visitor's language — so the same file works in English and in Malay.

### The map

`contact.html` shows the **live Google map**, not a screenshot of one. `content.contactPage.mapEmbed` holds a Google Maps embed address, and `site.js` puts it in an iframe that fills the map slot; `org.mapsUrl` is the target of the **Open map** button, the short `maps.app.goo.gl` link the home supplied, so a visitor can carry the directions to their phone. Leave `mapEmbed` empty and the slot falls back to the usual dashed placeholder. This iframe is the only third-party content on the site, and it loads lazily.

Switching language re-renders the page content but does not reload the map: the frame is only re-created when its address actually changes.

---

## Local preview

You need Python 3 (or Node.js). Open a terminal in the project folder — the folder that holds `index.html` — and run:

```bat
python -m http.server 8080
```

Then open <http://localhost:8080> in a browser. Stop the server with Ctrl+C.

If `python` is not recognised, use the Windows launcher:

```bat
py -m http.server 8080
```

Node.js is an alternative, no install needed:

```bat
npx serve .
```

`npx` prints the address to open — usually <http://localhost:3000>.

Serving the folder is the closest thing to the real host, so use it when you want to check a link between pages. Because no page fetches anything, opening a page straight from disk also renders it. The one thing a `file://` preview cannot do is copy to the clipboard on some browsers; the copy button falls back to the old selection trick and still works there.

---

## Deploy on GitHub Pages

1. Put the project in a GitHub repository, branch `main`, with the site files at the **repository root** (`index.html` at the top level, not inside a subfolder).
2. In the repository open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Branch: **main**. Folder: **/ (root)**. Save.
5. Wait a minute or two. GitHub shows the published address at the top of the Pages screen.
6. Put that address on the **Live site:** line near the top of this README.

Notes:

- The repository contains an empty file named `.nojekyll` at its root. It tells GitHub Pages to serve the files exactly as they are, without Jekyll processing. Keep it.
- The site is **public and read-only**. Anyone with the link can read it; nobody can change the words or the pictures through the page. Only someone with write access to the repository can change them.
- Any other static host works too — Netlify, Cloudflare Pages, a folder on a school web server. Nothing in this project depends on GitHub.

---

## Troubleshooting

| What you see | Why | Fix |
| --- | --- | --- |
| Dashed boxes with "To be filled in" everywhere | That content has not been supplied yet | Fill the value in `assets/js/config.js`. This is the normal state of a fresh copy |
| The QR slot shows a dashed square | `content.donation.qrImage` is empty | Put the path to the QR picture in it — a file in the repository, or a full `https://` address |
| The copy button is grey and will not press | `content.donation.accountNumber` is empty, so there is nothing to copy | Fill in the account number |
| A WhatsApp button or card does nothing and cannot be reached with Tab | Its number is empty, so the row was removed | Put the number in `org.whatsapp` or `org.whatsapp2`, in any human format |
| A WhatsApp link opens `wa.me` with the wrong country code | The number was written without a country code and does not start with `0` | Write it as `012-345 6789` or `+60 12-345 6789`, or put a complete link in `org.whatsappUrl` |
| The receipt page shows no e-mail address | `org.email` is empty, so the row was removed | Fill in `org.email`; the address is typed once there and used by every mail link on the site |
| The map area is a dashed box | `content.contactPage.mapEmbed` is empty | Paste a Google Maps embed address into it; the dashed box is the honest fallback |
| A link does nothing and cannot be reached with Tab | Its `href` is empty, so the page disabled it on purpose | Fill the `href` in `assets/js/config.js` |
| A picture in the strip is missing or broken | Its `src` in `content.hero.images` is wrong, or the file was not committed | Check the path under `assets/img/`; a broken picture leaves the slide blank, and the dots still count it |
| A word still shows in English after switching to Bahasa Melayu | That entry in `assets/js/config.js` has no `ms` half — only `en` was written, so the Malay page falls back to the English wording on purpose | Write the Malay beside the English: `{ en: "...", ms: "..." }`. Interface labels (buttons, field names) come from `assets/js/i18n.js` instead, and both dictionaries there must carry the same keys |
| Malay text shows as boxes or `????` | The file was saved in a legacy encoding instead of UTF-8 | Re-save as **UTF-8**. Never save these files from a plain-text editor set to ANSI |
| A 404 page on GitHub Pages | `index.html` is not at the repository root, or Pages points at the wrong branch | Move the site files to the root of `main`; Settings → Pages → Deploy from a branch → main / (root) |

---

## Repo layout

```
├── index.html                   home: picture strip, giving block, trust block, three Lend a Hand cards, about
├── story.html                   our story: how the home began, and a week there now
├── donate.html                  the giving block on its own page: QR, bank account, the trust block
├── receipt.html                 one question, and the e-mail address to send a receipt to
├── contact.html                 address, contact person, both WhatsApp numbers, email, hours, live map
├── .nojekyll                    tells GitHub Pages to serve files as they are
├── favicon-16.png               the little icon in the browser tab: the home's trinity knot,
├── favicon-32.png                 lifted out of the printed profile sheet and set on the
├── favicon-48.png                 home's own paper, so the same mark appears everywhere
├── apple-touch-icon.png         the same mark when the site is saved to a phone's home screen
├── README.md                    this file
├── assets/
│   ├── css/
│   │   └── style.css            all styling; no external fonts
│   ├── img/
│   │   ├── hero-1..4.jpg        the four pictures in the strip at the top of the home page
│   │   ├── about.jpg            the picture beside the About block
│   │   ├── story-began.jpg      the picture beside "How it all began"
│   │   ├── story-life.jpg       the picture beside "Life at the home"
│   │   ├── logo.png             the trinity knot in the header at 512px, cut clean out of the
│   │   │                        printed profile sheet with the ring of words removed
│   │   └── icon-*.svg           the three card icons, drawn for this site
│   └── js/
│       ├── config.js            the file you edit: NGO facts, images, editable text
│       ├── i18n.js              English and Bahasa Melayu dictionaries
│       ├── site.js              shared header and footer, declarative content, the picture strip, the gift note, the map
│       ├── give.js              the copy-account button
│       └── receipt.js           the receipt question: two answers, no upload
└── docs/
    ├── CARETAKER-GUIDE.md       the handover script for the home
    └── BUILD-CONTRACT.md        the interface every file is written against
```

---

## Changing the words and the contact details

Three places, and nothing else needs editing.

| I want to change | Where it lives |
| --- | --- |
| NGO facts — name, address, contact person, both WhatsApp numbers, email, visiting hours, map link and map embed | `org` and `content.contactPage` in `assets/js/config.js` |
| Page wording, images, the QR picture and the bank table, the three Lend a Hand cards and where they lead, the gift note, the receipt page note, the trust block, the About points and the whole story page | `content` in `assets/js/config.js` |
| The five lines in the trust block, or the four things each child is given | `content.trust` and `content.about` in `assets/js/config.js` — each is a list, so adding a line is adding one object |
| The four pictures in the strip, the picture in the About block, or either story picture | `content.hero.images`, `content.about.image`, `content.story.beganImage` and `content.story.lifeImage` in `assets/js/config.js`, and the files in `assets/img/` |
| Interface labels — buttons, headings, table labels | `dict` in `assets/js/i18n.js`, under `en` and `ms` |

- The `org` and `content` values ship empty on purpose, except the facts the home itself supplied. An empty value is a dashed "to be filled in" box, not a guess, and nothing about the home is invented here.
- The wording in `org` and `content` is a pair, `{ en: "...", ms: "..." }`, and a list is a pair of arrays. Write both halves when you change a sentence, or a Malay visitor will read the old English until you do.
- The visiting hours are stored as one pair, `org.hours`, so they read the way the home writes them: `9.30 am - 11.30 am, and 2.00 pm - 5.00 pm` in English, `9.30 pagi - 11.30 pagi, dan 2.00 petang - 5.00 petang` in Malay.
- The two dictionaries carry identical key sets, so one interface label change means two edits. A key missing from a dictionary prints its own name on the page.
- Sponsorship and gifts of things have no page and no form. Their cards open a short note and then lead to `contact.html`, where the address, both WhatsApp numbers and the visiting hours sit together, so there is one place to write to. The Donate card leads to `donate.html`.

---

The site is deliberately boring to maintain: one config file to change, two dictionaries to keep in step, and no build tools to install.
