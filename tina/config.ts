import { defineConfig } from "tinacms";

const UI_FIELDS = [
      { type: "string", name: "navAbout", label: "AVIART" },
      { type: "string", name: "navWeek", label: "La semana" },
      { type: "string", name: "navAgenda", label: "Agenda" },
      { type: "string", name: "navCommunity", label: "Comunidad" },
      { type: "string", name: "navTickets", label: "Boletos" },
      { type: "string", name: "navSponsor", label: "Patrocinio" },
      { type: "string", name: "navRelive", label: "Relive" },
      { type: "string", name: "navContact", label: "Contacto" },
      { type: "string", name: "heroKicker", label: "Cinco d\u00edas \u00b7 Cinco experiencias \u00b7 Una identidad" },
      { type: "string", name: "ctaExplore", label: "Explora la semana" },
      { type: "string", name: "ctaTickets", label: "Obt\u00e9n tus boletos" },
      { type: "string", name: "cdDays", label: "D\u00edas" },
      { type: "string", name: "cdHours", label: "Horas" },
      { type: "string", name: "cdMinutes", label: "Minutos" },
      { type: "string", name: "cdSeconds", label: "Segundos" },
      { type: "string", name: "cdPreview", label: "Vista previa \u00b7 Fecha por confirmar" },
      { type: "string", name: "cdSoon", label: "Fecha pr\u00f3ximamente" },
      { type: "string", name: "cdLabel", label: "Cuenta regresiva" },
      { type: "string", name: "evoKicker", label: "La evoluci\u00f3n" },
      { type: "string", name: "evoTitle", label: "De AVIART a AVIART WEEK" },
      { type: "string", name: "edKicker", label: "Cuatro ediciones de AVIART" },
      { type: "string", name: "edLabel", label: "Ediciones realizadas" },
      { type: "string", name: "photoSlot", label: "Foto oficial" },
      { type: "string", name: "videoSlot", label: "Video oficial" },
      { type: "string", name: "playFilm", label: "Reproducir" },
      { type: "string", name: "expKicker", label: "Las cinco experiencias" },
      { type: "string", name: "day", label: "D\u00eda" },
      { type: "string", name: "scrollHint", label: "Desliza para recorrer la semana" },
      { type: "string", name: "agendaKicker", label: "Agenda" },
      { type: "string", name: "agendaTitle", label: "El programa, d\u00eda a d\u00eda" },
      { type: "string", name: "detailsSoon", label: "Detalles pr\u00f3ximamente" },
      { type: "string", name: "agendaNote", label: "Horarios, actividades y participantes se publicar\u00e1n aqu\u00ed una" },
      { type: "string", name: "comKicker", label: "Nuestra comunidad" },
      { type: "string", name: "comTitle", label: "Qui\u00e9nes han sido parte de AVIART" },
      { type: "string", name: "comText", label: "A lo largo de sus ediciones, AVIART ha reunido a artistas, m" },
      { type: "string", name: "comHover", label: "Pasa el cursor para ver" },
      { type: "string", name: "tixKicker", label: "Boletos y accesos" },
      { type: "string", name: "tixTitle", label: "Boletos pr\u00f3ximamente" },
      { type: "string", name: "tixAvailable", label: "Reserva tu lugar" },
      { type: "string", name: "tixText", label: "El acceso a AVIART WEEK 2027 abrir\u00e1 muy pronto." },
      { type: "string", name: "tixWait", label: "Deja tu correo y s\u00e9 de los primeros en saberlo." },
      { type: "string", name: "email", label: "Correo" },
      { type: "string", name: "yourEmail", label: "Tu correo" },
      { type: "string", name: "joinList", label: "Unirme a la lista" },
      { type: "string", name: "getTickets", label: "Obt\u00e9n tus boletos" },
      { type: "string", name: "spKicker", label: "Patrocinio" },
      { type: "string", name: "spTitle", label: "Forma parte de AVIART WEEK" },
      { type: "string", name: "spText", label: "Invitamos a las marcas interesadas en formar parte de AVIART" },
      { type: "string", name: "fName", label: "Nombre" },
      { type: "string", name: "fCompany", label: "Empresa" },
      { type: "string", name: "fEmail", label: "Correo" },
      { type: "string", name: "fPhone", label: "Tel\u00e9fono" },
      { type: "string", name: "fMessage", label: "Mensaje" },
      { type: "string", name: "fSubject", label: "Asunto" },
      { type: "string", name: "spCta", label: "Ser patrocinador" },
      { type: "string", name: "ourSponsors", label: "Nuestros patrocinadores" },
      { type: "string", name: "strategicPartners", label: "Aliados estrat\u00e9gicos" },
      { type: "string", name: "tba", label: "Por anunciar" },
      { type: "string", name: "tbaSponsors", label: "Los patrocinadores de AVIART WEEK 2027 se presentar\u00e1n aqu\u00ed." },
      { type: "string", name: "tbaPartners", label: "Los aliados estrat\u00e9gicos de AVIART WEEK 2027 se presentar\u00e1n " },
      { type: "string", name: "relKicker", label: "AVIART Memories" },
      { type: "string", name: "relTitle", label: "Relive AVIART" },
      { type: "string", name: "edition", label: "Edici\u00f3n" },
      { type: "string", name: "aftermovie", label: "Aftermovie" },
      { type: "string", name: "awaiting", label: "Material oficial pr\u00f3ximamente" },
      { type: "string", name: "reserved", label: "Reservado para foto oficial" },
      { type: "string", name: "relNote", label: "El archivo de cada edici\u00f3n se abrir\u00e1 con fotograf\u00edas y video" },
      { type: "string", name: "ctKicker", label: "Contacto" },
      { type: "string", name: "ctTitle", label: "Hablemos" },
      { type: "string", name: "sGeneral", label: "Consulta general" },
      { type: "string", name: "sTickets", label: "Boletos" },
      { type: "string", name: "sSponsor", label: "Patrocinio" },
      { type: "string", name: "sPartners", label: "Alianzas" },
      { type: "string", name: "send", label: "Enviar mensaje" },
      { type: "string", name: "phone", label: "Tel\u00e9fono" },
      { type: "string", name: "fNav", label: "Navegaci\u00f3n" },
      { type: "string", name: "fFollow", label: "S\u00edguenos" },
      { type: "string", name: "channelsSoon", label: "Canales oficiales pr\u00f3ximamente" },
      { type: "string", name: "privacy", label: "Aviso de privacidad" },
      { type: "string", name: "terms", label: "T\u00e9rminos" },
      { type: "string", name: "mRequired", label: "Completa los campos obligatorios." },
      { type: "string", name: "mProto", label: "Prototipo: formulario validado. No se envi\u00f3 nada \u2014 integraci" },
      { type: "string", name: "mSending", label: "Enviando\u2026" },
      { type: "string", name: "mThanks", label: "Gracias. Nuestro equipo se pondr\u00e1 en contacto." },
      { type: "string", name: "mError", label: "No pudimos enviar tu mensaje. Int\u00e9ntalo de nuevo." },
      { type: "string", name: "menu", label: "Men\u00fa" },
      { type: "string", name: "close", label: "Cerrar" },
      { type: "string", name: "prev", label: "Anterior" },
      { type: "string", name: "next", label: "Siguiente" },
      { type: "string", name: "logoSoon", label: "Logo próximamente" }
];

