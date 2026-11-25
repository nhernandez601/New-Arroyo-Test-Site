// ============================================================================
// ALL SITE CONTENT (English + Spanish) LIVES IN THIS FILE.
// To change wording: edit the text between the quotes, keep the commas.
// "en" = English, "es" = Spanish. Spanish copy must be reviewed by a native
// bilingual staff member before launch.
// ============================================================================

export const LINKS = {
  portal: "https://medfusion.net/arroyovistafamilyhealthfoundation-28235/portal/#/user/login", // Medfusion login
  donate: "https://toucan-dog-ytjp.squarespace.com/donate", // online donation form (used on our Donate page)
  paypal: "https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=SUXDQET3354DJ", // current site's PayPal button
  careers:
    "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=8e5211d3-9381-4cdc-9ef5-4f2fea8b4e9b&ccId=19000101_000001&type=MP&lang=en_US",
  video: "oT9PYEF3o1o",
  mapEmbed: "https://www.google.com/maps/d/embed?mid=1-kpacRt39JhHjzzQKr1mbOhB7Vqy4okf&hl=en_US&ehbc=2E312F",
  forms: "https://www.arroyovista.org/s/", // current Squarespace file location
};

export const PHONE_MAIN = { label: "(323) 254-5221", tel: "+13232545221" };
export const PHONE_NEW = { label: "(323) 254-5221 ext. 9022", tel: "+13232545221,9022" };

// ---------------------------------------------------------------- Locations
export const locations = [
  {
    id: "highland-park", name: "Highland Park", img: "highland-park.webp",
    street: "6000 N. Figueroa St.", city: "Los Angeles, CA 90042",
    phones: [
      { en: "Medical & Specialty", es: "Médico y especialidades", label: "(323) 254-5221", tel: "+13232545221" },
      { en: "Dental", es: "Dental", label: "(323) 254-5221 ext. 9002", tel: "+13232545221,9002" },
    ],
    hours: { en: ["Monday–Friday: 8am–6pm", "Saturday: 8am–5pm"], es: ["Lunes a viernes: 8am–6pm", "Sábado: 8am–5pm"] },
    open: { 1: "8am–6pm", 2: "8am–6pm", 3: "8am–6pm", 4: "8am–6pm", 5: "8am–6pm", 6: "8am–5pm" },
  },
  {
    id: "lincoln-heights", name: "Lincoln Heights", img: "lincoln-heights.webp",
    street: "2411 N. Broadway", city: "Los Angeles, CA 90031",
    phones: [
      { en: "Medical & Specialty", es: "Médico y especialidades", label: "(323) 987-2000", tel: "+13239872000" },
      { en: "Dental", es: "Dental", label: "(323) 987-2060", tel: "+13239872060" },
    ],
    hours: { en: ["Monday–Friday: 8am–5pm"], es: ["Lunes a viernes: 8am–5pm"] },
    open: { 1: "8am–5pm", 2: "8am–5pm", 3: "8am–5pm", 4: "8am–5pm", 5: "8am–5pm" },
  },
  {
    id: "el-sereno-valley", name: "El Sereno – Valley Blvd.", img: "el-sereno-valley.webp",
    street: "4815 Valley Blvd., Suite C", city: "Los Angeles, CA 90032",
    phones: [{ en: "Medical & Specialty", es: "Médico y especialidades", label: "(323) 222-1134", tel: "+13232221134" }],
    hours: { en: ["Monday–Friday: 8am–5pm"], es: ["Lunes a viernes: 8am–5pm"] },
    open: { 1: "8am–5pm", 2: "8am–5pm", 3: "8am–5pm", 4: "8am–5pm", 5: "8am–5pm" },
  },
  {
    id: "el-sereno-huntington", name: "El Sereno – Huntington", img: "el-sereno-huntington.webp",
    street: "4837 Huntington Dr. North", city: "Los Angeles, CA 90032",
    phones: [{ en: "Medical & Specialty", es: "Médico y especialidades", label: "(323) 225-0024", tel: "+13232250024" }],
    hours: { en: ["Monday–Friday: 8am–5pm"], es: ["Lunes a viernes: 8am–5pm"] },
    open: { 1: "8am–5pm", 2: "8am–5pm", 3: "8am–5pm", 4: "8am–5pm", 5: "8am–5pm" },
  },
  {
    id: "mobile-clinic", name: { en: "Mobile Medical Clinic", es: "Clínica Médica Móvil" }, img: "mobile.webp", mobile: true,
    phones: [{ en: "Community Outreach", es: "Alcance Comunitario", label: "(323) 987-2000", tel: "+13239872000" }],
    hours: { en: ["Hours vary. Call Community Outreach for the schedule."], es: ["El horario varía. Llame a Alcance Comunitario para conocer el calendario."] },
  },
];

