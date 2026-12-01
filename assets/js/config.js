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
 *   - The address, the founding year, the number of children and the
 *     registration number come from the home's own profile sheet, so they are
 *     written in. Everything about the home in content.* is draft wording taken
 *     from that sheet; edit it freely.
 *   - Phone, WhatsApp, e-mail, visiting hours and the bank account are left
 *     empty on purpose: the home has not given them to this repository yet.
 *     An empty value renders as a placeholder box, never as invented data.
 *
 * WHATSAPP
 * Put the number in org.whatsapp the way a person would write it, e.g.
 * "012-345 6789" or "+60 12-345 6789". Every WhatsApp link on the site is
 * derived from it: digits only, and a leading 0 is read as a Malaysian number
 * and becomes 60. Until it is filled in, every WhatsApp button stays visibly
 * disabled. org.whatsappUrl exists only for the case where a link other than
 * wa.me/<number> is wanted; leave it "" otherwise.
 *
 * A card or footer link whose href is "#whatsapp" opens WhatsApp directly;
 * use it only where a message is the whole interaction. "contact.html" is the
 * better target for anything that needs explaining, because that page carries
 * the address, the number and the visiting hours side by side.
 */
window.TRINITI_CONFIG = {
  defaultLocale: "en",
  org: {
    name: "Rumah Kanak-Kanak Triniti",
    address: "No. 8, Jalan 12/6, 46200 Petaling Jaya, Selangor, Malaysia",
    phone: "",
    whatsapp: "",
    whatsappUrl: "",
    email: "",
    hours: "",
    mapsUrl: ""
  },

  placeholders: "hint",

  content: {
    logo: "",

    hero: {
      image: "",
      imageAlt: "",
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

    cards: [
      {
        icon: "",
        title: "Sponsor A Child",
        body:
          "Cover one child's meals, school things and medical care month by " +
          "month. Message us and we will explain what it covers.",
        href: "contact.html"
      },
      {
        icon: "",
        title: "Gift Of Love",
        body:
          "Rice, uniforms, school shoes, toiletries: tell us what you would " +
          "like to give and we will arrange a time to receive it.",
        href: "contact.html"
      },
      {
        icon: "",
        title: "Donate",
        body: "Scan the QR or transfer to the home's bank account. No form to fill in.",
        href: "donate.html"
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
      image: "",
      imageAlt: ""
    },

    programs: [
      {
        image: "",
        imageAlt: "",
        title: "Everyday life at the home",
        body:
          "A stay-in administrator who is a mother to the children, two " +
          "caregivers, and part-time volunteers who help run the office. The " +
          "children study at government schools; two are in vocational training, " +
          "one in culinary school and one in electrical studies.",
        linkLabel: "",
        linkHref: ""
      },
      {
        image: "",
        imageAlt: "",
        title: "Beyond the gate",
        body:
          "Outdoor programmes with universities, colleges and companies: " +
          "environment awareness, civic consciousness and spiritual teaching " +
          "during the weekends. Our vision is to live like a family, so that " +
          "children from hard circumstances grow up with shelter, a stable " +
          "environment and a proper education.",
        linkLabel: "",
        linkHref: ""
      }
    ],

    contactPage: {
      subtitle:
        "Write, call or message us. For sponsorship and gifts of things, " +
        "WhatsApp is the fastest way to reach the home.",
      mapImage: "",
      mapAlt: ""
    },

    footer: {
      col1Title: "The home",
      col1Links: [
        { label: "About us", href: "index.html#about" },
        { label: "How to give", href: "donate.html" },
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
