# Caretaker guide — the Triniti donation site

For the people who look after the children's home. No computer knowledge needed. Short sentences, in plain English.

---

## The one idea behind this site

**The site is a set of finished pages, and nothing on it is typed from the site itself.**

There is no login, no dashboard and no data-entry screen. Every word, picture and phone number comes from one file on the computer that holds the project: `assets/js/config.js`. Someone changes a value in that file, saves it, and the site shows the change the next time a page is loaded.

So the caretaker's job is not typing numbers in. It is knowing what the site says, and knowing who to ask when a word, a picture or a phone number has to change.

There is one more thing to know up front: **the site never asks a donor for anything.** No name, no email, no amount to pick, no form to send. It shows two ways to pay and a way to talk to you. That is the whole design, and it is on purpose.

---

## What is on the site

The site is three pages, in two languages: English and Bahasa Melayu.

| Page | What it is for |
| --- | --- |
| `index.html` | The home page. A big picture and a welcome line, then the giving block, then the three cards, then the home's own story, then two pages from daily life. |
| `donate.html` | The same giving block on its own page, larger: the e-wallet QR and the bank account, with a button that copies the account number. |
| `contact.html` | How to reach the home: address, phone, WhatsApp, email, opening hours, a map. |

**The giving block comes first.** On the home page it sits directly under the welcome line, above everything else, so a donor does not have to read anything to find it. It holds two things only: the QR code for the e-wallet, and the home's bank account. Nothing to fill in, no amount to choose, no step to complete.

**The three cards** sit under the heading *Lend a Hand*: **Sponsor A Child**, **Gift Of Love**, **Donate**.

- The first two open the contact page, so the donor can see the address, the phone number, the WhatsApp number and the visiting hours in one place, and write to whoever is there.
- The third opens the donate page.

Nothing is bought and nothing is paid on the site. A donor pays in their own banking or e-wallet app, outside the page.

**The two buttons at the top of every page** switch between English and Bahasa Melayu. They switch the whole page, not only the menu. The site remembers the choice on that phone or computer, and remembers nothing else about the visitor.

---

## Where things are changed

Three places. Nothing else needs touching.

| What you want to change | Where it lives |
| --- | --- |
| The home's own facts — name, address, phone, WhatsApp number, email, opening hours, map link | `org` in `assets/js/config.js` |
| The welcome line, the story, the pictures, the giving block (QR picture, bank name, account name, account number), the three cards | `content` in `assets/js/config.js` |
| Buttons, headings, table labels, the words on the placeholder boxes | `dict` in `assets/js/i18n.js`, under `en` for English and `ms` for Bahasa Melayu |

An empty value in `config.js` is not a mistake. The page shows a dashed box with the words "To be filled in" where a fact or a picture is still missing, so the gap stays visible instead of being guessed. An empty value never means zero, and never means "not needed".

### The one number that turns WhatsApp on

Put the home's WhatsApp number in `org.whatsapp`, written the way a person writes it: `012-345 6789` or `+60 12-345 6789`.

That single value makes every WhatsApp button on the site work at once — the two cards, the footer links, the "Talk to us on WhatsApp" button under the welcome line. While it is empty, all of those buttons are grey and cannot be pressed. That is on purpose: a button that goes nowhere is worse than a button that says "not ready yet".

The site turns the number into a link by itself. A number starting with `0` is read as a Malaysian number and the `0` becomes `60`. You do not have to write the link.

### The giving block

Four values to fill in, in `content.donation`:

| Value | What it does |
| --- | --- |
| `qrImage` | The QR picture. Put the picture file in the project folder and write its path here, or paste a full `https://` address |
| `ewalletName` | The name of the e-wallet, so a donor knows which app to scan with |
| `bankName` | The bank, for example the name of the bank on the statement |
| `accountName` and `accountNumber` | The account the money arrives in, written exactly as the bank prints them |

The copy button under the account number copies the number, so a donor on a phone does not have to retype fourteen digits. While `accountNumber` is empty the copy button stays grey — there is nothing to copy.

---

## Before the day — 10 minutes, not part of the script

- Open the site once on the laptop you will use, and once on your phone.
- Scan the QR with a phone once, and stop before paying, to prove it opens the right app.
- Press the copy button once, and paste into a message, to prove it copies.
- Print the one-page card at the end of this guide.
- Write the address of the site on the printed card.

---

## The handover script — 15 minutes

Keep to the minutes. Let the caretaker touch the screen from 3:00 onwards; watching is not learning.

| Minutes | Length | What happens |
| --- | --- | --- |
| 0–3 | 3 min | What the site is, and the one idea behind it |
| 3–8 | 5 min | The giving block, on the phone, hands on the screen |
| 8–11 | 3 min | The three cards, and where the first two lead |
| 11–13 | 2 min | Where a word is changed, and what an empty value looks like |
| 13–15 | 2 min | Who to contact when something is wrong |
| **Total** | **15 min** | |

