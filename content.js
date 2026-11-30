/* =====================================================================
   AVIART WEEK 2027 — CONTENIDO EDITABLE (ES / EN)
   ---------------------------------------------------------------------
   Todo el contenido del sitio vive aquí, separado del diseño.
   Textos bilingües: { es: "…", en: "…" }.
   Si un dato no está confirmado, déjalo en null o [] y el sitio
   muestra automáticamente un estado elegante de "Próximamente".
   ===================================================================== */
window.AVIART_CONTENT = {

  defaultLang: "es",       // "es" | "en"

  brand: {
    name: "AVIART",
    logo: "assets/aviart-logo.svg", // logotipo oficial en SVG (fill="currentColor" para que tome el color de cada sección)
    logoDark: null         // versión oscura para fondos claros
  },

  /* Tipografía oficial Artegra: URL de cada archivo (.woff2/.otf). Se suben desde el administrador. */
  fonts: {
    displayRegular: null, displayMedium: null, displayBold: null,   // Artegra Sans Expanded
    textLight: null, textRegular: null, textMedium: null            // Artegra Sans
  },

  event: {
    // Fecha real en ISO 8601 con zona horaria, ej. "2027-05-10T19:00:00-06:00".
    startDate: null,
    // Mientras startDate sea null y esto sea true, el contador corre en modo VISTA PREVIA
    // (fecha demostrativa, claramente etiquetada). Ponlo en false para mostrar solo "Próximamente".
    countdownPreview: true,
    location: { es: null, en: null }
  },

  hero: {
    video: null,           // { src: "/media/hero.mp4", poster: "/media/hero.jpg" }
    image: null
  },

  evolution: {
    lead: {
      es: "AVIART conecta aviación privada, arte, lujo, negocios y experiencias exclusivas.",
      en: "AVIART connects private aviation, art, luxury, business and exclusive experiences."
    },
    statement: {
      es: "En 2027, AVIART amplía su formato y presenta AVIART WEEK.",
      en: "In 2027, AVIART expands its format and presents AVIART WEEK."
    },
    paragraphs: {
      es: [
        "Una programación de cinco días con experiencias distintas que integran golf, gastronomía, bienestar, arte y una gala de cierre.",
        "Cinco propuestas con identidad propia, conectadas por el concepto AVIART."
      ],
      en: [
        "A five-day programme of distinct experiences bringing together golf, gastronomy, wellness, art and a closing gala.",
        "Five proposals, each with its own identity, connected by the AVIART concept."
      ]
    },
    image: null
  },

  editions: {
    count: 4,
    text: {
      es: "Hasta 2026, AVIART ha celebrado cuatro ediciones que han contribuido a construir su identidad y consolidar un encuentro entre la aviación privada, el arte y las experiencias.",
      en: "Through 2026, AVIART has held four editions that have helped build its identity and establish a meeting point between private aviation, art and experiences."
    },
    closing: {
      es: "Esta trayectoria es el punto de partida de nuestra siguiente etapa.",
      en: "This journey is the starting point of our next chapter."
    },
    video: null,           // { src | url, poster }
    photos: []             // ["/media/editions/01.jpg", …] — hasta 5 se muestran en el collage
  },

  days: [
    { id: "day-01", num: "01", name: "Golf Day",           tone: "golf",   image: null,
      note: null, agenda: [] },
    { id: "day-02", num: "02", name: "The Dinner",         tone: "dinner", image: null,
      note: { es: "Experiencia gastronómica de alta cocina, concepto Michelin", en: "A haute cuisine experience, Michelin concept" }, agenda: [] },
    { id: "day-03", num: "03", name: "Women's Experience", tone: "hangar", image: null,
      note: { es: "Wellness en un hangar", en: "Wellness in a hangar" }, agenda: [] },
    { id: "day-04", num: "04", name: "Art Night",          tone: "art",    image: null,
      note: { es: "Cóctel privado", en: "A private cocktail" }, agenda: [] },
    { id: "day-05", num: "05", name: "AVIART Gala",        tone: "gala",   image: null,
      note: { es: "El evento principal", en: "The main event" }, agenda: [] }
    /* agenda: [ { time: "19:00", title: {es,en}, description: {es,en}, participants: ["…"] } ] */
  ],

  community: {
    categories: [
      { key: "artists",  label: { es: "Artistas",  en: "Artists"  }, images: [] },
      { key: "brands",   label: { es: "Marcas",    en: "Brands"   }, images: [] },
      { key: "partners", label: { es: "Aliados",   en: "Partners" }, images: [] },
      { key: "guests",   label: { es: "Invitados", en: "Guests"   }, images: [] }
    ]
  },

  tickets: {
    salesEnabled: false,
    ticketUrl: null,
    tiers: [],             /* [ { name:{es,en}, description:{es,en}, price, currency, availability:{es,en}, url } ] */
    waitlist: { enabled: true }
  },

  sponsors: [],            /* [ { name, logo, url } ] */
  partners: [],

  memories: {
    // Ediciones visibles en Relive AVIART (la primera se muestra por defecto).
    editions: [
      { num: "2026", year: "2026", aftermovie: null, media: [] },
      { num: "2025", year: "2025", aftermovie: null, media: [] }
      /* aftermovie: { url: "https://vimeo.com/…", poster: "/media/poster.jpg" }
         media: [ { type: "image"|"video", src: "…", caption: {es,en}, size: "wide"|"tall"|"" } ] */
    ]
  },

  contact: { email: null, phone: null, whatsapp: null },
  social: [],              /* [ { label: "Instagram", url: "…" } ] */
  legal: { privacy: null, terms: null },

  forms: {                 // endpoint que reciba POST JSON (CRM, Formspree, webhook). null = no envía.
    sponsor:  { endpoint: null },
    contact:  { endpoint: null },
    waitlist: { endpoint: null }
  },

  /* ------------------------------ TEXTOS DE INTERFAZ ------------------------------ */
  ui: {
    es: {
      navAbout: "AVIART", navWeek: "La semana", navAgenda: "Agenda", navCommunity: "Comunidad",
      navTickets: "Boletos", navSponsor: "Patrocinio", navRelive: "Relive", navContact: "Contacto",
      heroKicker: "Cinco días · Cinco experiencias · Una identidad",
      ctaExplore: "Explora la semana", ctaTickets: "Obtén tus boletos",
      cdDays: "Días", cdHours: "Horas", cdMinutes: "Minutos", cdSeconds: "Segundos",
      cdPreview: "Vista previa · Fecha por confirmar", cdSoon: "Fecha próximamente", cdLabel: "Cuenta regresiva",
      evoKicker: "La evolución", evoTitle: "De AVIART a AVIART WEEK",
      edKicker: "Cuatro ediciones de AVIART", edLabel: "Ediciones realizadas",
      photoSlot: "Foto oficial", videoSlot: "Video oficial", playFilm: "Reproducir",
      expKicker: "Las cinco experiencias", day: "Día", scrollHint: "Desliza para recorrer la semana",
      agendaKicker: "Agenda", agendaTitle: "El programa, día a día",
      detailsSoon: "Detalles próximamente", agendaNote: "Horarios, actividades y participantes se publicarán aquí una vez confirmados.",
      comKicker: "Nuestra comunidad", comTitle: "Quiénes han sido parte de AVIART",
      comText: "A lo largo de sus ediciones, AVIART ha reunido a artistas, marcas, aliados e invitados que han formado parte de cada experiencia.",
      comHover: "Pasa el cursor para ver",
      tixKicker: "Boletos y accesos", tixTitle: "Boletos próximamente", tixAvailable: "Reserva tu lugar",
      tixText: "El acceso a AVIART WEEK 2027 abrirá muy pronto.", tixWait: "Deja tu correo y sé de los primeros en saberlo.",
      email: "Correo", yourEmail: "Tu correo", joinList: "Unirme a la lista", getTickets: "Obtén tus boletos",
      spKicker: "Patrocinio", spTitle: "Forma parte de AVIART WEEK",
      spText: "Invitamos a las marcas interesadas en formar parte de AVIART WEEK 2027 a iniciar una conversación con nuestro equipo.",
      fName: "Nombre", fCompany: "Empresa", fEmail: "Correo", fPhone: "Teléfono", fMessage: "Mensaje", fSubject: "Asunto",
      spCta: "Ser patrocinador",
      ourSponsors: "Nuestros patrocinadores", strategicPartners: "Aliados estratégicos",
      tba: "Por anunciar", tbaSponsors: "Los patrocinadores de AVIART WEEK 2027 se presentarán aquí.",
      tbaPartners: "Los aliados estratégicos de AVIART WEEK 2027 se presentarán aquí.",
      relKicker: "AVIART Memories", relTitle: "Relive AVIART", edition: "Edición",
      aftermovie: "Aftermovie", awaiting: "Material oficial próximamente", reserved: "Reservado para foto oficial",
      relNote: "El archivo de cada edición se abrirá con fotografías y videos oficiales.",
      ctKicker: "Contacto", ctTitle: "Hablemos",
      sGeneral: "Consulta general", sTickets: "Boletos", sSponsor: "Patrocinio", sPartners: "Alianzas",
      send: "Enviar mensaje", phone: "Teléfono",
      fNav: "Navegación", fFollow: "Síguenos", channelsSoon: "Canales oficiales próximamente",
      privacy: "Aviso de privacidad", terms: "Términos",
      mRequired: "Completa los campos obligatorios.", mProto: "Prototipo: formulario validado. No se envió nada — integración pendiente.",
      mSending: "Enviando…", mThanks: "Gracias. Nuestro equipo se pondrá en contacto.", mError: "No pudimos enviar tu mensaje. Inténtalo de nuevo.",
      menu: "Menú", close: "Cerrar", prev: "Anterior", next: "Siguiente"
    },
    en: {
      navAbout: "AVIART", navWeek: "The Week", navAgenda: "Agenda", navCommunity: "Community",
      navTickets: "Tickets", navSponsor: "Sponsorship", navRelive: "Relive", navContact: "Contact",
      heroKicker: "Five days · Five experiences · One identity",
      ctaExplore: "Explore the week", ctaTickets: "Get tickets",
      cdDays: "Days", cdHours: "Hours", cdMinutes: "Minutes", cdSeconds: "Seconds",
      cdPreview: "Preview · Date to be confirmed", cdSoon: "Date coming soon", cdLabel: "Countdown",
      evoKicker: "The evolution", evoTitle: "From AVIART to AVIART WEEK",
      edKicker: "Four editions of AVIART", edLabel: "Editions held",
      photoSlot: "Official photo", videoSlot: "Official film", playFilm: "Play",
      expKicker: "The five experiences", day: "Day", scrollHint: "Scroll through the week",
      agendaKicker: "Agenda", agendaTitle: "The programme, day by day",
      detailsSoon: "Details coming soon", agendaNote: "Schedule, activities and participants will be published here once confirmed.",
      comKicker: "Our community", comTitle: "Those who have been part of AVIART",
      comText: "Across its editions, AVIART has brought together artists, brands, partners and guests who have been part of every experience.",
      comHover: "Hover to view",
      tixKicker: "Tickets & access", tixTitle: "Tickets coming soon", tixAvailable: "Reserve your place",
      tixText: "Access to AVIART WEEK 2027 will open very soon.", tixWait: "Leave your email and be among the first to know.",
      email: "Email", yourEmail: "Your email", joinList: "Join the list", getTickets: "Get tickets",
      spKicker: "Sponsorship", spTitle: "Become part of AVIART WEEK",
      spText: "Brands interested in being part of AVIART WEEK 2027 are invited to start a conversation with our team.",
      fName: "Name", fCompany: "Company", fEmail: "Email", fPhone: "Phone", fMessage: "Message", fSubject: "Subject",
      spCta: "Become a sponsor",
      ourSponsors: "Our sponsors", strategicPartners: "Strategic partners",
      tba: "To be announced", tbaSponsors: "The sponsors of AVIART WEEK 2027 will be presented here.",
      tbaPartners: "The strategic partners of AVIART WEEK 2027 will be presented here.",
      relKicker: "AVIART Memories", relTitle: "Relive AVIART", edition: "Edition",
      aftermovie: "Aftermovie", awaiting: "Official material coming soon", reserved: "Reserved for official photography",
      relNote: "Each edition's archive will open with official photographs and films.",
      ctKicker: "Contact", ctTitle: "Let's talk",
      sGeneral: "General inquiry", sTickets: "Tickets", sSponsor: "Sponsorship", sPartners: "Partnerships",
      send: "Send message", phone: "Phone",
      fNav: "Navigate", fFollow: "Follow", channelsSoon: "Official channels coming soon",
      privacy: "Privacy notice", terms: "Terms",
      mRequired: "Please complete the required fields.", mProto: "Prototype: form validated. Nothing was sent — integration pending.",
      mSending: "Sending…", mThanks: "Thank you. Our team will be in touch.", mError: "We could not send your message. Please try again.",
      menu: "Menu", close: "Close", prev: "Previous", next: "Next"
    }
  }
};
