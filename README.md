# Triniti Digital Donation Site

A small static website for **Rumah Kanak-Kanak Triniti**, a children's home in Petaling Jaya, Malaysia: what the home is, and the three ways a stranger can help it without phoning the office first.

It is built for two kinds of people. Donors get a fast, honest page that still works on an old phone with a weak connection. The people who look after the home get a site they never type into: every word on it comes from one configuration file, and nothing on the site is entered through the site itself.

**Live site:** https://demons00041-bit.github.io/triniti-donation-wishlist/ — published from branch `main` by GitHub Pages. The address follows the repository name, so rename the repository only if you also update this line.

---

## What the site does

- **Three pages, one story** — the home, the ways to give, and how to reach it.
- **Giving comes first** — the e-wallet QR and the bank account sit directly under the hero on the home page, before any story. Two things to read, nothing to fill in.
- **Three cards on the home page** — titled *Lend a Hand*: **Sponsor A Child**, **Gift Of Love**, **Donate**. The first two lead to the contact page, where the address, the phone number, the WhatsApp number and the visiting hours sit together; the third card opens the donate page.
- **No form, no wizard, no amount picker** — the donate page is the QR and the account number, plus a copy button. There is no step to complete and nothing is submitted anywhere.
- **Two languages** — English (default) and Bahasa Melayu, switched from the header and remembered in the browser. That choice is the only thing the site stores on a visitor's device: `localStorage`, key `triniti.lang`.
- **An About section** — the home's own words, one image, and three facts (founded, in our care, registration number).
- **Zero hosting cost** — plain files on GitHub Pages. No server, no database, no monthly bill.
- **No build step** — no npm, no bundler, no framework, no CDN, no external fonts. What is in the repository is what the browser runs.

---

## The three pages

The site is three pages and two languages — English and Bahasa Melayu — and every page shares the same header, footer and language buttons.

| Page | What it is for |
| --- | --- |
| `index.html` | The home page. A hero, the giving block (QR + bank account), the three *Lend a Hand* cards, an About block, and two program sections. |
| `donate.html` | The same giving block on its own page, larger: e-wallet QR and bank transfer with a copy button, then a way to reach the home. |
| `contact.html` | How to reach the home. Address, phone, WhatsApp, email, opening hours, a map slot. |

---

## Architecture in one screen

Everything is static, and the browser does all the work. Each page loads plain classic scripts from the repository — no modules, no build step, no CDN, and no network request of its own.

```
index.html runs these, in this order, at the end of <body>:
  assets/js/config.js   -> the content: NGO facts, every editable string and image
  assets/js/i18n.js     -> the English and Bahasa Melayu dictionaries
  assets/js/site.js     -> renders the shared header and footer, applies declarative content
  assets/js/give.js     -> the copy-account button (the only interaction on the site)

donate.html  runs config.js, i18n.js, site.js, then give.js.
contact.html runs config.js, i18n.js, site.js, and no page script.

assets/js/config.js  = the only code file a caretaker should need to edit
```

There is no list to load, no data file, no background timer and no polling anywhere on the site — every page is complete the moment the HTML, the CSS and the scripts arrive.

`assets/js/give.js` does one thing: it copies the account number to the clipboard and says "Copied" for two seconds. While the account number is empty the button stays disabled rather than copying nothing. The script sends no request and writes nothing to the page address.

---

## How placeholder content works

Every editable value in `assets/js/config.js` ships as an empty string, and `assets/js/site.js` decides what to draw on the page.

| In `assets/js/config.js` | On the page |
| --- | --- |
| A non-empty string | the text, or the image |
| `""` | a dashed box carrying the hint "To be filled in" |
| `null` in a text slot | that node is removed from the page entirely |

- `placeholders: "hint"` writes the hint words. `placeholders: "blank"` keeps the dashed box but leaves it empty, so the layout keeps its height.
- Images are always dashed and labelled until a path is filled in. The label reads "Image · Suggested size", followed by the size the page asks for in the element's `data-ph-size` attribute — 1200x900 on the hero, 900x900 in the QR slot, 64x64 on a card icon.
- An empty list — `content.footer.col1Links` — draws two dashed rows.
- The hint words are dictionary entries (`placeholder.todo`, `placeholder.image`, `placeholder.size`), so they appear in the visitor's language.
- A link whose `href` value is empty is disabled: no `href`, `aria-disabled="true"`, and no keyboard tab stop.