// ---------------------------------------------------------------- Services offered at each clinic
// Confirmed by Noe (2026-11-25). Use the service "slug" names from the list below.
export const servicesAt = {
  "highland-park": ["family-medicine", "pediatrics", "prenatal-care", "womens-health", "dental", "optometry", "behavioral-health", "podiatry", "imaging", "enhanced-care-management", "referrals-pharmacy"],
  "lincoln-heights": ["family-medicine", "pediatrics", "womens-health", "dental", "optometry", "behavioral-health", "podiatry", "imaging", "enhanced-care-management", "referrals-pharmacy"],
  "el-sereno-huntington": ["family-medicine", "dental", "behavioral-health", "enhanced-care-management", "imaging", "referrals-pharmacy"],
  "el-sereno-valley": ["family-medicine"],
};
export const clinicsFor = (slug) => locations.filter((l) => (servicesAt[l.id] || []).includes(slug));

// ---------------------------------------------------------------- Services
export const services = [
  {
    slug: "family-medicine", icon: "heart-pulse", img: "family-medicine.webp", featured: true,
    name: { en: "Family Medicine", es: "Medicina Familiar" },
    short: { en: "Checkups, screenings, and care for ongoing conditions like diabetes.", es: "Chequeos, pruebas de detección y atención para condiciones crónicas como la diabetes." },
    intro: {
      en: "Our team of family medicine doctors, internists, general practice doctors, nurse practitioners, and a physician assistant cares for your whole family. This includes our Diabetes Case Management Program.",
      es: "Nuestro equipo de médicos de medicina familiar, internistas, médicos generales, enfermeras practicantes y un asistente médico atiende a toda su familia. Esto incluye nuestro Programa de Manejo de Casos de Diabetes.",
    },
    offers: {
      en: ["Annual physical and wellness exams", "Cholesterol and blood sugar screenings", "Cancer screenings: prostate (PSA), colon, mammograms, and cervical (Pap)", "Family planning", "STD/STI testing and treatment", "HIV testing", "TB testing", "Psychosocial assessments", "Chronic disease management", "Free blood pressure checks", "Senior care: physical, vision, and hearing exams; flu, COVID, pneumococcal, and RSV vaccines; Medicare help", "Diabetes classes, one-on-one counseling, and free glucometers", "Laboratory, pharmacy, and specialty referrals"],
      es: ["Exámenes físicos y de bienestar anuales", "Pruebas de colesterol y azúcar en la sangre", "Pruebas de detección de cáncer: próstata (PSA), colon, mamografías y cervical (Papanicolaou)", "Planificación familiar", "Pruebas y tratamiento de ETS/ITS", "Prueba del VIH", "Prueba de tuberculosis (TB)", "Evaluaciones psicosociales", "Manejo de enfermedades crónicas", "Toma de presión arterial gratis", "Atención para adultos mayores: exámenes físicos, de la vista y del oído; vacunas contra la gripe, COVID, neumococo y VSR; ayuda con Medicare", "Clases de diabetes, consejería individual y glucómetros gratis", "Laboratorio, farmacia y referidos a especialistas"],
    },
    who: { en: "Adults, seniors, and the whole family.", es: "Adultos, adultos mayores y toda la familia." },
    note: { en: "Check with your health plan for any rewards for completing a wellness exam. For diabetes classes and our Case Management Program, call (323) 254-5221.", es: "Consulte con su plan de salud si ofrece premios por completar un examen de bienestar. Para clases de diabetes y nuestro Programa de Manejo de Casos, llame al (323) 254-5221." },
  },
  {
    slug: "pediatrics", icon: "blocks", img: "pediatrics.webp", featured: true,
    name: { en: "Pediatrics", es: "Pediatría" },
    short: { en: "Well-child visits, school and sports physicals, and free immunizations.", es: "Consultas de niño sano, exámenes físicos escolares y deportivos, y vacunas gratis." },
    intro: {
      en: "We help every child and teen in our community stay healthy, active, and happy. We follow the American Academy of Pediatrics and Children's Presumptive Eligibility (CPE) Program guidelines for checkups, physical exams, and immunizations.",
      es: "Ayudamos a cada niño y adolescente de nuestra comunidad a mantenerse sano, activo y feliz. Seguimos las guías de la Academia Americana de Pediatría y del Programa de Elegibilidad Presunta para Niños (CPE) para chequeos, exámenes físicos y vacunas.",
    },
    offers: {
      en: ["Physical exams, including back-to-school and sports physicals", "Free immunizations", "Developmental assessments", "Obesity prevention", "Asthma care", "Lab testing, including lead testing", "TB testing", "Psychosocial assessments", "Hearing exams", "Health education", "Confidential STD testing, teen pregnancy, and family planning services", "Dental and optometry care for children"],
      es: ["Exámenes físicos, incluidos los de regreso a clases y deportivos", "Vacunas gratis", "Evaluaciones del desarrollo", "Prevención de la obesidad", "Atención del asma", "Pruebas de laboratorio, incluida la prueba de plomo", "Prueba de tuberculosis (TB)", "Evaluaciones psicosociales", "Exámenes del oído", "Educación sobre la salud", "Pruebas confidenciales de ETS, servicios de embarazo en adolescentes y planificación familiar", "Atención dental y de la vista para niños"],
    },
    who: { en: "Babies, children, and teens.", es: "Bebés, niños y adolescentes." },
  },
  {
    slug: "prenatal-care", icon: "baby", img: "prenatal.webp", featured: true,
    name: { en: "Prenatal Care / OB-GYN", es: "Cuidado Prenatal / Ginecología y Obstetricia" },
    short: { en: "Care from your first pregnancy test through delivery and after.", es: "Atención desde su primera prueba de embarazo hasta el parto y después." },
    intro: {
      en: "From pregnancy to delivery, Arroyo Vista is with your family every step of the way. Every mother and baby should have prenatal care starting in the first trimester. Our board-certified OB/GYN doctors have many years of experience, and we work with accredited community hospitals for deliveries, hospital stays, and care after birth.",
      es: "Desde el embarazo hasta el parto, Arroyo Vista acompaña a su familia en cada paso. Toda madre y todo bebé deben recibir cuidado prenatal desde el primer trimestre. Nuestros ginecólogos y obstetras certificados tienen muchos años de experiencia, y trabajamos con hospitales comunitarios acreditados para los partos, las estancias en el hospital y la atención después del nacimiento.",
    },
    offers: {
      en: ["Free pregnancy test (if you qualify for a program)", "Prenatal care", "Comprehensive Perinatal Services Program (CPSP)", "Assessment and counseling", "Ultrasound", "Deliveries at contracted community hospitals", "Postpartum care", "Family planning", "Access to the Sweet Success Program for pregnant patients with diabetes", "Referrals to WIC", "Referrals to breastfeeding classes"],
      es: ["Prueba de embarazo gratis (si califica para un programa)", "Cuidado prenatal", "Programa Integral de Servicios Perinatales (CPSP)", "Evaluación y consejería", "Ultrasonido", "Partos en hospitales comunitarios contratados", "Atención después del parto", "Planificación familiar", "Acceso al Programa Sweet Success para pacientes embarazadas con diabetes", "Referidos al programa WIC", "Referidos a clases de lactancia"],
    },
    who: { en: "People who are pregnant or planning a pregnancy.", es: "Personas embarazadas o que planean un embarazo." },
  },
  {
    slug: "womens-health", icon: "flower-2", img: "womens-health.webp",
    name: { en: "Women's Health", es: "Salud de la Mujer" },
    short: { en: "Exams, Pap tests, mammograms, and family planning.", es: "Exámenes, Papanicolaou, mamografías y planificación familiar." },
    intro: {
      en: "Women have special health needs, and our team is here for every stage of life. Our Mammography Program is accredited by the American College of Radiology (ACR). Free mammograms and breast exams are available for those who qualify, and our case management staff will guide you through each step.",
      es: "Las mujeres tienen necesidades de salud especiales, y nuestro equipo está aquí para cada etapa de la vida. Nuestro Programa de Mamografía está acreditado por el Colegio Americano de Radiología (ACR). Hay mamografías y exámenes de los senos gratis para quienes califiquen, y nuestro personal de manejo de casos le guiará en cada paso.",
    },
    offers: {
      en: ["Annual physical exams", "Pap smears", "Pelvic exams", "Gynecology and obstetric services", "Breast exams", "Mammograms", "Family planning, including IUDs", "STD/STI testing and treatment", "HIV testing", "TB testing", "Psychosocial assessments"],
      es: ["Exámenes físicos anuales", "Papanicolaou", "Exámenes pélvicos", "Servicios de ginecología y obstetricia", "Exámenes de los senos", "Mamografías", "Planificación familiar, incluido el DIU", "Pruebas y tratamiento de ETS/ITS", "Prueba del VIH", "Prueba de tuberculosis (TB)", "Evaluaciones psicosociales"],
    },
    who: { en: "Women of all ages.", es: "Mujeres de todas las edades." },
  },
  {
    slug: "dental", icon: "smile", img: "dental.webp", featured: true,
    name: { en: "Dental", es: "Dental" },
    short: { en: "Cleanings, fillings, root canals, dentures, and extractions.", es: "Limpiezas, empastes, endodoncias, dentaduras y extracciones." },
    intro: {
      en: "Our dental team cares for adults and children, with or without insurance. We offer low-cost dental plans for those who qualify. Whatever your situation, we will do our best to meet your needs and give you something to smile about.",
      es: "Nuestro equipo dental atiende a adultos y niños, con o sin seguro. Ofrecemos planes dentales de bajo costo para quienes califiquen. Sea cual sea su situación, haremos todo lo posible para atender sus necesidades y darle una razón para sonreír.",
    },
    offers: {
      en: ["Oral exams", "X-rays", "Oral hygiene instructions", "Routine checkups", "Cleanings", "Root canals (endodontics)", "Fillings, dentures, partials, crowns, and bridges", "Cosmetic dentistry", "Oral surgery (extractions)"],
      es: ["Exámenes orales", "Radiografías", "Instrucciones de higiene oral", "Chequeos de rutina", "Limpiezas", "Endodoncias (tratamientos de conducto)", "Empastes, dentaduras, parciales, coronas y puentes", "Odontología cosmética", "Cirugía oral (extracciones)"],
    },
    who: { en: "Adults and children.", es: "Adultos y niños." },
    phoneNote: { en: "Dental appointments: Highland Park (323) 254-5221 ext. 9002 · Lincoln Heights (323) 987-2060", es: "Citas dentales: Highland Park (323) 254-5221 ext. 9002 · Lincoln Heights (323) 987-2060" },
  },
  {
    slug: "optometry", icon: "eye", img: "optometry.webp", featured: true,
    name: { en: "Optometry", es: "Optometría" },
    short: { en: "Eye exams and a full optical shop for glasses.", es: "Exámenes de la vista y óptica completa para anteojos." },
    intro: {
      en: "Our optometry team offers eye care for adults and children, plus a full optical shop with a wide selection of frames.",
      es: "Nuestro equipo de optometría ofrece atención de la vista para adultos y niños, además de una óptica completa con una gran variedad de armazones.",
    },
    offers: {
      en: ["Annual eye exams, including dilation", "Diagnosis and treatment of minor eye conditions", "Glaucoma and cataract testing", "Full optical shop: eyeglasses, designer frames, and sunglasses", "Eyeglass repairs and adjustments"],
      es: ["Exámenes anuales de la vista, incluida la dilatación", "Diagnóstico y tratamiento de problemas menores de los ojos", "Pruebas de glaucoma y cataratas", "Óptica completa: anteojos, armazones de diseñador y lentes de sol", "Reparación y ajuste de anteojos"],
    },
    who: { en: "Adults and children.", es: "Adultos y niños." },
  },
  {
    slug: "behavioral-health", icon: "brain", img: "behavioral-health.webp", featured: true,
    name: { en: "Behavioral Health", es: "Salud Mental" },
    short: { en: "Counseling, case management, and links to community resources.", es: "Consejería, manejo de casos y conexión con recursos comunitarios." },
    intro: {
      en: "Our integrated Behavioral Health Program supports patients who need mental health and substance use services. Our team includes Licensed Clinical Social Workers (LCSW) and Behavioral Health Case Managers.",
      es: "Nuestro Programa Integrado de Salud Mental apoya a los pacientes que necesitan servicios de salud mental y de uso de sustancias. Nuestro equipo incluye Trabajadores Sociales Clínicos Licenciados (LCSW) y Administradores de Casos de Salud Mental.",
    },
    offers: {
      en: ["Assessment and referral", "Short-term individual counseling", "Case management", "Links to community resources"],
      es: ["Evaluación y referidos", "Consejería individual a corto plazo", "Manejo de casos", "Conexión con recursos comunitarios"],
    },
    who: { en: "Adults, teens, and families who need emotional or mental health support.", es: "Adultos, adolescentes y familias que necesitan apoyo emocional o de salud mental." },
    crisis: true,
  },
  {
    slug: "podiatry", icon: "footprints", img: "podiatry.webp",
    name: { en: "Podiatry", es: "Podiatría" },
    short: { en: "Foot exams, diabetic foot checks, and ingrown toenails.", es: "Exámenes de los pies, revisiones para diabéticos y uñas enterradas." },
    intro: { en: "Healthy feet keep you moving. Our podiatry services treat common foot problems and help people with diabetes protect their feet.", es: "Unos pies sanos le mantienen en movimiento. Nuestros servicios de podiatría tratan problemas comunes de los pies y ayudan a las personas con diabetes a proteger sus pies." },
    offers: {
      en: ["Foot exams", "Orthotics", "Nail fungus and athlete's foot treatment", "Ingrown toenails", "Diabetic foot checks"],
      es: ["Exámenes de los pies", "Plantillas ortopédicas", "Tratamiento de hongos en las uñas y pie de atleta", "Uñas enterradas", "Revisión de pies para diabéticos"],
    },
    who: { en: "Adults, including patients with diabetes.", es: "Adultos, incluidos los pacientes con diabetes." },
  },
  {
    slug: "imaging", icon: "scan", img: "imaging.webp",
    name: { en: "Imaging", es: "Imágenes Médicas" },
    short: { en: "X-rays, mammography, and ultrasound.", es: "Radiografías, mamografías y ultrasonido." },
    intro: { en: "On-site imaging means fewer trips and faster answers for you and your care team.", es: "Los servicios de imágenes en la clínica significan menos viajes y respuestas más rápidas para usted y su equipo de atención." },
    offers: { en: ["X-rays", "Mammography", "Ultrasound"], es: ["Radiografías", "Mamografías", "Ultrasonido"] },
    who: { en: "Patients referred by their Arroyo Vista provider.", es: "Pacientes referidos por su proveedor de Arroyo Vista." },
  },
  {
    slug: "enhanced-care-management", icon: "handshake", img: "ecm.webp",
    name: { en: "Enhanced Care Management", es: "Manejo de Atención Mejorada" },
    short: { en: "A care manager to help Medi-Cal members with complex needs.", es: "Un administrador de atención para ayudar a miembros de Medi-Cal con necesidades complejas." },
    intro: {
      en: "Enhanced Care Management (ECM) is a Medi-Cal benefit. It takes a whole-person approach to the medical and social needs of Medi-Cal managed care patients with complex needs. Each enrolled patient gets a Lead Care Manager who coordinates their care.",
      es: "El Manejo de Atención Mejorada (ECM) es un beneficio de Medi-Cal. Atiende a la persona en su totalidad, incluidas las necesidades médicas y sociales de pacientes de Medi-Cal con necesidades complejas. Cada paciente inscrito recibe un Administrador Principal de Atención que coordina su atención.",
    },
    offers: {
      en: ["Medical and social service appointments", "Medication management", "Help after a hospital stay", "Applications for community programs and social services, including housing, transportation, and in-home support"],
      es: ["Citas médicas y de servicios sociales", "Manejo de medicamentos", "Ayuda después de una estancia en el hospital", "Solicitudes para programas comunitarios y servicios sociales, incluidos vivienda, transporte y apoyo en el hogar"],
    },
    who: { en: "Medi-Cal managed care members with complex health and social needs.", es: "Miembros de planes de atención administrada de Medi-Cal con necesidades complejas de salud y sociales." },
  },
  {
    slug: "referrals-pharmacy", icon: "pill", img: "pharmacy.webp",
    name: { en: "Referrals & Pharmacy", es: "Referidos y Farmacia" },
    short: { en: "Help with specialist referrals and discounted prescriptions.", es: "Ayuda con referidos a especialistas y medicamentos con descuento." },
    intro: {
      en: "Our bilingual referral coordinators help with your specialty care. They work with you to speed up prior authorizations, schedule specialist appointments, and find quality specialists in our area. We also offer discounted medicines through the 340B program and contracted pharmacies for those who qualify, and an on-site pharmacy at our Highland Park clinic.",
      es: "Nuestros coordinadores de referidos bilingües le ayudan con su atención especializada. Trabajan con usted para agilizar las autorizaciones previas, programar citas con especialistas y encontrar especialistas de calidad en nuestra área. También ofrecemos medicamentos con descuento a través del programa 340B y farmacias contratadas para quienes califiquen, y una farmacia en nuestra clínica de Highland Park.",
    },
    offers: {
      en: ["Specialty referral coordination", "Help with prior authorizations", "Scheduling specialist appointments", "Discounted medicines (340B) for those who qualify", "On-site pharmacy at Highland Park"],
      es: ["Coordinación de referidos a especialistas", "Ayuda con autorizaciones previas", "Programación de citas con especialistas", "Medicamentos con descuento (340B) para quienes califiquen", "Farmacia en la clínica de Highland Park"],
    },
    who: { en: "All Arroyo Vista patients.", es: "Todos los pacientes de Arroyo Vista." },
  },
];

