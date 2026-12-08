# Caretaker guide — the Triniti donation site

For the people who look after the children's home. No computer knowledge needed. Short sentences, in plain English.

---

## The one idea behind this site

**The site is a set of finished pages, and no word on it is typed from the site itself.**

There is no login, no dashboard and no data-entry screen. Every word, picture and phone number comes from one file on the computer that holds the project: `assets/js/config.js`. Someone changes a value in that file, saves it, and the site shows the change the next time a page is loaded.

So the caretaker's job is not typing numbers in. It is knowing what the site says, and knowing who to ask when a word, a picture or a number has to change.

There is one more thing to know up front: **the site asks a donor for almost nothing.** No name to give before paying, no amount to pick, no form to send. It shows two ways to pay and a way to talk to you. A donor who has already paid and needs the gift recorded is given your e-mail address, and sends the receipt from their own mail app — the website never holds the file.

---

## What is on the site

The site is five pages, in two languages: English and Bahasa Melayu.

| Page | What it is for |
| --- | --- |
| `index.html` | The home page. Four photographs that turn over one after another, a welcome line, the giving block, the trust block, the three cards, then About. |
| `story.html` | *Our story* — how the home began in 1999, and what a week there looks like now. |
| `donate.html` | The same giving block on its own page, larger: the e-wallet QR and the bank account, with a button that copies the account number, and the trust block under it. |
| `receipt.html` | For a donor who has already paid and wants the gift recorded. It asks whether there is a receipt to send and gives the e-mail address to send it to. |
| `contact.html` | How to reach the home: address, the person to contact, both WhatsApp numbers, email, visiting hours, and the map. |

**The giving block comes first.** On the home page it sits directly under the welcome line, above everything else, so a donor does not have to read anything to find it. It holds two things only: the QR code for the e-wallet, and the home's bank account. Nothing to fill in, no amount to choose, no step to complete.

**Under it sits the trust block** — *Your gift is in good hands* — the five registrations and audits the home can point to, and a closing thank-you. It is the same block on the donate page, and it is written once in `content.trust`, so the two pages cannot drift apart. It was written by the home; nothing in it is a promise the site invented.

**The three cards** sit under the heading *Lend a Hand*: **Sponsor A Child**, **Gift Of Love**, **Donate**.

- The first two cannot be done on a website, so pressing one opens a short note that says so — in whichever language the page is in — with one button that opens the contact page. There the donor sees the address, the person to contact, both WhatsApp numbers and the visiting hours in one place, and writes to whoever is there.
- The third opens the donate page.

Nothing is bought and nothing is paid on the site. A donor pays in their own banking or e-wallet app, outside the page.

**The two buttons at the top of every page** switch between English and Bahasa Melayu. They switch the whole page, not only the menu. The site remembers the choice on that phone or computer, and remembers nothing else about the visitor.

---

## Where things are changed

Three places. Nothing else needs touching.

| What you want to change | Where it lives |
| --- | --- |
| The home's own facts — name, address, the person to contact, both WhatsApp numbers, email, visiting hours, map link | `org` in `assets/js/config.js` |
| The welcome line, the About block, the two story halves and their pictures, the giving block (QR picture, bank name, account name, account number), the trust block, the three cards, the receipt page note | `content` in `assets/js/config.js` |
| Buttons, headings, table labels, the words on the placeholder boxes, the gift note | `dict` in `assets/js/i18n.js`, under `en` for English and `ms` for Bahasa Melayu |

An empty value in `config.js` is not a mistake. The page shows a dashed box with the words "To be filled in" where a fact or a picture is still missing, so the gap stays visible instead of being guessed. An empty value never means zero, and never means "not needed".

### The two numbers that turn WhatsApp on

Put the home's mobile numbers in `org.whatsapp` and `org.whatsapp2`, written the way a person writes them: `016-881 8505` or `+60 12-727 0352`. Both numbers the home gave are mobile numbers, so both are WhatsApp numbers and both are shown on the contact page.

Those values make every WhatsApp button on the site work at once — the contact page rows, the footer links, the button under the giving block. While a number is empty, the row for it is not shown at all, so nobody sees a dead button. That is on purpose: a button that goes nowhere is worse than no button.