### Links that open WhatsApp

Any `href` in `config.js` written as `"#whatsapp"` becomes the home's `wa.me` link, built once from `org.whatsapp`. The number is written the way a person writes it — `012-345 6789` or `+60 12-345 6789` — and `site.js` keeps the digits, turning one leading `0` into the `60` country code. While the number is empty every WhatsApp link renders disabled, so nobody lands on a broken address and the missing number stays visible.

The markup hooks are `data-cfg` (text), `data-cfg-href` (link target), `data-cfg-img` plus `data-cfg-alt` and `data-ph-size` (image slot), `data-cfg-whatsapp` (a node that shows the number and links to it), `data-cfg-row` (a whole row that disappears when its value is empty), and `data-cfg-list` (footer link columns).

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
| A WhatsApp button or card does nothing and cannot be reached with Tab | `org.whatsapp` is empty | Put the number in `org.whatsapp`, in any human format |
| A WhatsApp link opens `wa.me` with the wrong country code | The number was written without a country code and does not start with `0` | Write it as `012-345 6789` or `+60 12-345 6789`, or put a complete link in `org.whatsappUrl` |
| A link does nothing and cannot be reached with Tab | Its `href` is empty, so the page disabled it on purpose | Fill the `href` in `assets/js/config.js` |
| A word still shows in English after switching to Bahasa Melayu | That text has no dictionary entry, or only one dictionary was edited | Check `assets/js/i18n.js`: both dictionaries carry the same keys |
| Malay text shows as boxes or `????` | The file was saved in a legacy encoding instead of UTF-8 | Re-save as **UTF-8**. Never save these files from a plain-text editor set to ANSI |
| A 404 page on GitHub Pages | `index.html` is not at the repository root, or Pages points at the wrong branch | Move the site files to the root of `main`; Settings → Pages → Deploy from a branch → main / (root) |

---

## Repo layout

```
├── index.html                   home: hero, giving block, three Lend a Hand cards, about, two programs
├── donate.html                  the giving block on its own page: QR and bank account
├── contact.html                 address, phone, WhatsApp, email, hours, map slot
├── .nojekyll                    tells GitHub Pages to serve files as they are
├── favicon.svg                  the little icon in the browser tab
├── README.md                    this file
├── assets/
│   ├── css/
│   │   └── style.css            all styling; no external fonts
│   └── js/
│       ├── config.js            the file you edit: NGO facts, images, editable text
│       ├── i18n.js              English and Bahasa Melayu dictionaries
│       ├── site.js              shared header and footer, declarative content
│       └── give.js              the copy-account button
└── docs/
    ├── CARETAKER-GUIDE.md       the handover script for the home
    └── BUILD-CONTRACT.md        the interface every file is written against
```

---

## Changing the words and the contact details

Three places, and nothing else needs editing.

| I want to change | Where it lives |
| --- | --- |
| NGO facts — name, address, phone, WhatsApp, email, opening hours, map link | `org` in `assets/js/config.js` |
| Page wording, images, the QR picture and the bank table, the three Lend a Hand cards and where they lead | `content` in `assets/js/config.js` |
| Interface labels — buttons, headings, table labels | `dict` in `assets/js/i18n.js`, under `en` and `ms` |

- The `org` and `content` values ship empty on purpose. An empty value is a dashed "to be filled in" box, not a guess, and nothing about the home is invented here.
- The two dictionaries carry identical key sets, so one wording change means two edits. A key missing from a dictionary prints its own name on the page.
- Sponsorship and gifts of things have no page and no form. Their cards, and the footer links that go with them, lead to `contact.html`, where the address, the phone number, the WhatsApp number and the visiting hours sit together, so there is one place to write to. The Donate card leads to `donate.html`.

---

The site is deliberately boring to maintain: one config file to change, two dictionaries to keep in step, and no build tools to install.
