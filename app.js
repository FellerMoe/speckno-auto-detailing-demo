const STORAGE_KEY = "speckno-auto-detailing-demo-leads-v1";
const LEGACY_STORAGE_KEY = "detaildesk-ai-demo-leads-v1";

const state = {
  lang: "en",
  photos: [],
};

const t = {
  en: {
    navIntake: "Intake",
    navDashboard: "Dashboard",
    navPitch: "Pitch",
    eyebrow: "Fictional shop demo",
    heroTitle: "Speckno for Auto Detailers",
    heroLead:
      "An AI intake and owner dashboard demo for a fictional local shop, built to capture quote-ready leads before another customer slips away.",
    startQuote: "Try customer intake",
    viewOwner: "View owner dashboard",
    trustPhotos: "Photo-ready quotes",
    trustStorage: "Local demo storage only",
    trustBilingual: "English / Spanish",
    todayLeads: "New leads today",
    pipeline: "Pipeline",
    mobileJobs: "Mobile jobs",
    flowMissed: "Missed call text-back",
    flowArrow: "→",
    flowPhoto: "Photo intake",
    flowArrow2: "→",
    flowBooked: "Booked detail",
    customerFor: "For customers",
    intakeTitle: "Need a detail?",
    intakeSub:
      "Answer a few questions, add vehicle photos, and get a demo estimate range. Nothing is sent anywhere; this demo saves requests in this browser only.",
    vehicleType: "Vehicle type",
    vehicleYear: "Year",
    vehicleMake: "Make",
    vehicleModel: "Model",
    fleetCount: "Fleet vehicles",
    services: "Services",
    conditionTitle: "Condition notes",
    extraNotes: "Extra notes",
    notesPlaceholder:
      "Example: dog hair in back seat, smoke smell, coffee spill, swirl marks on hood",
    photosTitle: "Before photos",
    uploadStrong: "Upload vehicle photos",
    uploadSub: "Great for quote-ready estimates before scheduling.",
    timingTitle: "Timing and location",
    mobileAddress: "Address or neighborhood",
    addressPlaceholder: "Example: Wyomissing, PA",
    zip: "ZIP",
    demoNote: "Demo only: address details stay in this browser and are not sent to a server.",
    contactTitle: "Contact",
    name: "Name",
    phone: "Phone",
    leadSource: "How did you find us?",
    estimateLabel: "Live estimate",
    estimateCopy:
      "Estimated range only. Final pricing depends on inspection, photo review, and shop availability.",
    submitLead: "Save demo request",
    loadScenario: "Load high-value scenario",
    privacyNote:
      "This is a static demo. Requests and uploaded photo previews are stored only in localStorage on this device.",
    ownerFor: "For business owners",
    dashboardTitle: "Owner dashboard",
    dashboardSub:
      "A practical command center for new leads, photo-ready quotes, booked work, mobile jobs, and revenue pipeline.",
    tabOverview: "Overview",
    tabLeads: "Leads",
    tabOperations: "Operations",
    tabGrowth: "Growth",
    ownerChecklist: "Today's owner checklist",
    dailyOps: "Daily ops",
    replyAssistant: "Quote follow-up assistant",
    readyToSend: "Ready to send",
    chooseLead: "Choose lead",
    upsellRadar: "Add-on opportunity radar",
    smartFlags: "Smart flags",
    monthlySnapshot: "Monthly snapshot",
    reporting: "Reporting",
    capacityView: "Calendar capacity view",
    sourceRoi: "Lead source ROI",
    maintenanceReminders: "Recurring maintenance reminders",
    damageChecklist: "Damage / condition checklist",
    crewChecklist: "Crew task checklist",
    weatherReschedule: "Weather-aware mobile rescheduling",
    reviewTracker: "Review request tracker",
    profitHelper: "Simple profit helper",
    fleetMode: "Fleet account mode",
    leadQueue: "Lead queue",
    photoInbox: "Before/after photo inbox",
    photoInboxCopy:
      "Customers attach before photos during intake. Later, the same job record can collect after photos for review requests and portfolio posts.",
    routePlanner: "Mobile route day planner",
    routePlannerCopy:
      "Future upgrade: group mobile jobs by ZIP, service duration, and weather conditions so a crew can plan smarter days around Reading, Wyomissing, Exeter, and Fleetwood.",
    automationIdeas: "Automation ideas",
    ideaTextback: "Missed-call text-back with intake link",
    ideaReviews: "Google Business review request after completed jobs",
    ideaReports: "Monthly lead, booking, and estimated revenue report",
    ideaPayments: "Deposit or payment link later, after the first pilot",
    sellableSystem: "Sellable local system",
    pitchTitle: "Built for small detailing shops, not a giant SaaS rollout",
    pitchSub:
      "The pilot can start with the intake assistant and owner dashboard, then expand into SMS, reporting, Google reviews, route planning, and CRM integrations.",
    setupCopy: "Brand the intake, add services, seed quote logic, and publish the demo site.",
    maintenanceCopy: "Keep services, copy, and dashboard data flows tuned for the shop.",
    smsCopy: "Add missed-call follow-up, monthly reporting, and review request automation.",
    growthCopy: "Route optimization, CRM integrations, fleet intake, and paid booking links.",
    footerDemo: "Demo concept for local automotive detailing businesses in the Reading, PA area.",
    footerStorage: "No backend. No real customer data transmission. localStorage only.",
    saved: "Demo request saved. The dashboard has been updated.",
    noLeads: "No demo leads yet. Submit the intake form or restore sample leads.",
    noPhotos: "Uploaded before photos will appear here.",
    recommended: "Recommended add-on",
  },
  es: {
    navIntake: "Solicitud",
    navDashboard: "Panel",
    navPitch: "Venta",
    eyebrow: "Demo de taller ficticio",
    heroTitle: "Speckno para detalladores",
    heroLead:
      "Demo de solicitud con IA y panel de dueño para un taller local ficticio, creado para capturar prospectos listos para cotizar.",
    startQuote: "Probar solicitud",
    viewOwner: "Ver panel del dueño",
    trustPhotos: "Cotizaciones con fotos",
    trustStorage: "Datos locales de demo",
    trustBilingual: "Inglés / Español",
    todayLeads: "Nuevos prospectos",
    pipeline: "Ingresos estimados",
    mobileJobs: "Trabajos móviles",
    flowMissed: "Texto por llamada perdida",
    flowArrow: "→",
    flowPhoto: "Fotos del vehículo",
    flowArrow2: "→",
    flowBooked: "Cita reservada",
    customerFor: "Para clientes",
    intakeTitle: "¿Necesita un detalle?",
    intakeSub:
      "Responda unas preguntas, agregue fotos del vehículo y vea un rango estimado. No se envía nada; esta demo guarda solicitudes solo en este navegador.",
    vehicleType: "Tipo de vehículo",
    vehicleYear: "Año",
    vehicleMake: "Marca",
    vehicleModel: "Modelo",
    fleetCount: "Vehículos de flota",
    services: "Servicios",
    conditionTitle: "Condición",
    extraNotes: "Notas adicionales",
    notesPlaceholder:
      "Ejemplo: pelo de perro, olor a humo, café derramado, marcas circulares en el cofre",
    photosTitle: "Fotos antes",
    uploadStrong: "Subir fotos del vehículo",
    uploadSub: "Ayudan a preparar estimados antes de agendar.",
    timingTitle: "Horario y ubicación",
    mobileAddress: "Dirección o zona",
    addressPlaceholder: "Ejemplo: Wyomissing, PA",
    zip: "Código postal",
    demoNote:
      "Solo demo: la dirección queda en este navegador y no se envía a ningún servidor.",
    contactTitle: "Contacto",
    name: "Nombre",
    phone: "Teléfono",
    leadSource: "¿Cómo nos encontró?",
    estimateLabel: "Estimado en vivo",
    estimateCopy:
      "Rango estimado solamente. El precio final depende de inspección, fotos y disponibilidad.",
    submitLead: "Guardar solicitud demo",
    loadScenario: "Cargar caso alto valor",
    privacyNote:
      "Esta es una demo estática. Solicitudes y vistas previas de fotos se guardan solo en localStorage.",
    ownerFor: "Para dueños",
    dashboardTitle: "Panel del dueño",
    dashboardSub:
      "Centro práctico para solicitudes nuevas, cotizaciones con fotos, trabajos reservados, servicios móviles e ingresos estimados.",
    tabOverview: "Resumen",
    tabLeads: "Prospectos",
    tabOperations: "Operaciones",
    tabGrowth: "Crecimiento",
    ownerChecklist: "Lista del día",
    dailyOps: "Operación diaria",
    replyAssistant: "Asistente de seguimiento",
    readyToSend: "Listo para enviar",
    chooseLead: "Elegir prospecto",
    upsellRadar: "Oportunidades de extras",
    smartFlags: "Alertas inteligentes",
    monthlySnapshot: "Resumen mensual",
    reporting: "Reporte",
    capacityView: "Capacidad del calendario",
    sourceRoi: "ROI por fuente",
    maintenanceReminders: "Recordatorios recurrentes",
    damageChecklist: "Lista de condición",
    crewChecklist: "Tareas del equipo",
    weatherReschedule: "Reagenda móvil por clima",
    reviewTracker: "Seguimiento de reseñas",
    profitHelper: "Ayuda de ganancia",
    fleetMode: "Modo flota",
    leadQueue: "Lista de prospectos",
    photoInbox: "Bandeja de fotos antes/después",
    photoInboxCopy:
      "Los clientes adjuntan fotos antes en la solicitud. Después se pueden agregar fotos finales para reseñas y publicaciones.",
    routePlanner: "Plan de rutas móviles",
    routePlannerCopy:
      "Mejora futura: agrupar trabajos móviles por código postal, duración y clima para planear mejor días en Reading, Wyomissing, Exeter y Fleetwood.",
    automationIdeas: "Ideas de automatización",
    ideaTextback: "Texto automático con enlace por llamada perdida",
    ideaReviews: "Solicitud de reseña de Google después del trabajo",
    ideaReports: "Reporte mensual de prospectos, citas e ingresos estimados",
    ideaPayments: "Enlace de depósito o pago más adelante",
    sellableSystem: "Sistema vendible local",
    pitchTitle: "Hecho para talleres pequeños, no para una SaaS gigante",
    pitchSub:
      "El piloto puede empezar con solicitud y panel, luego crecer a SMS, reportes, reseñas, rutas e integraciones CRM.",
    setupCopy: "Personalizar la solicitud, servicios, lógica de cotización y publicar el sitio.",
    maintenanceCopy: "Mantener servicios, textos y flujos del panel ajustados al negocio.",
    smsCopy: "Agregar seguimiento SMS, reportes mensuales y automatización de reseñas.",
    growthCopy: "Rutas, integraciones CRM, flotillas y enlaces de pago.",
    footerDemo: "Concepto demo para detalladores automotrices del área de Reading, PA.",
    footerStorage: "Sin backend. Sin transmisión de datos reales. Solo localStorage.",
    saved: "Solicitud demo guardada. El panel se actualizó.",
    noLeads: "Aún no hay prospectos demo. Envíe el formulario o restaure datos de muestra.",
    noPhotos: "Las fotos antes aparecerán aquí.",
    recommended: "Servicio recomendado",
  },
};