The site turns the number into a link by itself. A number starting with `0` is read as a Malaysian number and the `0` becomes `60`. You do not have to write the link.

`org.whatsapp` is also the number printed beside "Questions?" at the foot of every page. On a phone, tapping it starts a call; the same one value feeds both the dial link and the WhatsApp link, so there is nothing to keep in step.

### The giving block

Four values to fill in, in `content.donation`:

| Value | What it does |
| --- | --- |
| `qrImage` | The QR picture. Put the picture file in the project folder and write its path here, or paste a full `https://` address |
| `ewalletName` | The name of the e-wallet, so a donor knows which app to scan with |
| `bankName` | The bank, for example the name of the bank on the statement |
| `accountName` and `accountNumber` | The account the money arrives in, written exactly as the bank prints them |

The copy button under the account number copies the number, so a donor on a phone does not have to retype fourteen digits. While `accountNumber` is empty the copy button stays grey — there is nothing to copy.

### The trust block

*Your gift is in good hands* — five lines, and a closing thank-you. Every line is a registration or an audit the home already has: the Registrar of Societies number, the Jabatan Kebajikan Masyarakat registration, the LHDN tax-exemption record, the committee that governs the home, and the yearly audit. It is a list, so adding a sixth line is adding one object in `content.trust.points`.

It appears in two places, the home page and the donate page, and it is written once. Change a word in `content.trust` and both pages say the new thing.

### The receipt page

A donor sometimes pays first and tells you afterwards, and then the gift has no name on it. `receipt.html` is for that. It asks one question — *Do you have a receipt to send?* — and if the answer is yes it shows your e-mail address, which the donor can press to open their own mail app with the address already in it.

The short version to remember:

> The website cannot take a file, and it does not pretend to. It hands over the e-mail address instead, and the donor attaches the picture from their own phone.

Two things worth knowing:

- **No receipt is ever stored on the site.** There is nowhere for it to go: the site is a set of files, not a server. The donor's own e-mail carries the receipt, exactly as it would if you had written the address on a piece of paper.
- **The address comes from `org.email`.** Change it there once and it changes on both this page and the contact page.

Asking a donor to answer *No* is not a failure. That answer points them at the donate page and the contact page, which is usually what someone who has not paid yet actually needs.

---

## Before the day — 10 minutes, not part of the script

- Open the site once on the laptop you will use, and once on your phone.
- Watch the top of the home page turn over once, and press a dot to see that the picture then stays put. A visitor may ask why it stopped.
- Scan the QR with a phone once, and stop before paying, to prove it opens the right app.
- Press the copy button once, and paste into a message, to prove it copies.
- Press a Lend a Hand card once, to see the note it opens.
- Open `story.html` once and scroll it, so you know both halves and both pictures are there.
- Open `receipt.html` once and press "Yes" to see the address, so you know what a donor will see.
- Open the contact page once and let the map load, so you know it works from where you will be standing.
- Print the one-page card at the end of this guide.
- Write the address of the site on the printed card.

---

## The handover script — 15 minutes

Keep to the minutes. Let the caretaker touch the screen from 3:00 onwards; watching is not learning.

| Minutes | Length | What happens |
| --- | --- | --- |
| 0–3 | 3 min | What the site is, and the one idea behind it |
| 3–8 | 5 min | The giving block, on the phone, hands on the screen |
| 8–11 | 3 min | The three cards, the note they open, and where they lead |
| 11–13 | 2 min | Where a word is changed, and what an empty value looks like |
| 13–15 | 2 min | The receipt page, and who to contact when something is wrong |
| **Total** | **15 min** | |

### 0–3 min · What the site is, and the one idea

Open the site on the big screen. Scroll slowly once, top to bottom, then stop.

Say this, in your own words:

> This is the home's page. The first thing a visitor sees is how to give: the QR code and the bank number. Nothing else is asked of them — no name, no form, no amount to choose.
>
> Right under it is the line that answers the quiet question a stranger asks before giving anything: *is this place real, and is my money safe?* Five registrations, and a thank-you.
>
> Under that are three doors. Two of them say, politely, that a gift of things or a sponsorship is arranged by talking to us, and they show the way to reach us. The third opens the give page.
>
> Everything is in English and Bahasa Melayu — the two buttons at the top. The same page, two languages.