### 0–3 min · What the site is, and the one idea

Open the site on the big screen. Scroll slowly once, top to bottom, then stop.

Say this, in your own words:

> This is the home's page. The first thing a visitor sees is how to give: the QR code and the bank number. Nothing else is asked of them — no name, no form, no amount to choose.
>
> Under that are three doors. Two of them open WhatsApp, so the person is talking to us. The third opens the give page.
>
> Everything is in English and Bahasa Melayu — the two buttons at the top. The same page, two languages.

Point at two things only: the giving block, and the language buttons. Do not explain the design.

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
2. Ask: "Someone wants to give rice and school shoes. Which card?" Answer: **Gift Of Love**, which opens the contact page, because a gift of things needs a person to arrange a time.
3. Ask: "Someone wants to give money today, quietly, without talking to anyone?" Answer: **Donate**, which opens the give page.
4. Open each card on the phone and come back with the back button.

Say:

> Two doors lead to a person, one leads to the bank. That is the whole choice a donor makes.

### 11–13 min · Where a word is changed

Open `assets/js/config.js` on the laptop and let them look at it, without touching it.

1. Point at a line with words between quotes. Say: "This is where a sentence lives. Change the words, save the file, reload the page."
2. Point at a line with `""` and say: "This is a gap. Empty means we have not been given that fact yet, and the page shows a dashed box so we do not forget it."
3. Point at the top of the file and say: "Phone, WhatsApp, email and the bank account are empty on purpose. The home has not given them to us yet. Nobody guessed them."

Say:

> When a fact changes, one line changes. Nothing is typed into the website itself.

### 13–15 min · Who to contact when something is wrong

Write this on the printed card, in front of them:

> Who to call when something is wrong: **[TODO: name and phone number]**

Say:

> The page looking odd is almost never an emergency, and nothing a visitor does on the site can damage it.
>
> If the page looks wrong, first reload it once. If it still looks wrong, send a message with three things: the address of the page, a photo of the screen, and what you expected to see.

---

## Three things that look like mistakes, and are not

### 1. A dashed box that says "To be filled in"

**What it looks like:** a rectangle with a dashed border, on its own or in place of a picture.

**Why:** that fact or picture has not been supplied yet. The site says so plainly instead of inventing an address or a photograph.

**What to do:** nothing, until the home has the real value. Then whoever looks after the code fills it in `assets/js/config.js`, and the box turns into the text or the picture.

### 2. A card or a button that is grey and will not press

**What it looks like:** a card that cannot be clicked, or a button that Tab skips over.

**Why:** the value behind it is empty. A WhatsApp button goes grey while `org.whatsapp` is empty; a footer link goes grey while its address is empty. The page disabled it on purpose rather than sending a donor to a dead end.

**What to do:** fill in the value. For WhatsApp, that is one line: `org.whatsapp`.

### 3. The copy button will not press

**What it looks like:** the account number is on the page, and the button beside it stays grey.

**Why:** `content.donation.accountNumber` is empty, so there is nothing to copy.

**What to do:** fill in the account number, exactly as the bank prints it.

---

## One-page card

Keep this beside the computer.

| I want to… | Do this | Who does it |
| --- | --- | --- |
| Change the phone number, the address, the opening hours | `org` in `assets/js/config.js` | whoever looks after the code |
| Make every WhatsApp button work | `org.whatsapp` in `assets/js/config.js` — one line | whoever looks after the code |
| Change the QR picture, the e-wallet name, the bank details | `content.donation` in `assets/js/config.js` | whoever looks after the code |
| Change a sentence on one of the three cards, or where it leads | `content.cards` in `assets/js/config.js` | whoever looks after the code |
| Change the story, or a picture | `content.about`, `content.programs`, `content.hero` in `assets/js/config.js` | whoever looks after the code |
| Change a button label or a table label | `dict` in `assets/js/i18n.js`, under `en` and `ms` | whoever looks after the code |
| Show the site to someone | open the address in any browser — no app needed, works on a phone | anyone |
| Switch language | the two buttons at the top of the page | anyone |
| Check that the QR works | scan it with a phone, stop before paying | anyone |
| Check that the bank number is right | press the copy button, paste, compare with the bank statement | anyone |

Two rules for every change:

1. **A label is changed twice.** Anything that appears in both languages lives in two dictionaries, `en` and `ms`. Change both, or one language keeps the old word.
2. **Never guess a number.** An empty value is visible on the page as a dashed box. A guessed account number is invisible, and wrong.

---

## If something breaks

**[TODO: name and phone number]**

When you write, include: the address of the page, a photo of the screen, and what you expected to see. Three sentences is enough.