const vehicleTypes = [
  { id: "sedan", label: "Sedan", base: 110 },
  { id: "suv", label: "SUV", base: 145 },
  { id: "truck", label: "Truck", base: 155 },
  { id: "motorcycle", label: "Motorcycle", base: 85 },
  { id: "fleet", label: "Fleet / Commercial", base: 240, highValue: true },
];

const services = [
  { id: "exterior", label: "Exterior wash", price: 55 },
  { id: "interior", label: "Full interior detail", price: 135, highValue: true },
  { id: "stain", label: "Stain removal", price: 45 },
  { id: "pet", label: "Pet hair removal", price: 55 },
  { id: "ceramic", label: "Ceramic coating", price: 520, highValue: true },
  { id: "paint", label: "Paint correction", price: 360, highValue: true },
  { id: "odor", label: "Odor removal", price: 75 },
  { id: "headlight", label: "Headlight restoration", price: 70 },
  { id: "mobile", label: "Mobile detailing", price: 35 },
];

const conditions = [
  { id: "heavy-dirt", label: "Heavy dirt", price: 35 },
  { id: "salt", label: "Road salt", price: 28 },
  { id: "smoke", label: "Smoke smell", price: 45, recommends: "odor" },
  { id: "pet-hair", label: "Pet hair", price: 45, recommends: "pet" },
  { id: "spilled-drink", label: "Spilled drink", price: 32, recommends: "stain" },
  { id: "scratches", label: "Scratches", price: 55, recommends: "paint" },
  { id: "swirl-marks", label: "Swirl marks", price: 65, recommends: "paint" },
  { id: "odor", label: "Strong odor", price: 38, recommends: "odor" },
];