Point at three things only: the giving block, the trust block, and the language buttons. Do not explain the design.

### 3–8 min · The giving block, hands on the screen

The caretaker does this, not you. Give over the phone.

1. Ask them to scan the QR with their own phone. Stop before paying.
2. Ask: "A donor has no e-wallet. What do they do?" Answer: they read the bank number, or press the button that copies it.
3. Let them press the copy button, then paste into a message to see the number arrive.
4. Switch the page to Bahasa Melayu and back, with the QR on screen.

Then make the point out loud:

> Two ways to give, and no way to get it wrong. Nothing on this page can be filled in incorrectly, because nothing is filled in at all.

### 8–11 min · The three cards

1. Ask them to read the three card titles out loud: Sponsor A Child, Gift Of Love, Donate.
2. Ask them to press **Sponsor A Child**. A short note appears. Let them read it, then press the button in it, and let them land on the contact page. Come back with the back button.
3. Ask: "Someone wants to give rice and school shoes. Which card?" Answer: **Gift Of Love** — same note, same page, because a gift of things needs a person to arrange a time.
4. Ask: "Someone wants to give money today, quietly, without talking to anyone?" Answer: **Donate**, which opens the give page.
5. Switch to Bahasa Melayu, press a card again, and show that the note followed the language.

Say:

> Two doors lead to a person, one leads to the bank. That is the whole choice a donor makes. The note is there because a website cannot take delivery of a school bag.

### 11–13 min · Where a word is changed

Open `assets/js/config.js` on the laptop and let them look at it, without touching it.

1. Point at a line with words between quotes. Say: "This is where a sentence lives. It is written twice — `en` for English, `ms` for Malay — because the site is read in both. Change one pair, save the file, reload the page."
2. Press the two language buttons with that sentence on screen, and say: "Both halves are used. If a sentence is only written in English, a Malay visitor reads the English one until we fill in the Malay."
3. Point at a line with `""` and say: "This is a gap. Empty means we have not been given that fact yet, and the page shows a dashed box so we do not forget it."
4. Point at the top of the file and say: "The bank account, and the QR picture, are empty on purpose. The home has not given them to us yet. Nobody guessed them."
5. Point at `content.trust` and `content.story` and say: "This wording came from the home, word for word. It is not mine to shorten."

Say:

> When a fact changes, one line changes. Nothing is typed into the website itself.

### 13–15 min · The receipt page, and who to contact

Open `receipt.html` and let them look at it. Press **Yes** once. Say:

> This is for the donor who pays first and tells us after. The website cannot take a file, so it asks the question and then gives them our e-mail address. The donor attaches the picture from their own phone; nothing is kept anywhere on the site.

Then write this on the printed card, in front of them:

> Who to call when something is wrong: **[TODO: name and phone number]**

Say:

> The page looking odd is almost never an emergency, and nothing a visitor does on the site can damage it.
>
> If the page looks wrong, first reload it once. If it still looks wrong, send a message with three things: the address of the page, a photo of the screen, and what you expected to see.

---

## Seven things that look like mistakes, and are not

### 1. A dashed box that says "To be filled in"

**What it looks like:** a rectangle with a dashed border, on its own or in place of a picture.

**Why:** that fact or picture has not been supplied yet. The site says so plainly instead of inventing an address or a photograph.

**What to do:** nothing, until the home has the real value. Then whoever looks after the code fills it in `assets/js/config.js`, and the box turns into the text or the picture.

### 2. A WhatsApp row or a button that is grey and will not press

**What it looks like:** a card that cannot be clicked, a button that Tab skips over, or a contact row that is simply not there.

**Why:** the value behind it is empty. A WhatsApp row disappears while its number is empty; a footer link goes grey while its address is empty. The page dealt with it on purpose rather than sending a donor to a dead end.

**What to do:** fill in the value. For WhatsApp, that is one line: `org.whatsapp` or `org.whatsapp2`.

### 3. The copy button will not press

**What it looks like:** the account number is on the page, and the button beside it stays grey.

**Why:** `content.donation.accountNumber` is empty, so there is nothing to copy.

**What to do:** fill in the account number, exactly as the bank prints it.

### 4. The receipt page shows no e-mail address

