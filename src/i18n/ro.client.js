import {
  eventTypeOptions,
  formMessages,
  navigation,
  siteConfig,
} from '@/lib/site-config'

/**
 * Textele componentelor interactive, în română. Singura parte a dicționarului
 * care ajunge în codul trimis browserului; restul stă în ro.js, pe server.
 */
const roClient = {
  lang: 'ro',

  dateLocale: 'ro-RO',

  layout: {
    skipToContent: 'Sari la conținut',
    homeAria: `${siteConfig.name} — pagina principală`,
    mainNav: 'Navigare principală',
    footerNav: 'Navigare în subsol',
    menu: 'Meniu',
    openMenu: 'Deschide meniul',
    closeMenu: 'Închide meniul',
    requestOffer: 'Cere o ofertă',
    languageLabel: 'Limba site-ului',
    breadcrumbs: 'Firimituri',
  },

  nav: navigation,

  common: {
    all: 'Toate',
    home: 'Acasă',
    backHome: 'Înapoi la pagina principală',
    writeUs: 'Scrie-ne',
    projectPhotoAlt: (title, category) => `${category}: ${title}, decor DianeDecor`,
  },

  testimonials: {
    more: 'Afișează mai multe',
    counter: (shown, total) => `${shown} din ${total} recenzii`,
  },

  lightbox: {
    open: (index, total) => `Deschide imaginea ${index} din ${total}`,
    gallery: (title) => `Galerie — ${title}`,
    close: 'Închide galeria',
    previous: 'Imaginea anterioară',
    next: 'Imaginea următoare',
    image: (title, index) => `${title} — imaginea ${index}`,
  },

  beforeAfter: {
    before: 'Înainte',
    after: 'După',
    slider: 'Compară sala înainte și după decor',
    value: (position) => `${position}% înainte`,
    beforeAlt: (title) => `${title}, înainte de decor`,
    afterAlt: (title) => `${title}, după decor`,
    caption: 'Trage de linie ca să vezi sala înainte și după decor.',
  },

  form: {
    name: 'Nume și prenume',
    phone: 'Telefon',
    email: 'Email (opțional)',
    eventType: 'Tipul evenimentului',
    choose: 'Alege...',
    eventTypeOther: 'Descrie evenimentul',
    eventTypeOtherPlaceholder: 'De exemplu: petrecere de firmă, botez...',
    eventDate: 'Data evenimentului',
    dateFree: 'Data e liberă la noi.',
    dateBooked:
      'Avem deja un eveniment în ziua asta. Scrie-ne totuși: uneori putem prelua și un decor mai mic sau te ajutăm cu o zi apropiată.',
    location: 'Locația evenimentului',
    guestCount: 'Număr aproximativ de invitați',
    message: 'Mesaj',
    messagePlaceholder: 'Spune-ne pe scurt ce îți dorești: sala, paleta de culori, ce zone vrei decorate.',
    honeypot: 'Nu completa acest câmp',
    sending: 'Se trimite...',
    submit: 'Trimite cererea',
    consent: 'Trimițând formularul ești de acord să te contactăm pe telefon sau email.',
    successTitle: 'Cererea a fost trimisă',
    another: 'Trimite altă cerere',
    eventTypes: Object.fromEntries(eventTypeOptions.map((option) => [option, option])),
    messages: formMessages,
  },

  channels: {
    title: 'Contactele noastre',
    call: 'Sună-ne',
    callWithNumber: (phone) => `Sună-ne: ${phone}`,
    instagram: 'Scrie-ne în Instagram',
    whatsapp: 'Scrie-ne în WhatsApp',
    viber: 'Scrie-ne în Viber',
    offer: 'Cere o ofertă',
    offerDetail: 'Formular, răspundem în aceeași zi',
    close: 'Închide',
  },


  errors: {
    title: 'Ceva nu a mers bine',
    text: 'Nu am reușit să încărcăm conținutul. Încearcă din nou sau sună-ne direct.',
    retry: 'Încearcă din nou',
    portfolioTitle: 'Nu am putut încărca portofoliul',
    portfolioText: 'A apărut o problemă la încărcarea proiectelor. Încearcă din nou sau sună-ne direct.',
  },

  notFound: {
    eyebrow: 'Eroare 404',
    title: 'Pagina nu a fost găsită',
    text: 'Adresa pe care ai accesat-o nu există sau a fost mutată. Te invităm să explorezi restul site-ului nostru.',
    home: 'Pagina principală',
    portfolio: 'Vezi portofoliul',
  },
}

export default roClient