const urgency = [
  { id: "standard", label: "Standard", multiplier: 1 },
  { id: "same-week", label: "Same-week", multiplier: 1.12 },
  { id: "emergency", label: "Emergency / event prep", multiplier: 1.25 },
];

const modes = [
  { id: "dropoff", label: "Shop drop-off", fee: 0 },
  { id: "mobile", label: "Mobile service", fee: 45 },
];

const serviceHours = {
  exterior: 1,
  interior: 3,
  stain: 0.75,
  pet: 1.1,
  ceramic: 6,
  paint: 5,
  odor: 1.25,
  headlight: 1,
  mobile: 0.3,
};

const vehicleHourFactor = {
  sedan: 1,
  suv: 1.18,
  truck: 1.25,
  motorcycle: 0.65,
  fleet: 1.1,
};

const demoPhotos = [
  "https://images.pexels.com/photos/6873177/pexels-photo-6873177.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/33011544/pexels-photo-33011544.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/4870740/pexels-photo-4870740.jpeg?auto=compress&cs=tinysrgb&w=600",
];

const sampleLeads = [
  {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: "Maya K.",
    phone: "610-555-0138",
    vehicle: "suv",
    vehicleYear: "2020",
    vehicleMake: "Subaru",
    vehicleModel: "Outback",
    fleetCount: 1,
    services: ["interior", "pet", "odor"],
    conditions: ["pet-hair", "smoke"],
    urgency: "same-week",
    mode: "mobile",
    address: "Wyomissing",
    zip: "19610",
    source: "Missed call text-back",
    notes: "Dog hair in cargo area and smoke smell from previous owner.",
    estimate: { low: 360, high: 475 },
    status: "new",
    photos: [demoPhotos[1]],
    highValue: true,
  },
  {
    id: crypto.randomUUID(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    name: "Reading Realty Fleet",
    phone: "610-555-0199",
    vehicle: "fleet",
    vehicleYear: "2022",
    vehicleMake: "Ford",
    vehicleModel: "Transit Connect",
    fleetCount: 3,
    services: ["exterior", "interior", "mobile"],
    conditions: ["heavy-dirt", "salt"],
    urgency: "standard",
    mode: "mobile",
    address: "Reading",
    zip: "19601",
    source: "Website",
    notes: "Three company cars. Interested in monthly maintenance.",
    estimate: { low: 480, high: 650 },
    status: "pending",
    photos: [demoPhotos[0]],
    highValue: true,
  },
  {
    id: crypto.randomUUID(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    name: "Luis R.",
    phone: "610-555-0116",
    vehicle: "truck",
    vehicleYear: "2019",
    vehicleMake: "Chevrolet",
    vehicleModel: "Silverado",
    fleetCount: 1,
    services: ["paint", "headlight"],
    conditions: ["scratches", "swirl-marks"],
    urgency: "standard",
    mode: "dropoff",
    address: "",
    zip: "",
    source: "Google Business Profile",
    notes: "Swirl marks from automatic washes.",
    estimate: { low: 520, high: 690 },
    status: "booked",
    photos: [demoPhotos[2]],
    highValue: true,
  },
  {
    id: crypto.randomUUID(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    name: "Tasha M.",
    phone: "610-555-0162",
    vehicle: "sedan",
    vehicleYear: "2018",
    vehicleMake: "Honda",
    vehicleModel: "Accord",
    fleetCount: 1,
    services: ["exterior", "interior"],
    conditions: ["salt"],
    urgency: "standard",
    mode: "dropoff",
    address: "",
    zip: "",
    source: "Instagram / Facebook",
    notes: "Spring cleanup after winter.",
    estimate: { low: 235, high: 310 },
    status: "completed",
    photos: [],
    highValue: false,
  },
];

function labelFor(items, id) {
  return items.find((item) => item.id === id)?.label || id;
}

function vehicleDisplay(lead) {
  const detail = [lead.vehicleYear, lead.vehicleMake, lead.vehicleModel].filter(Boolean).join(" ");
  return detail || labelFor(vehicleTypes, lead.vehicle);
}

function leadMidpoint(lead) {
  return Math.round((lead.estimate.low + lead.estimate.high) / 2);
}

function estimateHoursForLead(lead) {
  const serviceTotal = (lead.services || []).reduce((sum, id) => sum + (serviceHours[id] || 0.8), 0);
  const conditionTotal = (lead.conditions || []).length * 0.35;
  const fleetMultiplier = lead.vehicle === "fleet" ? Math.max(1, Number(lead.fleetCount || 1)) : 1;
  const vehicleFactor = vehicleHourFactor[lead.vehicle] || 1;
  return Math.max(1, (serviceTotal + conditionTotal) * vehicleFactor * fleetMultiplier);
}

function supplyCostForLead(lead) {
  const leadServices = lead.services || [];
  const leadConditions = lead.conditions || [];
  const ceramicCost = leadServices.includes("ceramic") ? 95 : 0;
  const paintCost = leadServices.includes("paint") ? 55 : 0;
  const base = lead.vehicle === "fleet" ? 34 * Math.max(1, Number(lead.fleetCount || 1)) : 28;
  return Math.round(base + ceramicCost + paintCost + leadServices.length * 9 + leadConditions.length * 6);
}

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function getLeads() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const legacyStored = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyStored) {
      localStorage.setItem(STORAGE_KEY, legacyStored);
      return JSON.parse(legacyStored);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleLeads));
    return [...sampleLeads];
  }
  try {
    return JSON.parse(stored);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleLeads));
    return [...sampleLeads];
  }
}

