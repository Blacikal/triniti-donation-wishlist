/* Triniti - site configuration.
 *
 * This is the only file a non-developer needs to touch. Every content string
 * can stay "" and renders on the page as a placeholder box; paste the real
 * wording between the quotes and it appears in place of the box.
 *
 * placeholders: "hint" shows a dashed box with the words "To be filled in";
 *               "blank" shows the same box, empty, keeping its height.
 *
 * TWO LANGUAGES
 * The site is read in English and in Malay, so the wording about the home is
 * written twice, in place: { en: "...", ms: "..." }. A link, an icon path, a
 * number and a true/false are written once, because they read the same in both
 * languages. A list is written twice as a whole ({ en: [ ... ], ms: [ ... ] }),
 * so the two versions stay side by side and easy to compare.
 * site.js resolves { en, ms } at the moment it draws, from the language the
 * visitor chose, so nothing here needs a second file or a second copy.
 * When only the English is known, write en alone: a page in Malay then falls
 * back to the English wording for that entry rather than showing nothing.
 *
 * What is filled in below and what is not:
 *   - The prose in content.hero, content.about, content.story and
 *     content.trust is the home's own wording, written by the home. Do not
 *     rewrite it to sound better; only fix a typo if the home asks.
 *   - The address, the visiting hours, the founding year, the number of
 *     children and the registration numbers come from the home's own profile
 *     sheet, so they are written in.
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
 * The first number is also the one dialled from the "Questions?" strip at the
 * foot of every page, where it is written as a tel: link so a phone starts a
 * call. Change it here and both the dial link and the WhatsApp link change.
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
 *
 * LISTS
 * content.trust.points, content.about.care and content.story.* are read as
 * lists. A point written { lead, body } puts the lead in bold and the rest of
 * the sentence after it; a point written as a plain string is one line. Both
 * are printed as text, never as HTML, so a stray < or & is harmless.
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
    hours: {
      en: "9.30 am - 11.30 am, and 2.00 pm - 5.00 pm",
      ms: "9.30 pagi - 11.30 pagi, dan 2.00 petang - 5.00 petang"
    },
    mapsUrl: "https://maps.app.goo.gl/o9o1AnyUvTpeMB5y5?g_st=iw"
  },

  placeholders: "hint",

  content: {
    /* The top of the home page. The pictures cross-fade in turn, in the order
     * written here; the dots below them are the only control. The words are the
     * home's opening two paragraphs - the second one continues in content.about
     * further down the page, so the story reads once, not twice. */
    hero: {
      images: [
        {
          src: "assets/img/hero-1.jpg",
          alt: {
            en: "Children and staff from the home on an outing to the army museum",
            ms: "Kanak-kanak dan kakitangan rumah ini semasa lawatan ke muzium tentera"
          }
        },
        {
          src: "assets/img/hero-2.jpg",
          alt: {
            en: "The children in front of a green steam locomotive at the railway museum",
            ms: "Kanak-kanak di hadapan lokomotif wap hijau di muzium kereta api"
          }
        },
        {
          src: "assets/img/hero-3.jpg",
          alt: {
            en: "Children and staff together on the steps of the army museum",
            ms: "Kanak-kanak dan kakitangan bersama di tangga muzium tentera"
          }
        },
        {
          src: "assets/img/hero-4.jpg",
          alt: {
            en: "The group photographed on the stone steps in front of the museum sign",
            ms: "Kumpulan ini bergambar di tangga batu di hadapan papan tanda muzium"
          }
        }
      ],
      title: {
        en: "A home, and a family, since 1999",
        ms: "Sebuah rumah, dan sebuah keluarga, sejak 1999"
      },
      subtitle: {
        en:
          "Rumah Kanak-Kanak Triniti began with a simple wish. Nancy and Clemons " +
          "Joseph had no children of their own, and they wanted to be parents to " +
          "children who needed a loving family.",
        ms:
          "Rumah Kanak-Kanak Triniti bermula daripada satu hasrat yang sederhana. " +
          "Nancy dan Clemons Joseph, yang tidak mempunyai anak sendiri, menyimpan " +
          "impian untuk menjadi ibu bapa kepada kanak-kanak yang memerlukan kasih " +
          "sayang, perhatian dan sebuah keluarga yang dapat memberikan mereka " +
          "kehidupan yang lebih baik."
      },
      ctaLabel: { en: "Donate", ms: "Derma" },
      ctaHref: "donate.html",
      cta2Label: {
        en: "Message us on WhatsApp",
        ms: "Hantar mesej kepada kami di WhatsApp"
      },
      cta2Href: "#whatsapp"
    },

    /* The donate block sits above the Lend a Hand cards, on the home page and
     * on its own page. It shows two things only: the e-wallet QR and the bank
     * account. There is no amount to choose and no form to fill in. */
    donation: {
      title: {
        en: "Give what you can, today",
        ms: "Hulurkan sumbangan mengikut kemampuan anda, hari ini"
      },
      intro: {
        en:
          "Every ringgit goes into the running of the house: meals, school " +
          "costs, medical bills and the everyday expenses of raising twenty " +
          "children.",
        ms:
          "Setiap sumbangan yang diberikan akan digunakan untuk menampung " +
          "keperluan Rumah Kanak-Kanak Triniti, termasuk pembelian makanan, " +
          "perbelanjaan persekolahan, kos perubatan serta keperluan harian bagi " +
          "menjaga dan membesarkan 20 orang kanak-kanak"
      },
      pageTitle: { en: "Ways to donate", ms: "Cara untuk menderma" },
      pageSubtitle: {
        en:
          "Two ways to give: scan the e-wallet QR, or transfer to the home's " +
          "bank account. Nothing has to be filled in to pay.",
        ms:
          "Dua cara untuk memberi: imbas QR e-dompet, atau pindahkan ke akaun " +
          "bank rumah ini. Tiada apa yang perlu diisi untuk membayar."
      },
      currency: "RM",
      qrImage: "",
      qrCaption: {
        en: "Scan with any e-wallet app",
        ms: "Imbas dengan mana-mana aplikasi e-dompet"
      },
      ewalletName: "",
      bankName: "",
      accountName: "",
      accountNumber: "",
      swift: "",
      donateHref: "donate.html"
    },

    /* Sits directly under the two ways to give, on the home page and on the
     * donate page, so that the last thing a donor reads before paying is who
     * is holding the money. The closing line is printed above the donate
     * button at the foot of the block. */
    trust: {
      title: {
        en: "Your gift is in good hands",
        ms: "Sumbangan anda berada di tangan yang amanah"
      },
      points: {
        en: [
          "Registered with the Registrar of Societies (PPM-001-10-27071999)",
          "Registered with Jabatan Kebajikan Masyarakat Negeri Selangor",
          "Registered with Lembaga Hasil Dalam Negeri (LHDN) for tax exemption",
          "Governed by a committee of professionals who look after the welfare of the home",
          "Accounts audited every year by our audit committee"
        ],
        ms: [
          "Berdaftar dengan Pendaftar Pertubuhan (PPM-001-10-27071999)",
          "Berdaftar dengan Jabatan Kebajikan Masyarakat Negeri Selangor",
          "Berdaftar dengan Lembaga Hasil Dalam Negeri (LHDN) untuk pengecualian cukai",
          "Ditadbir oleh jawatankuasa profesional yang menjaga kebajikan rumah ini",
          "Akaun diaudit setiap tahun oleh jawatankuasa audit kami"
        ]
      },
      closing: {
        en:
          "Thank you for caring for our children. Whether you give, volunteer, or " +
          "simply share our story, you are part of our family.",
        ms:
          "Terima kasih kerana mengambil berat tentang anak-anak kami. Sama ada " +
          "anda menderma, menjadi sukarelawan, atau sekadar berkongsi kisah " +
          "kami, anda adalah sebahagian daripada keluarga kami."
      }
    },

    /* Sponsor A Child and Gift Of Love are not things this website can take.
     * A click on either card opens a short note saying so and pointing at the
     * contact page, instead of navigating anywhere. The href below is only
     * the fallback for a visitor without JavaScript. */
    cards: [
      {
        icon: "assets/img/icon-sponsor.svg",
        title: { en: "Sponsor A Child", ms: "Tajaan untuk Seorang Anak" },
        body: {
          en:
            "Cover one child's meals, school things and medical care month by " +
            "month. Message us and we will explain what it covers.",
          ms:
            "Bantu menampung keperluan seorang anak, termasuk makanan, " +
            "persekolahan dan rawatan perubatan secara bulanan. Hubungi kami " +
            "untuk mendapatkan maklumat lanjut mengenai bentuk tajaan dan " +
            "perbelanjaan yang terlibat."
        },
        href: "contact.html",
        modal: true
      },
      {
        icon: "assets/img/icon-gift.svg",
        title: { en: "Gift Of Love", ms: "Sumbangan Barangan Keperluan" },
        body: {
          en:
            "Rice, uniforms, school shoes, toiletries: tell us what you would " +
            "like to give and we will arrange a time to receive it.",
          ms:
            "Anda boleh menyumbangkan barangan keperluan seperti beras, pakaian " +
            "seragam, kasut sekolah dan barangan kebersihan diri. Maklumkan " +
            "kepada pihak kami mengenai barangan yang ingin disumbangkan supaya " +
            "urusan penerimaan dapat diselaraskan."
        },
        href: "contact.html",
        modal: true
      },
      {
        icon: "assets/img/icon-give.svg",
        title: { en: "Donate", ms: "Derma" },
        body: {
          en: "Scan the QR or transfer to the home's bank account. No form to fill in.",
          ms: "Imbas QR atau pindahkan ke akaun bank rumah ini. Tiada borang untuk diisi."
        },
        href: "donate.html",
        modal: false
      }
    ],

    /* The second half of the home page's story, and the four things every child
     * here is given. "Read our story" leads to story.html, which tells the
     * founding and a week at the home in full. */
    about: {
      title: { en: "About us", ms: "Mengenai Kami" },
      body: {
        en:
          "Today, 20 children call our home in Petaling Jaya their own. They have " +
          "a safe place to sleep, a house mother who is there every day, " +
          "caregivers who look after them, and people who cheer them on as they " +
          "grow.",
        ms:
          "Pada hari ini, seramai 20 orang kanak-kanak menjadikan rumah kami di " +
          "Petaling Jaya sebagai tempat berteduh dan membina kehidupan. Mereka " +
          "bukan sahaja mempunyai tempat tinggal yang selamat dan selesa, malah " +
          "turut mendapat kasih sayang daripada pengurus rumah yang sentiasa " +
          "bersama mereka, penjagaan yang sewajarnya serta sokongan daripada " +
          "individu yang prihatin terhadap perkembangan dan masa depan mereka."
      },
      careTitle: {
        en: "Every child here is cared for with:",
        ms: "Setiap kanak-kanak di sini diberikan:"
      },
      care: {
        en: [
          {
            lead: "A stable, loving home",
            body: "with a live-in administrator who is like a mother to them"
          },
          {
            lead: "Education",
            body:
              "in government schools and vocational training, with volunteer " +
              "tuition three times a week"
          },
          {
            lead: "Spiritual care",
            body: "as part of our Christian family life"
          },
          {
            lead: "Medical attention",
            body: "whenever it's needed"
          }
        ],
        ms: [
          {
            lead: "Persekitaran tempat tinggal yang selamat dan penuh kasih sayang",
            body:
              "– Dipantau oleh pengurus rumah yang menetap bersama mereka dan " +
              "berperanan sebagai seorang ibu dalam kehidupan seharian."
          },
          {
            lead: "Peluang pendidikan",
            body:
              "– Mengikuti pendidikan di sekolah kerajaan serta menjalani latihan " +
              "kemahiran vokasional. Mereka juga mendapat kelas bimbingan " +
              "tambahan yang dikendalikan oleh sukarelawan sebanyak tiga kali " +
              "seminggu."
          },
          {
            lead: "Bimbingan kerohanian",
            body:
              "– Menerapkan nilai-nilai kerohanian Kristian sebagai sebahagian " +
              "daripada kehidupan berkeluarga."
          },
          {
            lead: "Kemudahan rawatan kesihatan",
            body: "– Mendapatkan rawatan perubatan apabila diperlukan."
          }
        ]
      },
      closing: {
        en:
          "Many children who grew up here are now working professionals in " +
          "business and telecommunications. That is what your support helps make " +
          "possible.",
        ms:
          "Sebahagian daripada anak-anak yang pernah dibesarkan di sini kini " +
          "telah berjaya membina kerjaya sebagai golongan profesional dalam " +
          "bidang perniagaan dan telekomunikasi. Pencapaian ini membuktikan " +
          "bahawa dengan kasih sayang, peluang dan sokongan yang berterusan, " +
          "setiap anak berpeluang membina masa depan yang lebih baik."
      },
      closing2: {
        en:
          "These are among the meaningful results that your support and " +
          "donations bring about.",
        ms:
          "Inilah antara hasil bermakna yang dapat direalisasikan melalui " +
          "sokongan dan sumbangan anda."
      },
      founded: "1999",
      residents: { en: "20 children", ms: "20 kanak-kanak" },
      registration: "PPM-001-10-27071999",
      image: "assets/img/about.jpg",
      imageAlt: {
        en:
          "Children and staff of the home in traditional dress, gathered in front " +
          "of a Bodimas Charitable Foundation banner on a small stage",
        ms:
          "Kanak-kanak dan kakitangan rumah ini dalam pakaian tradisional, " +
          "berkumpul di hadapan sepanduk Bodimas Charitable Foundation di atas " +
          "pentas kecil"
      },
      storyLabel: { en: "Read our story", ms: "Kenali Kisah Kami dengan Lebih Lanjut" },
      storyHref: "story.html"
    },

    /* The Our Story page. Two halves, in the home's own words: how the home
     * began, and what an ordinary week looks like now. */
    story: {
      lead: {
        en: "A children's home in Petaling Jaya, run as a family since 1999.",
        ms: "Sebuah rumah kebajikan kanak-kanak di Petaling Jaya, diuruskan seperti sebuah keluarga sejak 1999."
      },
      beganTitle: { en: "How it all began", ms: "Bagaimana semuanya bermula" },
      began: {
        en: [
          "In 1999, with two children aged eight and nine, we opened our doors in " +
          "Taman Kanagapuram. They needed a new beginning and a place to belong, " +
          "and that is what we set out to give them.",
          "Over the years our home has moved and our family has grown, but our " +
          "vision has stayed the same: to live like a family, where children from " +
          "difficult beginnings are welcomed into a caring, stable home and given " +
          "a proper education."
        ],
        ms: [
          "Pada tahun 1999, dengan dua kanak-kanak berusia lapan dan sembilan " +
          "tahun, kami membuka pintu di Taman Kanagapuram. Mereka memerlukan " +
          "permulaan yang baharu dan tempat untuk dimiliki, dan itulah yang kami " +
          "berikan kepada mereka.",
          "Sepanjang tahun-tahun berlalu, rumah kami telah berpindah dan " +
          "keluarga kami telah bertambah, tetapi visi kami tetap sama: untuk " +
          "hidup seperti sebuah keluarga, di mana kanak-kanak dari latar " +
          "belakang yang sukar disambut ke dalam rumah yang penyayang dan stabil " +
          "serta diberikan pendidikan yang sewajarnya."
        ]
      },
      beganImage: "assets/img/story-began.jpg",
      beganAlt: {
        en: "Children and staff of the home in traditional dress, gathered together under a decorated archway",
        ms: "Kanak-kanak dan kakitangan rumah ini dalam pakaian tradisional, berkumpul di bawah gerbang berhias"
      },
      lifeTitle: { en: "Life at the home", ms: "Kehidupan di rumah ini" },
      life: {
        en: [
          "Our days are ordinary in the best way: school, homework, meals " +
          "together, and chores. Volunteers come to help with tuition three times " +
          "a week. Two of our young people are training in vocational fields, one " +
          "in culinary arts and one in electrical studies.",
          "On weekends we welcome universities, colleges, and companies for " +
          "outdoor programs on caring for the environment, being good citizens, " +
          "and growing in faith. These visits give the children friendships and " +
          "experiences beyond the home."
        ],
        ms: [
          "Hari-hari kami biasa sahaja, dan itulah yang terbaik: sekolah, kerja " +
          "rumah, makan bersama, dan kerja-kerja rumah. Sukarelawan datang " +
          "membantu kelas tuisyen tiga kali seminggu. Dua daripada belia kami " +
          "sedang menjalani latihan dalam bidang vokasional, seorang dalam seni " +
          "kulinari dan seorang dalam pengajian elektrik.",
          "Pada hujung minggu kami menyambut universiti, kolej dan syarikat " +
          "untuk program luar tentang menjaga alam sekitar, menjadi warganegara " +
          "yang baik, dan pertumbuhan iman. Lawatan ini memberi anak-anak " +
          "persahabatan dan pengalaman di luar rumah."
        ]
      },
      lifeImage: "assets/img/story-life.jpg",
      lifeAlt: {
        en: "A group of the children on a visit to a museum",
        ms: "Sekumpulan kanak-kanak semasa lawatan ke muzium"
      }
    },

    contactPage: {
      subtitle: {
        en:
          "Write, call or message us. For sponsorship and gifts of things, " +
          "WhatsApp is the fastest way to reach the home.",
        ms:
          "Tulis, telefon atau hantar mesej kepada kami. Untuk penajaan dan " +
          "sumbangan barangan, WhatsApp ialah cara terpantas untuk menghubungi " +
          "rumah ini."
      },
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
      title: {
        en: "Do you have a receipt to send?",
        ms: "Adakah anda mempunyai resit untuk dihantar?"
      },
      subtitle: {
        en:
          "If you have already paid, the home needs the receipt so the donation " +
          "can be recorded and acknowledged.",
        ms:
          "Jika anda sudah membuat bayaran, pihak rumah memerlukan resit itu " +
          "supaya sumbangan dapat direkodkan dan diiktiraf."
      },
      note: {
        en:
          "Attach the receipt from your bank or e-wallet app - a screenshot or a " +
          "PDF is fine. Nothing is uploaded to this website; your e-mail goes " +
          "straight to the home.",
        ms:
          "Sertakan resit daripada aplikasi bank atau e-dompet anda - tangkapan " +
          "skrin atau PDF juga boleh. Tiada apa-apa dimuat naik ke laman web " +
          "ini; e-mel anda terus sampai kepada pihak rumah."
      }
    },

    footer: {
      col1Title: { en: "The home", ms: "Rumah kami" },
      col1Links: [
        { label: { en: "Our story", ms: "Kisah Kami" }, href: "story.html" },
        { label: { en: "How to give", ms: "Kaedah Sumbangan" }, href: "donate.html" },
        { label: { en: "Send a receipt", ms: "Muat Naik Resit" }, href: "receipt.html" },
        { label: { en: "Contact", ms: "Hubungi Kami" }, href: "contact.html" }
      ],
      col2Title: { en: "Give", ms: "Sumbangan" },
      col2Links: [
        { label: { en: "Donate", ms: "Sumbangan Kewangan" }, href: "donate.html" },
        { label: { en: "Sponsor a child", ms: "Tajaan Kanak-Kanak" }, href: "contact.html" },
        { label: { en: "Gift of love", ms: "Sumbangan Barangan" }, href: "contact.html" }
      ],
      col3Title: { en: "Visit", ms: "Alamat" },
      col3Links: [
        { label: "No. 8, Jalan 12/6", href: "" },
        { label: "46200 Petaling Jaya", href: "" },
        { label: "Selangor, Malaysia", href: "" }
      ],
      col4Title: { en: "Registered", ms: "Pendaftaran" },
      col4Links: [
        { label: "PPM-001-10-27071999", href: "" },
        { label: { en: "Registrar of Societies", ms: "Pendaftar Pertubuhan" }, href: "" },
        { label: { en: "Selangor, Malaysia", ms: "Malaysia, Selangor" }, href: "" }
      ]
    }
  }
};
