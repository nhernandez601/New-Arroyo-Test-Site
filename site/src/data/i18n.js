// Words used on buttons, labels and menus, in English and Spanish.
import { services, LINKS } from "./site.js";

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

/** Build a link for a page in a language. path like "services/dental/" */
export function u(lang, path = "") {
  const p = path.replace(/^\//, "");
  return BASE + (lang === "es" ? "es/" : "") + p;
}
export const asset = (p) => BASE + "assets/" + p.replace(/^\//, "");
export const ext = (href) => /^https?:/.test(href);

export const T = {
  en: {
    lang: "en", other: "es", otherLabel: "Español", sample: "Sample site for review · This is not the live Arroyo Vista website",
    skip: "Skip to main content", menu: "Menu", close: "Close", portal: "Patient Portal", donate: "Donate", careers: "Careers",
    findLocation: "Find a location", contact: "Contact us", call: "Call", clinics: "Clinics",
    newPt: "New patient? Call", viewFlyer: "View flyer", verEs: "Ver en español", seeAll: "See all", learnMore: "Learn more",
    directions: "Get directions", byCar: "Driving directions", byTransit: "Transit directions", openMaps: "Opens Google Maps",
    openToday: "Open today", closedToday: "Closed today", emergency: "In case of an emergency call 911.",
    servicesVary: "Services vary by location. Please call to confirm and schedule.",
    footerAbout: "The Community's Healthcare Connection, Since 1981. A nonprofit, Joint Commission accredited Federally Qualified Health Center.",
    privacy: "Privacy Policy", rights: "Patient Rights", npp: "Notice of Privacy Practices", home: "Home",
    whatWeOffer: "What we offer", whoFor: "Who it's for", howBook: "How to make an appointment", where: "Where",
    bookText: "Call any of our clinics to make an appointment. Current patients can also request appointments through the Patient Portal.",
    whereText: "Services vary by location. Call to confirm which clinic offers this service.",
    crisis: "In a crisis? Call or text 988, the Suicide & Crisis Lifeline, to talk with a trained counselor. For more resources, visit the Los Angeles County Department of Mental Health.",
    pdf: "PDF", spanishPdf: "Spanish PDF", events: "Events & announcements",
  },
  es: {
    lang: "es", other: "en", otherLabel: "English", sample: "Sitio de muestra para revisión · Este no es el sitio oficial de Arroyo Vista",
    skip: "Saltar al contenido principal", menu: "Menú", close: "Cerrar", portal: "Portal del Paciente", donate: "Donar", careers: "Empleos",
    findLocation: "Buscar una clínica", contact: "Contáctenos", call: "Llamar", clinics: "Clínicas",
    newPt: "¿Paciente nuevo? Llame al", viewFlyer: "Ver volante", verEs: "View in English", seeAll: "Ver todo", learnMore: "Más información",
    directions: "Cómo llegar", byCar: "Indicaciones en auto", byTransit: "Indicaciones en transporte público", openMaps: "Abre Google Maps",
    openToday: "Abierto hoy", closedToday: "Cerrado hoy", emergency: "En caso de emergencia, llame al 911.",
    servicesVary: "Los servicios varían según la clínica. Llame para confirmar y hacer su cita.",
    footerAbout: "Su conexión con la salud en la comunidad, desde 1981. Un centro de salud calificado federalmente (FQHC), sin fines de lucro y acreditado por The Joint Commission.",
    privacy: "Política de Privacidad", rights: "Derechos del Paciente", npp: "Aviso de Prácticas de Privacidad", home: "Inicio",
    whatWeOffer: "Qué ofrecemos", whoFor: "Para quién es", howBook: "Cómo hacer una cita", where: "Dónde",
    bookText: "Llame a cualquiera de nuestras clínicas para hacer una cita. Los pacientes actuales también pueden solicitar citas en el Portal del Paciente.",
    whereText: "Los servicios varían según la clínica. Llame para confirmar qué clínica ofrece este servicio.",
    crisis: "¿Está en crisis? Llame o envíe un mensaje de texto al 988, la Línea de Prevención del Suicidio y Crisis, para hablar con un consejero capacitado. Para más recursos, visite el Departamento de Salud Mental del Condado de Los Ángeles.",
    pdf: "PDF", spanishPdf: "PDF en español", events: "Eventos y avisos",
  },
};

// The "cascade" (mega menu) panels. Each has links on the left and a feature card on the right.
export function nav(lang) {
  const L = (en, es) => (lang === "es" ? es : en);
  return [
    {
      id: "services", label: L("Services", "Servicios"), href: u(lang, "services/"),
      links: services.map((s) => ({ label: s.name[lang], href: u(lang, `services/${s.slug}/`) })),
      feature: {
        img: "services/family-medicine.webp", kicker: L("New patients", "Pacientes nuevos"), title: L("Care for the whole family", "Atención para toda la familia"),
        text: L("Medical, dental, vision, and behavioral health care. Call (323) 254-5221 ext. 9022 to become a patient.", "Atención médica, dental, de la vista y de salud mental. Llame al (323) 254-5221 ext. 9022 para hacerse paciente."),
        button: L("View all services", "Ver todos los servicios"), href: u(lang, "services/"),
      },
    },
    {
      id: "locations", label: L("Locations", "Clínicas"), href: u(lang, "locations/"),
      links: [
        { label: "Highland Park", href: u(lang, "locations/#highland-park") },
        { label: "Lincoln Heights", href: u(lang, "locations/#lincoln-heights") },
        { label: "El Sereno – Valley Blvd.", href: u(lang, "locations/#el-sereno-valley") },
        { label: "El Sereno – Huntington", href: u(lang, "locations/#el-sereno-huntington") },
        { label: L("Mobile Medical Clinic", "Clínica Médica Móvil"), href: u(lang, "locations/#mobile-clinic") },
        { label: L("Hours, maps & directions", "Horarios, mapas e indicaciones"), href: u(lang, "locations/") },
      ],
      feature: {
        img: "lincoln-heights.webp", kicker: L("Four clinics + mobile clinic", "Cuatro clínicas + clínica móvil"), title: L("Find a clinic near you", "Encuentre una clínica cerca de usted"),
        text: L("Highland Park is open Saturdays, 8am–5pm. In case of an emergency call 911.", "Highland Park abre los sábados de 8am a 5pm. En caso de emergencia, llame al 911."),
        button: L("See all locations", "Ver todas las clínicas"), href: u(lang, "locations/"),
      },
    },
    {
      id: "resources", label: L("Patient Resources", "Pacientes"), title: L("Patient Resources", "Recursos para Pacientes"), href: u(lang, "patient-resources/"),
      links: [
        { label: L("Patient Portal", "Portal del Paciente"), href: u(lang, "patient-resources/patient-portal/") },
        { label: L("Patient forms", "Formularios"), href: u(lang, "patient-resources/forms/") },
        { label: L("Medical records request", "Solicitud de expedientes médicos"), href: u(lang, "patient-resources/records-request/") },
        { label: L("Payment options & insurance", "Opciones de pago y seguros"), href: u(lang, "patient-resources/payment-options/") },
        { label: L("Patient rights", "Derechos del paciente"), href: u(lang, "patient-rights/") },
        { label: L("Notice of Privacy Practices", "Aviso de Prácticas de Privacidad"), href: u(lang, "patient-resources/privacy-practices/") },
      ],
      feature: {
        img: "resources.webp", kicker: L("Patient portal", "Portal del paciente"), title: L("Your health, 24/7", "Su salud, 24/7"),
        text: L("Message your care team, request appointments, see lab results, and pay bills from your phone.", "Envíe mensajes a su equipo de atención, solicite citas, vea resultados y pague facturas desde su teléfono."),
        button: L("Learn about the portal", "Conozca el portal"), href: u(lang, "patient-resources/patient-portal/"),
      },
    },
    {
      id: "faq", label: L("FAQ", "Preguntas"), href: u(lang, "faq/"),
      links: [
        { label: L("Paying for care & insurance", "Pagos y seguros"), href: u(lang, "faq/#cost") },
        { label: L("Appointments & visits", "Citas y consultas"), href: u(lang, "faq/#appointments") },
        { label: L("Doctors & services", "Médicos y servicios"), href: u(lang, "faq/#services") },
        { label: L("Health tips", "Consejos de salud"), href: u(lang, "faq/#health") },
        { label: L("Patient Portal help", "Ayuda con el Portal"), href: u(lang, "faq/#portal") },
        { label: L("All questions", "Todas las preguntas"), href: u(lang, "faq/") },
      ],
      feature: {
        img: "flyers/portal-en.webp", kicker: L("Still have a question?", "¿Tiene otra pregunta?"), title: L("We're here to help", "Estamos para ayudarle"),
        text: L("Call (323) 254-5221 and our bilingual staff will help. In case of an emergency call 911.", "Llame al (323) 254-5221 y nuestro personal bilingüe le ayudará. En caso de emergencia, llame al 911."),
        button: L("See all questions", "Ver todas las preguntas"), href: u(lang, "faq/"),
      },
    },
    {
      id: "about", label: L("About", "Nosotros"), href: u(lang, "about/"),
      links: [
        { label: L("About Arroyo Vista", "Sobre Arroyo Vista"), href: u(lang, "about/") },
        { label: L("Our mission", "Nuestra misión"), href: u(lang, "about/#mission") },
        { label: "The Joint Commission", href: u(lang, "about/joint-commission/") },
        { label: L("Careers", "Empleos"), href: LINKS.careers },
        { label: L("Privacy policy", "Política de privacidad"), href: u(lang, "privacy-policy/") },
      ],
      feature: {
        img: "tjc-logo.webp", contain: true, kicker: L("Quality you can trust", "Calidad en la que puede confiar"), title: L("Joint Commission accredited", "Acreditados por The Joint Commission"),
        text: L("Arroyo Vista has earned Joint Commission accreditation since 1994 and is certified as a Primary Care Medical Home.", "Arroyo Vista ha obtenido la acreditación de The Joint Commission desde 1994 y está certificada como Hogar Médico de Atención Primaria."),
        button: L("About our accreditation", "Sobre nuestra acreditación"), href: u(lang, "about/joint-commission/"),
      },
    },
    {
      id: "involved", label: L("Get Involved", "Participe"), href: u(lang, "get-involved/"),
      links: [
        { label: L("Events & announcements", "Eventos y avisos"), href: u(lang, "get-involved/#events") },
        { label: L("Volunteer", "Voluntariado"), href: u(lang, "get-involved/#volunteer") },
        { label: L("Community programs", "Programas comunitarios"), href: u(lang, "get-involved/#community") },
        { label: L("Donate", "Donar"), href: LINKS.donate },
      ],
      feature: {
        img: "community.webp", kicker: L("Support your community", "Apoye a su comunidad"), title: L("Every gift makes a difference", "Cada donación hace la diferencia"),
        text: L("Help neighbors get checkups, glasses, and the care they need, regardless of ability to pay.", "Ayude a sus vecinos a recibir chequeos, anteojos y la atención que necesitan, sin importar su capacidad de pago."),
        button: L("Donate", "Donar"), href: LINKS.donate,
      },
    },
  ];
}
