# Receipt forwarding

The website is static: it can show the e-wallet QR and the bank account, but it
cannot receive a file. This folder holds the one small server-side piece that
can. It takes the upload from `receipt.html` and forwards it by e-mail to the
home.

Nothing here is needed to publish the site. If you never deploy it, the receipt
page still renders, shows the home's e-mail address, and says plainly that the
upload is not connected.

## What it does

1. Accepts `POST` with `multipart/form-data` from the receipt page.
2. Checks the file is an image or a PDF under 8 MB.
3. Sends one e-mail to the home with the receipt attached, and the donor's
   name, amount, date and payment method in the body.
4. Sets `Reply-To` to the donor's address, when one was given, so replying
   reaches the donor.
5. Stores nothing. The file lives in memory for the length of one request.

## What you need

- A [Resend](https://resend.com) account (free tier is enough for a home this
  size) and a verified sending domain.
- A Cloudflare account (the free plan allows workers).

## Deploy

```sh
cd backend
npm install -g wrangler          # once
npx wrangler login               # once

# Where receipts should arrive. This is org.email in assets/js/config.js.
npx wrangler secret put MAIL_TO

# The Resend API key. Never commit this value.
npx wrangler secret put RESEND_API_KEY

npx wrangler deploy
```

`wrangler` prints the URL of the deployed worker, something like
`https://triniti-receipt.<your-subdomain>.workers.dev`.

## Connect the page

Open `assets/js/config.js` and paste that URL:

```js
receipt: {
  endpoint: "https://triniti-receipt.<your-subdomain>.workers.dev",
  ...
}
```

Commit and publish. The receipt page now sends for real. Leaving `endpoint` as
`""` keeps the form disabled with the e-mail fallback showing.

## Tighten it before going live

In `wrangler.toml`, change `ALLOWED_ORIGIN` from `"*"` to the site's address:

```toml
ALLOWED_ORIGIN = "https://triniti.example"
```

That stops other pages from posting to your worker. Also change `MAIL_FROM` to
an address on your verified domain - Resend refuses to send from a domain you
have not verified.

## If something goes wrong

| What the donor sees | What it means |
| --- | --- |
| "Upload is not connected yet" | `receipt.endpoint` in `config.js` is still empty, or the worker answered 501 because a secret is missing. |
| "The receipt could not be sent" | The worker could not reach Resend. Check the key and the domain in the Cloudflare log. |
| "That file is larger than 8 MB" | The file was rejected. The donor can reduce the picture or send a PDF. |

The worker's own log (`npx wrangler tail`) carries the reason behind a failed
send; the page deliberately keeps it short.

## Cost and privacy

A receipt is a few hundred kilobytes; Resend's free tier covers far more mail
than this site will ever send, and Cloudflare's free worker plan covers the
requests. No donor data is kept: the message is built, sent, and forgotten.