// ---------------------------------------------------------------- Events
export const events = [
  {
    img: "diabetes-class-en", es: "diabetes-class-es", mon: { en: "NOV", es: "NOV" }, day: "21", chip: { en: "Free class", es: "Clase" }, color: "clay",
    title: { en: "Basics of Diabetes Class", es: "Clase de Conceptos Básicos de la Diabetes" },
    cap: {
      en: "Diabetes can be prevented and kept under control. Join us to learn what diabetes is, the different types, your blood sugar goals, and four areas of self-care: emotional well-being, physical activity, medication, and healthy eating.",
      es: "La diabetes se puede prevenir y mantener bajo control. Acompáñenos para aprender qué es la diabetes, sus tipos, sus metas de glucosa en la sangre y cuatro áreas del autocuidado: bienestar emocional, actividad física, medicamentos y alimentación saludable.",
    },
    meta: {
      en: [["calendar", "Saturday, November 21, 2026"], ["clock", "9–11am in English · 2–4pm in Spanish"], ["map-pin", "Highland Park · 6000 N. Figueroa St."], ["phone", "Irma or Cristina: (323) 225-0024 ext. 4066"]],
      es: [["calendar", "Sábado, 21 de noviembre de 2026"], ["clock", "9–11am en inglés · 2–4pm en español"], ["map-pin", "Highland Park · 6000 N. Figueroa St."], ["phone", "Irma o Cristina: (323) 225-0024 ext. 4066"]],
    },
    alt: { en: "Flyer: Basics of Diabetes Class, Saturday, November 21, 2026", es: "Volante: Clase de Conceptos Básicos de la Diabetes, sábado 21 de noviembre de 2026" },
  },
  {
    img: "flu-shots-en", es: "flu-shots-es", mon: { en: "NOV", es: "NOV" }, day: "5", chip: { en: "Free · Walk-in", es: "Gratis · Sin cita" }, color: "green",
    title: { en: "Free Flu Shots", es: "Vacunas Gratuitas Contra la Gripe" },
    cap: {
      en: "Protect yourself and your family this flu season. Insurance is not required, and flu shots are available for everyone 6 months and older. No appointment needed, while supplies last.",
      es: "Protéjase y proteja a su familia esta temporada de gripe. No se requiere seguro médico, y la vacuna está disponible para todas las personas de 6 meses de edad y mayores. No se necesita cita, hasta agotar existencias.",
    },
    meta: {
      en: [["calendar", "Thursday, November 5, 2026"], ["clock", "10am–1pm"], ["map-pin", "Highland Park · 2nd floor conference room"], ["hand-heart", "With LA County Public Health"]],
      es: [["calendar", "Jueves, 5 de noviembre de 2026"], ["clock", "10am–1pm"], ["map-pin", "Highland Park · Sala de conferencias, 2do piso"], ["hand-heart", "Con Salud Pública del Condado de LA"]],
    },
    alt: { en: "Flyer: Free flu shots, Thursday, November 5, 2026, 10am to 1pm", es: "Volante: Vacunas gratuitas contra la gripe, jueves 5 de noviembre de 2026, 10am a 1pm" },
  },
  {
    img: "diabetes-month-en", es: "diabetes-month-es", chip: { en: "All November", es: "Todo noviembre" }, color: "blue",
    title: { en: "National Diabetes Awareness Month", es: "Mes Nacional de Concientización sobre la Diabetes" },
    cap: {
      en: "Take control of your health with Arroyo Vista. Our care teams offer adult and pediatric diabetes care, a registered dietitian, and free monthly nutrition and diabetes classes in English and Spanish.",
      es: "Tome el control de su salud con Arroyo Vista. Nuestros equipos ofrecen atención de diabetes para adultos y niños, una dietista registrada y clases mensuales gratuitas de nutrición y diabetes en inglés y español.",
    },
    meta: { en: [["map-pin", "All four Arroyo Vista clinics"], ["phone", "(323) 254-5221"]], es: [["map-pin", "Las cuatro clínicas de Arroyo Vista"], ["phone", "(323) 254-5221"]] },
    alt: { en: "Flyer: November is National Diabetes Awareness Month", es: "Volante: Noviembre es el Mes Nacional de Concientización sobre la Diabetes" },
  },
  {
    img: "portal-en", es: "portal-es", chip: { en: "Announcement", es: "Aviso" }, color: "blue",
    title: { en: "Your health, 24/7: the Patient Portal", es: "Su salud, 24/7: el Portal del Paciente" },
    cap: {
      en: "Message your care team, request appointments, see lab results and immunizations, and manage billing from your phone. Ready to sign up? Ask our front desk to add your email address to your file.",
      es: "Envíe mensajes a su equipo de atención, solicite citas, vea resultados de laboratorio y vacunas, y maneje sus pagos desde su teléfono. ¿Listo para inscribirse? Pida en la recepción que agreguen su correo electrónico a su expediente.",
    },
    meta: { en: [["monitor-smartphone", "Secure online access, any time"]], es: [["monitor-smartphone", "Acceso seguro en línea, a cualquier hora"]] },
    alt: { en: "Flyer: Arroyo Vista Patient Portal", es: "Volante: Portal del Paciente de Arroyo Vista" },
  },
  {
    img: "telehealth", es: "telehealth-es", land: true, chip: { en: "Announcement", es: "Aviso" }, color: "blue",
    title: { en: "In-Person & Telehealth Care", es: "Atención en Persona y por Telesalud" },
    cap: {
      en: "See your provider in person, by phone, or by video from the comfort of home. All you need is a smartphone, tablet, or computer.",
      es: "Vea a su proveedor en persona, por teléfono o por video desde la comodidad de su hogar. Solo necesita un teléfono inteligente, tableta o computadora.",
    },
    meta: { en: [["phone", "Call to schedule: (323) 254-5221"]], es: [["phone", "Llame para hacer una cita: (323) 254-5221"]] },
    alt: { en: "Flyer: In-person and telehealth care", es: "Volante: Atención en persona y por telesalud" },
  },
  {
    img: "covid-testing", es: "covid-testing-es", land: true, chip: { en: "Free", es: "Gratis" }, color: "green",
    title: { en: "Free COVID-19 Testing", es: "Pruebas Gratuitas de COVID-19" },
    cap: { en: "Reliable, confidential, safe, and easy testing, with results available within 24–72 hours.", es: "Pruebas confiables, confidenciales, seguras y fáciles, con resultados en 24 a 72 horas." },
    meta: { en: [["phone", "Call for an appointment: (323) 254-5221"]], es: [["phone", "Llame para hacer una cita: (323) 254-5221"]] },
    alt: { en: "Flyer: Free COVID-19 testing", es: "Volante: Pruebas gratuitas de COVID-19" },
  },
];