function setLeads(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

function getChecked(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function getSelectedRadio(name) {
  return document.querySelector(`input[name="${name}"]:checked`)?.value;
}

function renderOptions() {
  document.querySelector("#vehicleChoices").innerHTML = vehicleTypes
    .map(
      (vehicle, index) => `
      <label class="choice-card">
        <input type="radio" name="vehicle" value="${vehicle.id}" ${index === 0 ? "checked" : ""}>
        <span>${vehicle.label}</span>
      </label>
    `,
    )
    .join("");

  document.querySelector("#serviceChoices").innerHTML = services
    .map(
      (service) => `
      <label class="check-card">
        <input type="checkbox" name="services" value="${service.id}">
        <span>${service.label}</span>
      </label>
    `,
    )
    .join("");

  document.querySelector("#conditionChoices").innerHTML = conditions
    .map(
      (condition) => `
      <label class="chip-card">
        <input type="checkbox" name="conditions" value="${condition.id}">
        <span>${condition.label}</span>
      </label>
    `,
    )
    .join("");

  document.querySelector("#urgencyChoices").innerHTML = urgency
    .map(
      (item, index) => `
      <label class="segment-option">
        <input type="radio" name="urgency" value="${item.id}" ${index === 0 ? "checked" : ""}>
        <span>${item.label}</span>
      </label>
    `,
    )
    .join("");

  document.querySelector("#modeChoices").innerHTML = modes
    .map(
      (item, index) => `
      <label class="segment-option">
        <input type="radio" name="mode" value="${item.id}" ${index === 0 ? "checked" : ""}>
        <span>${item.label}</span>
      </label>
    `,
    )
    .join("");
}

function estimateCurrent() {
  const vehicleId = getSelectedRadio("vehicle") || "sedan";
  const selectedServices = getChecked("services");
  const selectedConditions = getChecked("conditions");
  const urgencyId = getSelectedRadio("urgency") || "standard";
  const modeId = getSelectedRadio("mode") || "dropoff";

  const vehicle = vehicleTypes.find((item) => item.id === vehicleId);
  const timing = urgency.find((item) => item.id === urgencyId);
  const selectedMode = modes.find((item) => item.id === modeId);

  const serviceSubtotal = selectedServices.reduce(
    (sum, id) => sum + (services.find((item) => item.id === id)?.price || 0),
    0,
  );
  const conditionSubtotal = selectedConditions.reduce(
    (sum, id) => sum + (conditions.find((item) => item.id === id)?.price || 0),
    0,
  );
  const mobileServiceFee = selectedServices.includes("mobile") && modeId !== "mobile" ? 25 : 0;
  const subtotal = vehicle.base + serviceSubtotal + conditionSubtotal + selectedMode.fee + mobileServiceFee;
  const adjusted = subtotal * timing.multiplier;
  const low = Math.round(adjusted * 0.88 / 5) * 5;
  const high = Math.round(adjusted * 1.18 / 5) * 5;
  const highValue =
    vehicle.highValue || selectedServices.some((id) => services.find((item) => item.id === id)?.highValue);

  return {
    vehicleId,
    selectedServices,
    selectedConditions,
    urgencyId,
    modeId,
    low,
    high,
    highValue,
    lines: [
      ["Vehicle starting point", currency(vehicle.base)],
      ["Selected services", currency(serviceSubtotal)],
      ["Condition adjustments", currency(conditionSubtotal)],
      ["Mobile / travel fee", currency(selectedMode.fee + mobileServiceFee)],
      ["Timing factor", timing.label],
    ],
  };
}

function renderEstimate() {
  const estimate = estimateCurrent();
  document.querySelector("#estimateRange").textContent = `${currency(estimate.low)} - ${currency(estimate.high)}`;
  document.querySelector("#estimateLines").innerHTML = estimate.lines
    .map(([label, value]) => `<div class="estimate-line"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");

  const flags = [];
  if (estimate.highValue) flags.push(`<span class="flag hot">High-value lead</span>`);
  if (estimate.modeId === "mobile") flags.push(`<span class="flag">Mobile job</span>`);
  if (estimate.selectedServices.includes("ceramic")) flags.push(`<span class="flag">Ceramic upsell</span>`);
  if (estimate.selectedServices.includes("paint")) flags.push(`<span class="flag">Paint correction</span>`);
  document.querySelector("#leadFlags").innerHTML = flags.join("");

  renderRecommendations();
}

function renderRecommendations() {
  const selectedServices = new Set(getChecked("services"));
  const selectedConditions = getChecked("conditions");
  const notes = document.querySelector("#notes").value.toLowerCase();
  const recommendations = new Map();

  selectedConditions.forEach((id) => {
    const condition = conditions.find((item) => item.id === id);
    if (condition?.recommends && !selectedServices.has(condition.recommends)) {
      recommendations.set(condition.recommends, labelFor(services, condition.recommends));
    }
  });

  [
    ["dog", "pet"],
    ["pet hair", "pet"],
    ["smoke", "odor"],
    ["odor", "odor"],
    ["coffee", "stain"],
    ["spill", "stain"],
    ["scratch", "paint"],
    ["swirl", "paint"],
    ["fleet", "mobile"],
  ].forEach(([keyword, serviceId]) => {
    if (notes.includes(keyword) && !selectedServices.has(serviceId)) {
      recommendations.set(serviceId, labelFor(services, serviceId));
    }
  });

  document.querySelector("#recommendations").innerHTML = [...recommendations.values()]
    .map((label) => `<div class="recommendation">${t[state.lang].recommended}: ${label}</div>`)
    .join("");
}

function renderMobileFields() {
  document.querySelector("#mobileFields").classList.toggle("hidden", getSelectedRadio("mode") !== "mobile");
  document.querySelector("#fleetCountField").classList.toggle("hidden", getSelectedRadio("vehicle") !== "fleet");
}

function renderPhotoPreview() {
  const preview = document.querySelector("#photoPreview");
  preview.innerHTML = state.photos.map((photo) => `<img src="${photo}" alt="Uploaded vehicle preview">`).join("");
}

function renderDashboard() {
  const leads = getLeads();
  const metrics = {
    new: leads.filter((lead) => lead.status === "new").length,
    highValue: leads.filter((lead) => lead.highValue).length,
    mobile: leads.filter((lead) => lead.mode === "mobile" || (lead.services || []).includes("mobile")).length,
    pending: leads.filter((lead) => lead.status === "pending").length,
    booked: leads.filter((lead) => lead.status === "booked").length,
    completed: leads.filter((lead) => lead.status === "completed").length,
    pipeline: leads
      .filter((lead) => lead.status !== "completed")
      .reduce((sum, lead) => sum + Math.round((lead.estimate.low + lead.estimate.high) / 2), 0),
  };

  document.querySelector("#heroLeadCount").textContent = metrics.new;
  document.querySelector("#heroPipeline").textContent = currency(metrics.pipeline);
  document.querySelector("#heroMobile").textContent = metrics.mobile;

  const metricItems = [
    ["New leads", metrics.new],
    ["High-value jobs", metrics.highValue],
    ["Mobile jobs", metrics.mobile],
    ["Pending quotes", metrics.pending],
    ["Booked appointments", metrics.booked],
    ["Completed jobs", metrics.completed],
    ["Est. revenue pipeline", currency(metrics.pipeline)],
  ];

  document.querySelector("#dashboardMetrics").innerHTML = metricItems
    .map(
      ([label, value]) => `
      <div class="metric-card">
        <span class="metric-label">${label}</span>
        <strong>${value}</strong>
      </div>
    `,
    )
    .join("");

  document.querySelector("#leadList").innerHTML = leads.length
    ? leads
        .map(
          (lead) => `
        <article class="lead-card">
          <div class="lead-top">
            <div class="lead-title">
              <strong>${lead.name}</strong>
              <span>${vehicleDisplay(lead)} · ${labelFor(vehicleTypes, lead.vehicle)} · ${lead.phone}</span>
            </div>
            <div class="lead-estimate">${currency(lead.estimate.low)}-${currency(lead.estimate.high)}</div>
          </div>
          <div class="lead-meta">
            <span class="status-pill ${lead.status}">${lead.status}</span>
            ${lead.highValue ? `<span class="status-pill pending">High value</span>` : ""}
            ${lead.mode === "mobile" ? `<span class="status-pill new">Mobile ${lead.zip || ""}</span>` : ""}
            <span class="status-pill">${lead.source}</span>
          </div>
          <div class="lead-services">${(lead.services || []).map((id) => labelFor(services, id)).join(", ")}</div>
          <p class="lead-services">${lead.notes || "No extra notes yet."}</p>
          <div class="lead-actions">
            <button type="button" data-action="pending" data-id="${lead.id}">Mark pending</button>
            <button type="button" data-action="booked" data-id="${lead.id}">Book</button>
            <button type="button" data-action="completed" data-id="${lead.id}">Complete</button>
          </div>
        </article>
      `,
        )
        .join("")
    : `<div class="placeholder-photo">${t[state.lang].noLeads}</div>`;

  const photos = leads.flatMap((lead) => lead.photos || []).slice(0, 8);
  document.querySelector("#galleryStrip").innerHTML = photos.length
    ? photos.map((photo) => `<img src="${photo}" alt="Customer uploaded vehicle">`).join("")
    : `<div class="placeholder-photo">${t[state.lang].noPhotos}</div>`;

  const routeGroups = leads
    .filter((lead) => lead.mode === "mobile")
    .reduce((groups, lead) => {
      const zip = lead.zip || "No ZIP";
      groups[zip] = (groups[zip] || 0) + 1;
      return groups;
    }, {});

  document.querySelector("#routeList").innerHTML = Object.entries(routeGroups).length
    ? Object.entries(routeGroups)
        .map(([zip, count]) => `<div class="route-item"><span>${zip}</span><strong>${count} job${count > 1 ? "s" : ""}</strong></div>`)
        .join("")
    : `<div class="placeholder-photo">Mobile jobs will group by ZIP.</div>`;

  renderOwnerOps(leads, metrics);
}

function renderOwnerOps(leads, metrics) {
  const pending = leads.filter((lead) => lead.status === "pending");
  const newLeads = leads.filter((lead) => lead.status === "new");
  const mobile = leads.filter((lead) => lead.mode === "mobile");
  const completed = leads.filter((lead) => lead.status === "completed");
  const highValue = leads.filter((lead) => lead.highValue && lead.status !== "completed");

  const checklist = [
    {
      label: `Call or text ${newLeads.length} new lead${newLeads.length === 1 ? "" : "s"}`,
      note: "Fast replies protect missed-call and social leads.",
      active: newLeads.length > 0,
    },
    {
      label: `Review ${pending.length} pending quote${pending.length === 1 ? "" : "s"}`,
      note: "Photo-ready estimates should not sit overnight.",
      active: pending.length > 0,
    },
    {
      label: `Plan ${mobile.length} mobile stop${mobile.length === 1 ? "" : "s"} by ZIP`,
      note: "Group nearby jobs before confirming arrival windows.",
      active: mobile.length > 0,
    },
    {
      label: `Request reviews for ${completed.length} completed job${completed.length === 1 ? "" : "s"}`,
      note: "Google Business reviews compound local trust.",
      active: completed.length > 0,
    },
  ];

  document.querySelector("#ownerChecklistList").innerHTML = checklist
    .map(
      (item) => `
      <div class="task-item ${item.active ? "active" : ""}">
        <strong>${item.label}</strong>
        <span>${item.note}</span>
      </div>
    `,
    )
    .join("");

  const activeLeads = leads.filter((lead) => lead.status !== "completed");
  const select = document.querySelector("#replyLeadSelect");
  const previousSelection = select.value;
  select.innerHTML = activeLeads
    .map((lead) => `<option value="${lead.id}">${lead.name} - ${vehicleDisplay(lead)}</option>`)
    .join("");
  if (activeLeads.some((lead) => lead.id === previousSelection)) {
    select.value = previousSelection;
  }
  renderReplyText(activeLeads.find((lead) => lead.id === select.value) || activeLeads[0]);

  const upsells = highValue
    .flatMap((lead) => {
      const ideas = [];
      const leadServices = lead.services || [];
      const leadConditions = lead.conditions || [];
      if (leadServices.includes("interior") && !leadServices.includes("odor")) ideas.push("offer odor removal");
      if (leadConditions.includes("pet-hair") && !leadServices.includes("pet")) ideas.push("add pet hair removal");
      if (leadConditions.includes("swirl-marks") && !leadServices.includes("paint")) ideas.push("discuss paint correction");
      if (lead.vehicle === "fleet") ideas.push("pitch recurring fleet maintenance");
      if (leadServices.includes("ceramic")) ideas.push("bundle maintenance wash plan");
      return ideas.map((idea) => ({ lead, idea }));
    })
    .slice(0, 5);

  document.querySelector("#upsellList").innerHTML = upsells.length
    ? upsells
        .map(
          ({ lead, idea }) => `
          <div class="task-item active">
            <strong>${lead.name}</strong>
            <span>${idea}</span>
          </div>
        `,
        )
        .join("")
    : `<div class="placeholder-photo">Upsell suggestions appear when lead notes or services create a match.</div>`;

  const averageTicket = leads.length
    ? Math.round(leads.reduce((sum, lead) => sum + (lead.estimate.low + lead.estimate.high) / 2, 0) / leads.length)
    : 0;
  const bookingRate = leads.length ? Math.round(((metrics.booked + metrics.completed) / leads.length) * 100) : 0;

  document.querySelector("#monthlySnapshotGrid").innerHTML = [
    ["Leads captured", leads.length],
    ["Booking rate", `${bookingRate}%`],
    ["Avg. ticket", currency(averageTicket)],
    ["Pipeline", currency(metrics.pipeline)],
  ]
    .map(
      ([label, value]) => `
      <div>
        <span class="metric-label">${label}</span>
        <strong>${value}</strong>
      </div>
    `,
    )
    .join("");

  renderBusinessTools(leads, metrics);
}

function renderBusinessTools(leads, metrics) {
  const active = leads.filter((lead) => lead.status !== "completed");
  const booked = leads.filter((lead) => lead.status === "booked");
  const completed = leads.filter((lead) => lead.status === "completed");
  const mobile = leads.filter((lead) => lead.mode === "mobile");
  const activeHours = active.reduce((sum, lead) => sum + estimateHoursForLead(lead), 0);
  const weeklyCapacity = 32;
  const capacityPercent = Math.min(100, Math.round((activeHours / weeklyCapacity) * 100));

  document.querySelector("#capacityView").innerHTML = `
    <div class="tool-list">
      <div class="tool-row"><span>Pending this week</span><strong>${activeHours.toFixed(1)} hrs</strong></div>
      <div class="bar-track"><div class="bar-fill" style="width: ${capacityPercent}%"></div></div>
      <div class="tool-row"><span>Capacity used</span><strong>${capacityPercent}% of ${weeklyCapacity} hrs</strong></div>
      <div class="tool-row"><span>Next best action</span><strong>${activeHours > weeklyCapacity ? "push overflow" : "fill open slots"}</strong></div>
    </div>
  `;

  const sourceGroups = leads.reduce((groups, lead) => {
    groups[lead.source] ||= { count: 0, value: 0 };
    groups[lead.source].count += 1;
    groups[lead.source].value += lead.status === "completed" ? leadMidpoint(lead) : leadMidpoint(lead) * 0.65;
    return groups;
  }, {});
  document.querySelector("#sourceRoiView").innerHTML = `<div class="tool-list">${Object.entries(sourceGroups)
    .sort((a, b) => b[1].value - a[1].value)
    .map(([source, data]) => `<div class="tool-row"><span>${source}</span><strong>${data.count} / ${currency(data.value)}</strong></div>`)
    .join("")}</div>`;

  const reminders = completed.length
    ? completed
        .slice(0, 4)
        .map((lead) => {
          const cadence = (lead.services || []).includes("ceramic") ? "90-day coating check" : "60-day maintenance wash";
          return `<div class="tool-row"><span>${lead.name}</span><strong>${cadence}</strong></div>`;
        })
        .join("")
    : `<div class="placeholder-photo">Completed jobs will create maintenance reminders.</div>`;
  document.querySelector("#maintenanceRemindersView").innerHTML = `<div class="tool-list">${reminders}</div>`;

  const inspectionLead = active.find((lead) => lead.highValue) || active[0];
  document.querySelector("#damageChecklistView").innerHTML = inspectionLead
    ? `
    <ul class="check-mini">
      <li>Walkaround photos for ${vehicleDisplay(inspectionLead)}</li>
      <li>Confirm scratches, dents, chips, and swirl marks</li>
      <li>Record stains, pet hair, odor, and salt areas</li>
      <li>Customer approval before correction or coating work</li>
    </ul>`
    : `<div class="placeholder-photo">New leads will generate inspection checklists.</div>`;

  const crewLead = booked[0] || active[0];
  document.querySelector("#crewChecklistView").innerHTML = crewLead
    ? `
    <ul class="check-mini">
      <li>Pull job notes and uploaded photos for ${crewLead.name}</li>
      <li>Stage chemicals, towels, brushes, extractor, and lights</li>
      <li>Mark upsells: ${(crewLead.services || []).map((id) => labelFor(services, id)).slice(0, 3).join(", ")}</li>
      <li>Capture after photos before delivery</li>
    </ul>`
    : `<div class="placeholder-photo">Booked jobs will create crew tasks.</div>`;

  const weatherRisk = mobile.length;
  document.querySelector("#weatherView").innerHTML = `
    <div class="tool-list">
      <div class="tool-row"><span>Mobile stops to watch</span><strong>${weatherRisk}</strong></div>
      <div class="tool-row"><span>Trigger idea</span><strong>rain, high wind, freezing temps</strong></div>
      <div class="tool-row"><span>Suggested automation</span><strong>send reschedule text</strong></div>
    </div>
  `;

  document.querySelector("#reviewTrackerView").innerHTML = `
    <div class="tool-list">
      <div class="tool-row"><span>Completed jobs</span><strong>${completed.length}</strong></div>
      <div class="tool-row"><span>Review requests due</span><strong>${completed.length}</strong></div>
      <div class="tool-row"><span>Follow-up window</span><strong>2 hours after pickup</strong></div>
    </div>
  `;

  const revenue = active.reduce((sum, lead) => sum + leadMidpoint(lead), 0);
  const laborCost = activeHours * 32;
  const supplies = active.reduce((sum, lead) => sum + supplyCostForLead(lead), 0);
  const margin = revenue ? Math.round(((revenue - laborCost - supplies) / revenue) * 100) : 0;
  document.querySelector("#profitHelperView").innerHTML = `
    <div class="tool-list">
      <div class="tool-row"><span>Active revenue</span><strong>${currency(revenue)}</strong></div>
      <div class="tool-row"><span>Labor + supplies</span><strong>${currency(laborCost + supplies)}</strong></div>
      <div class="tool-row"><span>Estimated margin</span><strong>${margin}%</strong></div>
    </div>
  `;

  const fleetLeads = leads.filter((lead) => lead.vehicle === "fleet");
  const fleetVehicles = fleetLeads.reduce((sum, lead) => sum + Number(lead.fleetCount || 1), 0);
  document.querySelector("#fleetAccountView").innerHTML = `
    <div class="tool-list">
      <div class="tool-row"><span>Fleet accounts</span><strong>${fleetLeads.length}</strong></div>
      <div class="tool-row"><span>Vehicles tracked</span><strong>${fleetVehicles}</strong></div>
      <div class="tool-row"><span>Best pitch</span><strong>monthly route day</strong></div>
    </div>
  `;
}

function renderReplyText(lead) {
  const replyText = document.querySelector("#replyText");
  if (!lead) {
    replyText.value = "No active leads yet. New quote follow-ups will appear here.";
    return;
  }
  const firstName = lead.name.split(" ")[0];
  const serviceList = (lead.services || []).map((id) => labelFor(services, id)).join(", ") || "selected detailing services";
  replyText.value = `Hi ${firstName}, thanks for reaching out. Based on your ${vehicleDisplay(lead)} and the services selected (${serviceList}), your demo estimate range is ${currency(lead.estimate.low)}-${currency(lead.estimate.high)}. If you can confirm timing and share any extra photos, we can firm up the quote and find the next available slot.`;
}

function setDashboardTab(tabName) {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === tabName);
  });
}

function submitLead(event) {
  event.preventDefault();
  const estimate = estimateCurrent();
  const lead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: document.querySelector("#customerName").value.trim(),
    phone: document.querySelector("#phone").value.trim(),
    vehicle: estimate.vehicleId,
    vehicleYear: document.querySelector("#vehicleYear").value.trim(),
    vehicleMake: document.querySelector("#vehicleMake").value.trim(),
    vehicleModel: document.querySelector("#vehicleModel").value.trim(),
    fleetCount: Number(document.querySelector("#fleetCount").value || 1),
    services: estimate.selectedServices,
    conditions: estimate.selectedConditions,
    urgency: estimate.urgencyId,
    mode: estimate.modeId,
    address: document.querySelector("#address").value.trim(),
    zip: document.querySelector("#zip").value.trim(),
    source: document.querySelector("#leadSource").value,
    notes: document.querySelector("#notes").value.trim(),
    estimate: { low: estimate.low, high: estimate.high },
    status: "new",
    photos: state.photos,
    highValue: estimate.highValue,
  };
  const leads = [lead, ...getLeads()];
  setLeads(leads);
  document.querySelector("#successMessage").textContent = t[state.lang].saved;
  renderDashboard();
  setTimeout(() => {
    document.querySelector("#successMessage").textContent = "";
  }, 4200);
}

function updateLeadStatus(id, status) {
  const leads = getLeads().map((lead) => (lead.id === id ? { ...lead, status } : lead));
  setLeads(leads);
  renderDashboard();
}

function loadScenario() {
  document.querySelector('input[name="vehicle"][value="fleet"]').checked = true;
  ["interior", "ceramic", "paint", "mobile"].forEach((id) => {
    document.querySelector(`input[name="services"][value="${id}"]`).checked = true;
  });
  ["heavy-dirt", "swirl-marks"].forEach((id) => {
    document.querySelector(`input[name="conditions"][value="${id}"]`).checked = true;
  });
  document.querySelector('input[name="urgency"][value="same-week"]').checked = true;
  document.querySelector('input[name="mode"][value="mobile"]').checked = true;
  document.querySelector("#notes").value =
    "Commercial delivery vans need interior refresh, swirl marks addressed, and recurring monthly care.";
  document.querySelector("#vehicleYear").value = "2023";
  document.querySelector("#vehicleMake").value = "Ford";
  document.querySelector("#vehicleModel").value = "Transit";
  document.querySelector("#fleetCount").value = "4";
  document.querySelector("#customerName").value = "Berks Delivery Co.";
  document.querySelector("#phone").value = "610-555-0144";
  document.querySelector("#address").value = "Reading, PA";
  document.querySelector("#zip").value = "19602";
  document.querySelector("#leadSource").value = "Website";
  renderMobileFields();
  renderEstimate();
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t[lang][node.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t[lang][node.dataset.i18nPlaceholder];
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
  renderRecommendations();
  renderDashboard();
}

function bindEvents() {
  document.querySelector("#intakeForm").addEventListener("change", () => {
    renderMobileFields();
    renderEstimate();
  });
  document.querySelector("#notes").addEventListener("input", renderEstimate);
  document.querySelector("#intakeForm").addEventListener("submit", submitLead);
  document.querySelector("#loadScenario").addEventListener("click", loadScenario);
  document.querySelector("#seedData").addEventListener("click", () => {
    setLeads([...sampleLeads]);
    renderDashboard();
  });
  document.querySelector("#clearLeads").addEventListener("click", () => {
    setLeads([]);
    renderDashboard();
  });
  document.querySelector("#leadList").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (button) updateLeadStatus(button.dataset.id, button.dataset.action);
  });
  document.querySelector(".dashboard-tabs").addEventListener("click", (event) => {
    const button = event.target.closest(".tab-button");
    if (button) setDashboardTab(button.dataset.tab);
  });
  document.querySelector("#replyLeadSelect").addEventListener("change", (event) => {
    const lead = getLeads().find((item) => item.id === event.target.value);
    renderReplyText(lead);
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.lang));
  });
  document.querySelector("#photos").addEventListener("change", async (event) => {
    const files = [...event.target.files].slice(0, 4);
    state.photos = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          }),
      ),
    );
    renderPhotoPreview();
  });
}

renderOptions();
bindEvents();
renderMobileFields();
renderEstimate();
renderDashboard();
applyLanguage("en");
