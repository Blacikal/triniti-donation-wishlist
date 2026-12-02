/* Triniti - site configuration.
 *
 * This is the only file a non-developer needs to touch. Every content string
 * can stay "" and renders on the page as a placeholder box; paste the real
 * wording between the quotes and it appears in place of the box.
 *
 * placeholders: "hint" shows a dashed box with the words "To be filled in";
 *               "blank" shows the same box, empty, keeping its height.
 *
 * What is filled in below and what is not:
 *   - The address, the visiting hours, the founding year, the number of
 *     children and the registration number come from the home's own profile
 *     sheet, so they are written in. Everything about the home in content.* is
 *     draft wording taken from that sheet; edit it freely.
 *   - The two numbers, the contact person and the e-mail address are the ones
 *     the home gave for this website. The bank account is still empty: an empty
 *     value renders as a placeholder box, never as invented data.
 *
 * WHATSAPP
 * Both numbers the home gave are mobile numbers, so both are WhatsApp numbers
 * and each is shown as a WhatsApp link. Write them the way a person would,
 * e.g. "012-345 6789" or "+60 12-345 6789". Every WhatsApp link on the site is
 * derived from them: digits only, and a leading 0 is read as a Malaysian
 * number and becomes 60. org.whatsapp is the first number and the one the
 * generic "WhatsApp us" buttons use; org.whatsapp2 is the second. Either one
 * left "" simply disappears from the page - no disabled button, no gap.
 *
 * A card or footer link whose href is "#whatsapp" opens the first number;
 * "#whatsapp2" opens the second. "contact.html" is the better target for
 * anything that needs explaining, because that page carries the address, both
 * numbers and the visiting hours side by side.
 *
 * THE MAP
 * contactPage.mapEmbed is the address of a Google Maps embed: the map the
 * visitor sees is the live Google one, not a picture of it. org.mapsUrl is the
 * link behind the "Open map" button, so a visitor can carry the directions to
 * their own phone. Both are ordinary web addresses; leave either "" and the
 * map area falls back to a placeholder box.
 *
 * THE RECEIPT
 * receipt.* is only the wording. This website cannot take a file: the page
 * asks whether the donor has a receipt to send, and if so it shows the home's
 * e-mail address. Nothing is uploaded and nothing is stored anywhere.
 */