// ---------------------------------------------------------------- Forms (PDFs on current site)
export const formGroups = [
  { title: { en: "New patients", es: "Pacientes nuevos" }, items: [
    { en: "New Patient Packet", es: "Paquete para pacientes nuevos", pdf: "New-Patient-Packet-English.pdf", pdfEs: "New-Patient-Packet-Spanish.pdf" },
  ]},
  { title: { en: "Existing patients", es: "Pacientes actuales" }, items: [
    { en: "Registration form (annual update)", es: "Formulario de registro (actualización anual)", pdf: "AVFHC-Registration-form-English-Spanish-Updated.pdf", pdfEs: "AVFHC-Registration-form-Spanish.pdf" },
    { en: "Privacy consent (update every 3 years)", es: "Consentimiento de privacidad (cada 3 años)", pdf: "AVFHC-Privacy-Notice.pdf" },
    { en: "Adult health history (for complete physical exams)", es: "Historial de salud para adultos (para exámenes físicos completos)", pdf: "Revised-Adult-Health-Assesment-Form-ENG_SPA-2024.pdf" },
    { en: "Depression screening (for complete physical exams)", es: "Evaluación de depresión (para exámenes físicos completos)", pdf: "PHQ9-Form-July-2017-Final-Approval.pdf", pdfEs: "Depression-screening-Spanish.pdf" },
    { en: "TB screening questionnaire (annual)", es: "Cuestionario de tuberculosis (anual)", pdf: "Peds-TB-form-V3.pdf", pdfEs: "Adult-TB-HEP-Risk-Assesment-form-spanish.pdf", todo: true },
    { en: "Adult vaccine screening (annual)", es: "Evaluación de vacunas para adultos (anual)", pdf: "VACCINE-SCREENING-QUESTIONS-ADULTS-DRAFT.pdf", pdfEs: "VACCINE-SCREENING-QUESTIONS-ADULTS-Spanish.pdf" },
    { en: "Health literacy assessment (annual)", es: "Evaluación de conocimientos de salud (anual)", pdf: "BRIEF-tool_Finalized.pdf", pdfEs: "Health-Literacy-Spanish.pdf" },
    { en: "Self-management goals (diabetes)", es: "Metas de autocontrol (diabetes)", pdf: "Self-Management-Goals-Adult-v1.pdf", pdfEs: "Self-Management-Goals-Adult-spanish.pdf" },
    { en: "Blood glucose log", es: "Registro de glucosa en la sangre", pdf: "AVFHC-BLOOD-GLUCOSE-LOG-SHEET.pdf", pdfEs: "AVFHC-BLOOD-GLUCOSE-LOG-SHEET-Spanish.pdf" },
    { en: "Blood pressure log", es: "Registro de presión arterial", pdf: "AVFHC-BLOOD-PRESSURE-LOG.pdf", pdfEs: "AVFHC-BLOOD-PRESSURE-LOG-Spanish.pdf" },
    { en: "Community resource sheet", es: "Hoja de recursos comunitarios", pdf: "AVFHC-Community-Resource-Sheet_10222024doc.pdf", pdfEs: "Social-Determinant-of-Health-Resource-sheet-Spanish.pdf" },
  ]},
  { title: { en: "Pediatric patients", es: "Pacientes pediátricos" }, items: [
    { en: "Pediatric vaccine screening", es: "Evaluación de vacunas pediátricas", pdf: "SCREENING-QUESTIONS-FOR-IMMUNIZATIONS.pdf", pdfEs: "Pediatric-vaccine-screening-Spanish.pdf" },
    { en: "Autism screening (M-CHAT, at 18 and 24 months)", es: "Evaluación de autismo (M-CHAT, a los 18 y 24 meses)", pdf: "MCHAT.pdf", pdfEs: "MCHAT-Spanish.pdf" },
    { en: "Lead screening form", es: "Formulario de evaluación de plomo", pdf: "Lead-screening-form-9g2p.pdf", pdfEs: "Lead-screening-form-Spanish.pdf" },
    { en: "Sudden cardiac arrest screening (ages 11–17)", es: "Evaluación de paro cardíaco repentino (11 a 17 años)", pdf: "SuddenCardiacDeath-Screening_English-11-17-Years-w8xh.pdf", pdfEs: "SuddenCardiacDeath-Screening-11-17-Years-Spanish.pdf" },
    { en: "Pediatric TB and hepatitis risk assessment", es: "Evaluación pediátrica de riesgo de tuberculosis y hepatitis", pdf: "Peds-TB-form-V3-z7tp.pdf", pdfEs: "Peds-TB-HEP-Risk-Assesment-form-Spanish.pdf" },
  ]},
  { title: { en: "Complete physical packets", es: "Paquetes para examen físico completo" }, items: [
    { en: "Adults 18–64", es: "Adultos de 18 a 64 años", pdf: "Adult-CPE-packet.pdf", pdfEs: "Adult-CPE-packet-spanish.pdf" },
    { en: "Adults 65+", es: "Adultos de 65 años o más", pdf: "Adult-CPE-packet-w2zc.pdf" },
    { en: "Children 0–6 months", es: "Niños de 0 a 6 meses", pdf: "Patient-Packets-0-6months.pdf" },
    { en: "Children 7–12 months", es: "Niños de 7 a 12 meses", pdf: "Patient-Packets-7-12-months.pdf", pdfEs: "Patient-Packets-7-12-months-Spanish.pdf" },
    { en: "Children 1–2 years", es: "Niños de 1 a 2 años", pdf: "Patient-Packets-1-2yrs.pdf", pdfEs: "Patient-Packets-1-2yrs-Spanish.pdf" },
    { en: "Children 3–4 years", es: "Niños de 3 a 4 años", pdf: "Patient-Packets-3-4-yrs.pdf", pdfEs: "Patient-Packets-3-4-yrs-Spanish.pdf" },
    { en: "Children 5–8 years", es: "Niños de 5 a 8 años", pdf: "Patient-Packets-5-8years.pdf", pdfEs: "Patient-Packets-5-8years-Spanish.pdf" },
    { en: "Children 9–11 years", es: "Niños de 9 a 11 años", pdf: "Patient-Packets-9-11-yrs.pdf", pdfEs: "Patient-Packets-9-11-yrs-Spanish.pdf" },
    { en: "Teens 12–17 years", es: "Adolescentes de 12 a 17 años", pdf: "Patient-Packets-12-17.pdf", pdfEs: "Patient-Packets-12-17-Spanish.pdf" },
  ]},
];

// ---------------------------------------------------------------- Health plans
export const plans = [
  { title: { en: "Medi-Cal and Managed Care (HMO) plans", es: "Medi-Cal y planes de atención administrada (HMO)" }, items: ["Anthem Blue Cross", "Blue Shield of CA Promise", "Health Net", "LA Care"] },
  { title: { en: "Medicare, Medi-Medi, and Medicare Advantage (HMO) plans", es: "Medicare, Medi-Medi y Medicare Advantage (HMO)" }, items: ["Anthem Blue Cross", "Blue Shield of CA", "Clever", "Health Net", "Humana", "LA Care", "SCAN", "United/Pacific Secure Horizons/AARP", "Wellcare"] },
  { title: { en: "Employer-based and Covered California private plans", es: "Planes del empleador y planes privados de Covered California" }, items: ["Aetna", "AHMC", "Anthem Blue Cross", "Blue Shield", "Cigna", "Health Net", "LA Care Covered", "Oscar", "United/Pacific"] },
];