/* ------------------------------------------------------------------
   AVIART WEEK 2027 — esquema del editor (Tina)
   Todo el sitio vive en content/site.json. Al guardar en /admin, Tina
   hace commit en GitHub y Vercel vuelve a publicar el sitio.
   ------------------------------------------------------------------ */

const branch = process.env.TINA_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || "main";

// Texto bilingüe { es, en }
const bi = (name: string, label: string, multiline = false, description?: string) => ({
  type: "object" as const, name, label, description,
  fields: [
    { type: "string" as const, name: "es", label: "Español", ui: multiline ? { component: "textarea" } : undefined },
    { type: "string" as const, name: "en", label: "English", ui: multiline ? { component: "textarea" } : undefined },
  ],
});
const img = (name: string, label: string, description?: string) => ({ type: "image" as const, name, label, description });
const str = (name: string, label: string, description?: string) => ({ type: "string" as const, name, label, description });

const logoList = (name: string, label: string) => ({
  type: "object" as const, name, label, list: true,
  ui: { itemProps: (i: any) => ({ label: i?.name || "Nuevo logotipo" }) },
  fields: [str("name", "Nombre"), img("logo", "Logotipo (SVG o PNG)"), str("url", "Sitio web (https://…)")],
});

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "media", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "site",
        label: "Sitio AVIART WEEK",
        path: "content",
        format: "json",
        match: { include: "site" },
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          {
            type: "string", name: "defaultLang", label: "Idioma por defecto",
            options: [{ value: "es", label: "Español" }, { value: "en", label: "English" }],
          },
          {
            type: "object", name: "brand", label: "Logotipo",
            fields: [str("name", "Nombre de la marca"), img("logo", "Logotipo oficial (SVG de una tinta)", "El sitio lo colorea según la sección."), img("logoDark", "Versión oscura (opcional)")],
          },
          {
            type: "object", name: "event", label: "Fecha y contador",
            fields: [
              { type: "datetime", name: "startDate", label: "Fecha y hora de inicio", description: "Vacío = sin fecha confirmada.", ui: { timeFormat: "HH:mm" } },
              { type: "boolean", name: "countdownPreview", label: "Sin fecha: mostrar contador de vista previa" },
              bi("location", "Sede (aparece sobre el contador)"),
            ],
          },
          {
            type: "object", name: "hero", label: "Portada",
            fields: [
              { type: "object", name: "video", label: "Video de fondo", fields: [img("src", "Video (MP4)"), img("poster", "Imagen mientras carga")] },
              img("image", "Fotografía de fondo", "Se usa si no hay video."),
            ],
          },
          {
            type: "object", name: "evolution", label: "La evolución",
            fields: [
              bi("lead", "Introducción", true),
              bi("statement", "Frase principal", true),
              {
                type: "object", name: "paragraphs", label: "Párrafos",
                fields: [
                  { type: "string", name: "es", label: "Español", list: true, ui: { component: "textarea" } },
                  { type: "string", name: "en", label: "English", list: true, ui: { component: "textarea" } },
                ],
              },
              img("image", "Fotografía"),
            ],
          },
          {
            type: "object", name: "editions", label: "Ediciones realizadas",
            fields: [
              { type: "number", name: "count", label: "Número de ediciones" },
              bi("text", "Texto", true),
              bi("closing", "Cierre", true),
              { type: "object", name: "video", label: "Video", fields: [str("url", "Liga de YouTube/Vimeo"), img("src", "o sube el video"), img("poster", "Portada del video")] },
              { type: "image", name: "photos", label: "Fotos del collage (hasta 4)", list: true },
            ],
          },
          {
            type: "object", name: "days", label: "Los 5 días", list: true,
            ui: { itemProps: (i: any) => ({ label: `Día ${i?.num || ""} · ${i?.name || ""}` }) },
            fields: [
              str("id", "Identificador (no cambiar)"),
              str("num", "Número de día"),
              str("name", "Nombre de la experiencia"),
              { type: "string", name: "tone", label: "Atmósfera provisional", options: ["golf", "dinner", "hangar", "art", "gala"] },
              bi("note", "Descripción corta"),
              img("image", "Fotografía"),
              {
                type: "object", name: "agenda", label: "Agenda", list: true,
                ui: { itemProps: (i: any) => ({ label: `${i?.time || ""} ${i?.title?.es || "Actividad"}` }) },
                fields: [str("time", "Hora (ej. 19:00)"), bi("title", "Actividad"), bi("description", "Descripción", true), { type: "string", name: "participants", label: "Participantes", list: true }],
              },
            ],
          },
          {
            type: "object", name: "community", label: "Comunidad",
            fields: [{
              type: "object", name: "categories", label: "Categorías", list: true,
              ui: { itemProps: (i: any) => ({ label: i?.label?.es || "Categoría" }) },
              fields: [str("key", "Clave (no cambiar)"), bi("label", "Nombre"), { type: "image", name: "images", label: "Logotipos (PNG transparente o SVG)", description: "Aparecen en un cintillo corriendo. Se muestran en blanco sobre negro.", list: true }],
            }],
          },
          {
            type: "object", name: "tickets", label: "Boletos",
            fields: [
              { type: "boolean", name: "salesEnabled", label: "Venta abierta" },
              str("ticketUrl", "Liga de compra"),
              { type: "object", name: "waitlist", label: "Lista de espera", fields: [{ type: "boolean", name: "enabled", label: "Mostrar lista de espera" }] },
              {
                type: "object", name: "tiers", label: "Tipos de acceso", list: true,
                ui: { itemProps: (i: any) => ({ label: i?.name?.es || "Acceso" }) },
                fields: [bi("name", "Nombre"), bi("description", "Descripción", true), str("price", "Precio"), str("currency", "Moneda"), bi("availability", "Disponibilidad"), str("url", "Liga de compra")],
              },
            ],
          },
          logoList("sponsors", "Patrocinadores"),
          logoList("partners", "Aliados estratégicos"),
          {
            type: "object", name: "memories", label: "Relive AVIART",
            fields: [{
              type: "object", name: "editions", label: "Años", list: true,
              ui: { itemProps: (i: any) => ({ label: i?.year || "Nuevo año" }) },
              fields: [
                str("year", "Año"),
                str("num", "Etiqueta (igual al año)"),
                { type: "object", name: "aftermovie", label: "Aftermovie", fields: [str("url", "Liga de YouTube/Vimeo"), img("poster", "Portada")] },
                {
                  type: "object", name: "media", label: "Galería", list: true,
                  ui: { itemProps: (i: any) => ({ label: i?.caption?.es || (i?.type === "video" ? "Video" : "Foto") }) },
                  fields: [
                    img("src", "Foto o video"),
                    { type: "string", name: "type", label: "Tipo", options: [{ value: "image", label: "Foto" }, { value: "video", label: "Video" }] },
                    bi("caption", "Pie de foto"),
                    { type: "string", name: "size", label: "Tamaño", options: [{ value: "", label: "Normal" }, { value: "wide", label: "Ancha" }, { value: "tall", label: "Alta" }] },
                  ],
                },
              ],
            }],
          },
          { type: "object", name: "contact", label: "Contacto", fields: [str("email", "Correo"), str("phone", "Teléfono"), str("whatsapp", "WhatsApp")] },
          {
            type: "object", name: "social", label: "Redes sociales", list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label || "Red" }) },
            fields: [str("label", "Nombre (Instagram, LinkedIn…)"), str("url", "Liga")],
          },
          { type: "object", name: "legal", label: "Legales", fields: [str("privacy", "Aviso de privacidad (liga)"), str("terms", "Términos (liga)")] },
          {
            type: "object", name: "forms", label: "Formularios (integraciones)",
            fields: ["sponsor", "contact", "waitlist"].map((n) => ({ type: "object" as const, name: n, label: n, fields: [str("endpoint", "Endpoint (https://…)")] })),
          },
          {
            type: "object", name: "ui", label: "Textos del sitio (botones y etiquetas)",
            fields: [
              { type: "object", name: "es", label: "Español", fields: UI_FIELDS },
              { type: "object", name: "en", label: "English", fields: UI_FIELDS },
            ],
          },
        ],
      },
    ],
  },
});