window.TRINITI_CONFIG = {
  defaultLocale: "en",
  org: {
    name: "Rumah Kanak-Kanak Triniti",
    address: "No. 8, Jalan 12/6, 46200 Petaling Jaya, Selangor, Malaysia",
    contactPerson: "Ms. Helen",
    whatsapp: "016-881 8505",
    whatsapp2: "+60 12-727 0352",
    whatsappUrl: "",
    email: "trinityhome_pj@yahoo.co.uk",
    hours: "9.30 am - 11.30 am, and 2.00 pm - 5.00 pm",
    mapsUrl: "https://maps.app.goo.gl/o9o1AnyUvTpeMB5y5?g_st=iw"
  },

  placeholders: "hint",

  content: {
    hero: {
      /* The picture slot at the top of the home page. Fill in one or more and
       * they cross-fade in turn, in the order written here; a single picture
       * simply stands still. Two or more are words-free: the dots below the
       * slot are the only control, and the pictures pause while a finger or a
       * pointer rests on them, and stop entirely for a visitor who has asked
       * their system to reduce motion. */
      images: [
        {
          src: "assets/img/hero-1.jpg",
          alt: "Children and staff from the home on an outing to the army museum"
        },
        {
          src: "assets/img/hero-2.jpg",
          alt: "The children in front of a green steam locomotive at the railway museum"
        },
        {
          src: "assets/img/hero-3.jpg",
          alt: "Children and staff together on the steps of the army museum"
        },
        {
          src: "assets/img/hero-4.jpg",
          alt: "The group photographed on the stone steps in front of the museum sign"
        }
      ],
      title: "A home, a family, and a future for every child",
      subtitle:
        "Triniti has been raising children in Petaling Jaya since 1999: " +
        "shelter, schooling, medical care and the steady love of a family.",
      ctaLabel: "Give today",
      ctaHref: "donate.html",
      cta2Label: "Talk to us on WhatsApp",
      cta2Href: "#whatsapp"
    },

    /* The donate block sits above the Lend a Hand cards, on the home page and
     * on its own page. It shows two things only: the e-wallet QR and the bank
     * account. There is no amount to choose and no form to fill in. */
    donation: {
      title: "Give what you can, today",
      intro:
        "Every ringgit goes into the running of the house: meals, school " +
        "costs, medical bills and the everyday expenses of raising twenty " +
        "children.",
      pageTitle: "Ways to donate",
      pageSubtitle:
        "Two ways to give: scan the e-wallet QR, or transfer to the home's " +
        "bank account. Nothing has to be filled in to pay.",
      currency: "RM",
      qrImage: "",
      qrCaption: "Scan with any e-wallet app",
      ewalletName: "",
      bankName: "",
      accountName: "",
      accountNumber: "",
      swift: "",
      donateHref: "donate.html"
    },

    /* Sponsor A Child and Gift Of Love are not things this website can take.
     * A click on either card opens a short note saying so and pointing at the
     * contact page, instead of navigating anywhere. The href below is only
     * the fallback for a visitor without JavaScript. */
    cards: [
      {
        icon: "assets/img/icon-sponsor.svg",
        title: "Sponsor A Child",
        body:
          "Cover one child's meals, school things and medical care month by " +
          "month. Message us and we will explain what it covers.",
        href: "contact.html",
        modal: true
      },
      {
        icon: "assets/img/icon-gift.svg",
        title: "Gift Of Love",
        body:
          "Rice, uniforms, school shoes, toiletries: tell us what you would " +
          "like to give and we will arrange a time to receive it.",
        href: "contact.html",
        modal: true
      },
      {
        icon: "assets/img/icon-give.svg",
        title: "Donate",
        body: "Scan the QR or transfer to the home's bank account. No form to fill in.",
        href: "donate.html",
        modal: false
      }
    ],

    about: {
      body:
        "Trinity Childrens Home (Rumah Kanak-Kanak Triniti) was set up in 1999 " +
        "by Nancy and Clemons Joseph, a husband and wife who had no children of " +
        "their own. They founded the home to be parents to children who did not " +
        "have a loving family environment. It began in Taman Kanagapuram with " +
        "two orphaned children, aged eight and nine. Today the home is a " +
        "Christian home caring for 20 children, with spiritual care, education, " +
        "protection and medical attention, and tuition classes three times a " +
        "week given by volunteers.",
      founded: "1999",
      residents: "20 children",
      registration: "PPM-001-10-27071999",
      image: "assets/img/about.jpg",
      imageAlt:
        "Three photographs from the home's year: children with their red packets, " +
        "a Joy Day celebration, and the Talent Show Night certificates"
    },

    contactPage: {
      subtitle:
        "Write, call or message us. For sponsorship and gifts of things, " +
        "WhatsApp is the fastest way to reach the home.",
      /* The live Google map, shown where a picture of a map would otherwise
       * sit. Any Google Maps embed address works; this one pins the home. */
      mapEmbed:
        "https://www.google.com/maps?q=Rumah+Kanak-kanak+Triniti+Childrens+" +
        "Home,+8,+Jalan+12/6,+46200+Petaling+Jaya,+Selangor&z=16&output=embed"
    },

    /* The page behind "Receipt". It exists so a donor who has already paid can
     * get the proof of payment to the home. This website cannot take the file,
     * so the page answers the question honestly: it shows the e-mail address
     * and asks the donor to send it there. */
    receipt: {
      title: "Do you have a receipt to send?",
      subtitle:
        "If you have already paid, the home needs the receipt so the donation " +
        "can be recorded and acknowledged.",
      note:
        "Attach the receipt from your bank or e-wallet app - a screenshot or a " +
        "PDF is fine. Nothing is uploaded to this website; your e-mail goes " +
        "straight to the home."
    },

    footer: {
      col1Title: "The home",
      col1Links: [
        { label: "About us", href: "index.html#about" },
        { label: "How to give", href: "donate.html" },
        { label: "Send a receipt", href: "receipt.html" },
        { label: "Contact", href: "contact.html" }
      ],
      col2Title: "Give",
      col2Links: [
        { label: "Donate", href: "donate.html" },
        { label: "Sponsor a child", href: "contact.html" },
        { label: "Gift of love", href: "contact.html" }
      ],
      col3Title: "Visit",
      col3Links: [
        { label: "No. 8, Jalan 12/6", href: "" },
        { label: "46200 Petaling Jaya", href: "" },
        { label: "Selangor, Malaysia", href: "" }
      ],
      col4Title: "Registered",
      col4Links: [
        { label: "PPM-001-10-27071999", href: "" },
        { label: "Registrar of Societies, Selangor", href: "" }
      ]
    }
  }
};