**What it looks like:** the question is there, **Yes** can be pressed, and the answer panel has a heading but no address under it.

**Why:** `org.email` is empty, so there is no address to show.

**What to do:** fill in `org.email`. That one line feeds both this page and the contact page.

### 5. The map on the contact page is a dashed box

**What it looks like:** instead of the streets around the home, a dashed rectangle that says "Image · Suggested size 1200x800".

**Why:** `content.contactPage.mapEmbed` is empty. That is the honest fallback: better a visible gap than a map that points at the wrong place.

**What to do:** paste a Google Maps embed address into it. Whoever looks after the code can get one from Google Maps: find the home, **Share**, **Embed a map**, and copy the address out of the box.

### 6. The picture at the top of the home page does not move

**What it looks like:** one photograph sits there, or the strip stays on whichever picture was last picked.

**Why:** two possible reasons, and neither is a fault. If the visitor has set their computer to reduce motion, the strip holds still on purpose. If anyone has pressed one of the small dots, the strip stops there for good, because a picture chosen by hand should not be taken away. It also holds while the mouse or the keyboard is resting on it.

**What to do:** nothing. To see it turn over, move the mouse away and reload the page.

### 7. The picture at the top shows a blank slide

**What it looks like:** the strip turns over and one of the pictures is empty or broken.

**Why:** the file named in `content.hero.images` is missing from `assets/img/`, or its name was typed differently — capitals matter.

**What to do:** check that the file is in `assets/img/` and that the line in `config.js` spells it exactly, for example `assets/img/hero-3.jpg`. Fewer than two working pictures stops the strip entirely, which is also why an empty slide is worth fixing before the day.

---

## One-page card

Keep this beside the computer.

| I want to… | Do this | Who does it |
| --- | --- | --- |
| Change the address, the person to contact, the visiting hours | `org` in `assets/js/config.js` | whoever looks after the code |
| Make every WhatsApp button work | `org.whatsapp` and `org.whatsapp2` in `assets/js/config.js` — one line each | whoever looks after the code |
| Change the e-mail address a receipt goes to | `org.email` in `assets/js/config.js` — one line, used on two pages | whoever looks after the code |
| Change the QR picture, the e-wallet name, the bank details | `content.donation` in `assets/js/config.js` | whoever looks after the code |
| Change a sentence on one of the three cards, or where it leads, or whether it shows the note | `content.cards` in `assets/js/config.js` | whoever looks after the code |
| Change the story, or a picture | `content.about`, `content.story` and `content.hero` in `assets/js/config.js`, and the files in `assets/img/` | whoever looks after the code |
| Change the trust block — the five registrations, or the thank-you under them | `content.trust` in `assets/js/config.js` — written once, shown on two pages | whoever looks after the code |
| Change the little mark beside the home's name | replace `assets/img/logo.png`; the name is separate, so no wording needs re-cutting | whoever looks after the code |
| Change the four pictures at the top of the home page | `content.hero.images` in `assets/js/config.js` — one line per picture, each with a short description for people who cannot see it | whoever looks after the code |
| Change the map, or the Open map link | `content.contactPage.mapEmbed` and `org.mapsUrl` | whoever looks after the code |
| Change the receipt page wording | `content.receipt` in `assets/js/config.js` | whoever looks after the code |
| Change a button label, a table label, or the note the cards show | `dict` in `assets/js/i18n.js`, under `en` and `ms` | whoever looks after the code |
| Show the site to someone | open the address in any browser — no app needed, works on a phone | anyone |
| Switch language | the two buttons at the top of the page | anyone |
| Check that the QR works | scan it with a phone, stop before paying | anyone |
| Check that the bank number is right | press the copy button, paste, compare with the bank statement | anyone |
| Check that a receipt arrives | send one yourself from a phone to the address, then look in the home's e-mail | anyone |

Two rules for every change:

1. **A label is changed twice.** Anything that appears in both languages lives in two dictionaries, `en` and `ms`. Change both, or one language keeps the old word.
2. **Never guess a number.** An empty value is visible on the page as a dashed box. A guessed account number is invisible, and wrong.

---

## If something breaks

**[TODO: name and phone number]**

When you write, include: the address of the page, a photo of the screen, and what you expected to see. Three sentences is enough.
