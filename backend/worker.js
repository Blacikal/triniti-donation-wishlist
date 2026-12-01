/* Triniti - receipt forwarding worker.
 *
 * WHAT IT IS
 * A Cloudflare Worker with one job: take the multipart form posted by
 * receipt.html, check it, and forward it as an e-mail with the receipt file
 * attached to the home's own address (org.email in assets/js/config.js).
 *
 * WHY IT EXISTS
 * The website is static. It can show the QR and the bank account, but it cannot
 * receive a file. A form that posts to a static host silently does nothing, so
 * this one small worker is the only server-side piece the site needs.
 *
 * WHAT IT DOES NOT DO
 * It stores nothing. The file is read into memory, attached to one e-mail, and
 * dropped when the request ends. No database, no log of donor details, no copy
 * on disk. It also does not reply to the donor's e-mail address except as the
 * Reply-To of the message, so replying to a receipt goes to the donor.
 *
 * SETUP
 * See backend/README.md. In short: a Resend account, a verified sending domain,
 * and two secrets - RESEND_API_KEY and MAIL_TO. RESEND_API_KEY is required, so
 * an unconfigured deployment answers 501 instead of pretending to accept mail.
 *
 * DEPLOY
 *   cd backend
 *   npx wrangler secret put RESEND_API_KEY
 *   npx wrangler secret put MAIL_TO
 *   npx wrangler deploy
 * Then paste the printed URL into content.receipt.endpoint in config.js.
 */

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/gif",
  "application/pdf"
];

/* A plain-text field, cut to a sensible length. */
function field(form, name, max) {
  const raw = form.get(name);
  if (typeof raw !== "string") return "";
  return raw.replace(/^\s+|\s+$/g, "").slice(0, max || 500);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bytesToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function corsHeaders(env, request) {
  const allowed = env.ALLOWED_ORIGIN || "*";
  let origin = allowed;
  if (allowed !== "*") {
    const sent = request.headers.get("Origin") || "";
    const list = allowed.split(",").map((s) => s.trim()).filter(Boolean);
    origin = list.includes(sent) ? sent : list[0] || "";
  }
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}

function reply(body, status, env, request) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: Object.assign(
      { "Content-Type": "application/json; charset=utf-8" },
      corsHeaders(env, request)
    )
  });
}

function describe(data) {
  const rows = [
    ["Name", data.name || "-"],
    ["E-mail", data.email || "-"],
    ["Amount", data.amount || "-"],
    ["Date paid", data.date || "-"],
    ["Paid by", data.method || "-"]
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    "<h2>Donation receipt</h2><table cellpadding=\"6\">" +
    rows
      .map(
        ([k, v]) =>
          `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`
      )
      .join("") +
    "</table><p>The receipt file is attached.</p>";
  return { text, html };
}

async function sendWithResend(env, data, file) {
  const payload = {
    from: env.MAIL_FROM || "Triniti website <receipts@triniti.example>",
    to: [env.MAIL_TO],
    subject: `Donation receipt${data.name ? " - " + data.name : ""}`,
    text: data.text,
    html: data.html
  };
  if (data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    payload.reply_to = data.email;
  }
  if (file) {
    payload.attachments = [
      { filename: file.name, content: file.base64 }
    ];
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend ${response.status}: ${detail.slice(0, 300)}`);
  }
  return response.json();
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env, request) });
    }
    if (request.method !== "POST") {
      return reply({ ok: false, error: "Use POST." }, 405, env, request);
    }

    const type = request.headers.get("Content-Type") || "";
    if (!type.includes("multipart/form-data")) {
      return reply({ ok: false, error: "Expected a form upload." }, 415, env, request);
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return reply({ ok: false, error: "The upload could not be read." }, 400, env, request);
    }

    const data = {
      name: field(form, "name", 120),
      email: field(form, "email", 160),
      amount: field(form, "amount", 40),
      date: field(form, "date", 40),
      method: field(form, "method", 40)
    };

    /* The file is optional in the worker even though the page requires it: a
     * donor who writes in without the picture is still someone to answer. */
    let file = null;
    const upload = form.get("receipt");
    if (upload && typeof upload === "object" && typeof upload.arrayBuffer === "function") {
      if (upload.size > MAX_BYTES) {
        return reply(
          { ok: false, error: "That file is larger than 8 MB." },
          413,
          env,
          request
        );
      }
      if (upload.type && !ALLOWED_TYPES.includes(upload.type)) {
        return reply(
          { ok: false, error: "Please send an image or a PDF." },
          415,
          env,
          request
        );
      }
      const buffer = await upload.arrayBuffer();
      file = {
        name: (upload.name || "receipt").slice(0, 120),
        base64: bytesToBase64(buffer)
      };
    }

    if (!env.RESEND_API_KEY || !env.MAIL_TO) {
      return reply(
        {
          ok: false,
          error:
            "This worker is not configured yet. Set RESEND_API_KEY and MAIL_TO."
        },
        501,
        env,
        request
      );
    }

    const described = describe(data);
    data.text = described.text;
    data.html = described.html;

    try {
      const sent = await sendWithResend(env, data, file);
      return reply({ ok: true, id: sent && sent.id ? sent.id : null }, 200, env, request);
    } catch (error) {
      /* The donor is told plainly that it did not go through; the reason stays
       * in the worker's own log rather than on the page. */
      console.error("receipt forward failed", error && error.message);
      return reply({ ok: false, error: "The receipt could not be sent." }, 502, env, request);
    }
  }
};
