import prisma from "./prisma";

// Tipos básicos para el tipado de datos en la UI
export interface BusinessData {
  id: string;
  name: string;
  businessType: string;
  location: string | null;
  timezone: string;
  phone: string | null;
  email: string | null;
  openingHours: any;
  bookingPolicy: string | null;
  humanContact: string | null;
  emergencyRules: string | null;
}

export interface CustomerData {
  id: string;
  phone: string;
  name: string | null;
  email: string | null;
  notes: string | null;
  preferences: any;
}

export interface ReservationData {
  id: string;
  customerId: string | null;
  customerName: string;
  customerPhone: string;
  serviceId: string | null;
  serviceName: string;
  startAt: Date;
  partySize: number | null;
  status: string;
  source: string;
  requestText: string | null;
  notes: string | null;
  createdAt: Date;
}

export interface HandoffData {
  id: string;
  customerId: string | null;
  customerName: string;
  customerPhone: string;
  reason: string;
  priority: string;
  status: string;
  transcript: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ServiceData {
  id: string;
  name: string;
  category: string | null;
  durationMinutes: number | null;
  priceAmount: number | null;
  currency: string;
  requirements: string | null;
  active: boolean;
}

export interface BusinessKnowledgeData {
  id: string;
  topic: string;
  content: string;
  tags: string[];
  active: boolean;
}

// Datos Mock (Copia del seed de ejemplo)
const mockBusiness: BusinessData = {
  id: "11111111-1111-1111-1111-111111111111",
  name: "Restaurante Demo",
  businessType: "restaurante",
  location: "Madrid Centro",
  timezone: "Europe/Madrid",
  phone: "+34600000000",
  email: "reservas@restaurantedemo.local",
  openingHours: {
    lunes: "12:00-23:00",
    martes: "12:00-23:00",
    miercoles: "12:00-23:00",
    jueves: "12:00-23:00",
    viernes: "12:00-00:00",
    sabado: "12:00-00:00",
    domingo: "12:00-23:00",
  },
  bookingPolicy: "Las reservas quedan solicitadas por WhatsApp y se confirman tras validar disponibilidad.",
  humanContact: "+34600000000",
  emergencyRules: "Derivar a humano si el cliente pide asistencia, hay queja o caso sensible.",
};

const mockCustomers: CustomerData[] = [
  {
    id: "customer-1",
    phone: "+34611111111",
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    notes: "Cliente VIP y habitual",
    preferences: { zona: "interior", alergias: "ninguna" },
  },
  {
    id: "customer-2",
    phone: "+34622222222",
    name: "María García",
    email: "maria.g@email.com",
    notes: "Suele venir los fines de semana",
    preferences: { zona: "terraza", vegetariana: true },
  },
  {
    id: "customer-3",
    phone: "+34633333333",
    name: "Carlos López",
    email: null,
    notes: "Prefiere mesas tranquilas",
    preferences: { zona: "salon" },
  },
  {
    id: "customer-4",
    phone: "+34644444444",
    name: "Luis Fernández",
    email: "luis.f@email.com",
    notes: "Nuevo cliente",
    preferences: { alergias: "gluten y sésamo" },
  },
];

const mockServices: ServiceData[] = [
  {
    id: "service-1",
    name: "Reserva de mesa",
    category: "reservas",
    durationMinutes: 90,
    priceAmount: null,
    currency: "EUR",
    requirements: "Indicar número de personas, fecha y hora.",
    active: true,
  },
  {
    id: "service-2",
    name: "Menú degustación",
    category: "menu",
    durationMinutes: 120,
    priceAmount: 45.0,
    currency: "EUR",
    requirements: "Avisar alergias o restricciones alimentarias.",
    active: true,
  },
];

const mockReservations: ReservationData[] = [
  {
    id: "res-1",
    customerId: "customer-1",
    customerName: "Juan Pérez",
    customerPhone: "+34611111111",
    serviceId: "service-1",
    serviceName: "Reserva de mesa",
    startAt: new Date(new Date().setHours(14, 0, 0, 0)), // Hoy a las 14:00
    partySize: 2,
    status: "confirmed",
    source: "whatsapp",
    requestText: "Hola, querría una mesa para 2 hoy a las 14:00.",
    notes: "Celebración de cumpleaños",
    createdAt: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: "res-2",
    customerId: "customer-2",
    customerName: "María García",
    customerPhone: "+34622222222",
    serviceId: "service-1",
    serviceName: "Reserva de mesa",
    startAt: new Date(new Date().setDate(new Date().getDate() + 1)), // Mañana
    partySize: 4,
    status: "requested",
    source: "whatsapp",
    requestText: "Hola, tenéis sitio para 4 mañana a las 21:00 en terraza?",
    notes: "Prefieren terraza",
    createdAt: new Date(),
  },
  {
    id: "res-3",
    customerId: "customer-3",
    customerName: "Carlos López",
    customerPhone: "+34633333333",
    serviceId: "service-2",
    serviceName: "Menú degustación",
    startAt: new Date(new Date().setDate(new Date().getDate() - 1)), // Ayer
    partySize: 2,
    status: "confirmed",
    source: "whatsapp",
    requestText: "Hola, para reservar 2 menús degustación para anoche?",
    notes: null,
    createdAt: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
];

const mockHandoffs: HandoffData[] = [
  {
    id: "handoff-1",
    customerId: "customer-1",
    customerName: "Juan Pérez",
    customerPhone: "+34611111111",
    reason: "El cliente solicita cancelar su reserva.",
    priority: "normal",
    status: "open",
    transcript: "[Client]: Hola, me ha surgido un problema y no podré ir hoy.\n[AI]: De acuerdo. ¿Quieres que cancele tu reserva de las 14:00?\n[Client]: Sí por favor, y decidle al encargado que lo siento.\n[AI]: Entendido, paso la solicitud a un agente humano para confirmarlo.",
    createdAt: new Date(new Date().setMinutes(new Date().getMinutes() - 25)),
    updatedAt: new Date(),
  },
  {
    id: "handoff-2",
    customerId: "customer-4",
    customerName: "Luis Fernández",
    customerPhone: "+34644444444",
    reason: "Pregunta sobre alérgenos severos no contemplados en el menú estándar.",
    priority: "high",
    status: "open",
    transcript: "[Client]: Hola, soy celiaco y además tengo alergia severa al sésamo. ¿Puedo comer con seguridad?\n[AI]: Un momento por favor, voy a consultar con un agente humano para confirmar las medidas de seguridad de nuestra cocina.",
    createdAt: new Date(new Date().setMinutes(new Date().getMinutes() - 5)),
    updatedAt: new Date(),
  },
];

const mockKnowledge: BusinessKnowledgeData[] = [
  {
    id: "know-1",
    topic: "ubicacion",
    content: "Estamos situados en el Paseo de la Castellana 45, Madrid centro. Disponemos de parking concertado a 50 metros.",
    tags: ["ubicacion", "direccion", "parking"],
    active: true,
  },
  {
    id: "know-2",
    topic: "alergenos",
    content: "Nuestra cocina cuenta con protocolos para evitar la contaminación cruzada de gluten, lactosa y frutos secos. Por favor, avisar al camarero al llegar.",
    tags: ["alergenos", "gluten", "seguridad"],
    active: true,
  },
  {
    id: "know-3",
    topic: "politica reservas",
    content: "Las reservas por WhatsApp se registran como provisionales. Nuestro equipo humano las valida y envía un SMS/WhatsApp de confirmación definitiva.",
    tags: ["reservas", "politica", "confirmacion"],
    active: true,
  },
];

// Helper para comprobar si la base de datos está disponible
async function checkDbConnection(): Promise<boolean> {
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("usuario:contraseña")) {
    return false;
  }
  try {
    // Intenta una consulta ultrarrápida
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    console.warn("Base de datos no disponible, usando datos mock. Error:", error);
    return false;
  }
}

// Métodos de acceso a datos con Fallback transparente
export async function getBusinessInfo(businessId?: string): Promise<BusinessData> {
  const isConnected = await checkDbConnection();
  if (!isConnected) {
    return mockBusiness;
  }

  try {
    const business = await prisma.business.findFirst({
      where: businessId ? { id: businessId } : undefined,
    });
    if (!business) return mockBusiness;
    return {
      id: business.id,
      name: business.name,
      businessType: business.businessType,
      location: business.location,
      timezone: business.timezone,
      phone: business.phone,
      email: business.email,
      openingHours: business.openingHours,
      bookingPolicy: business.bookingPolicy,
      humanContact: business.humanContact,
      emergencyRules: business.emergencyRules,
    };
  } catch (e) {
    return mockBusiness;
  }
}

export async function getReservations(businessId?: string): Promise<ReservationData[]> {
  const isConnected = await checkDbConnection();
  if (!isConnected) {
    return mockReservations;
  }

  try {
    const list = await prisma.reservation.findMany({
      include: {
        customer: true,
        service: true,
      },
      orderBy: {
        startAt: "desc",
      },
    });

    return list.map((res) => ({
      id: res.id,
      customerId: res.customerId,
      customerName: res.customer?.name || "Cliente de WhatsApp",
      customerPhone: res.customer?.phone || "Desconocido",
      serviceId: res.serviceId,
      serviceName: res.service?.name || "Servicio General",
      startAt: res.startAt,
      partySize: res.partySize,
      status: res.status,
      source: res.source,
      requestText: res.requestText,
      notes: res.notes,
      createdAt: res.createdAt,
    }));
  } catch (e) {
    return mockReservations;
  }
}

export async function getHandoffs(businessId?: string): Promise<HandoffData[]> {
  const isConnected = await checkDbConnection();
  if (!isConnected) {
    return mockHandoffs;
  }

  try {
    const list = await prisma.handoff.findMany({
      include: {
        customer: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return list.map((h) => ({
      id: h.id,
      customerId: h.customerId,
      customerName: h.customer?.name || "Cliente Sin Nombre",
      customerPhone: h.customer?.phone || h.phone || "Desconocido",
      reason: h.reason,
      priority: h.priority,
      status: h.status,
      transcript: h.transcript,
      createdAt: h.createdAt,
      updatedAt: h.updatedAt,
    }));
  } catch (e) {
    return mockHandoffs;
  }
}

export async function getServices(businessId?: string): Promise<ServiceData[]> {
  const isConnected = await checkDbConnection();
  if (!isConnected) {
    return mockServices;
  }

  try {
    const list = await prisma.service.findMany({
      where: { active: true },
    });
    return list.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category,
      durationMinutes: s.durationMinutes,
      priceAmount: s.priceAmount ? Number(s.priceAmount) : null,
      currency: s.currency,
      requirements: s.requirements,
      active: s.active,
    }));
  } catch (e) {
    return mockServices;
  }
}

export async function getKnowledgeBase(businessId?: string): Promise<BusinessKnowledgeData[]> {
  const isConnected = await checkDbConnection();
  if (!isConnected) {
    return mockKnowledge;
  }

  try {
    const list = await prisma.businessKnowledge.findMany({
      where: { active: true },
    });
    return list.map((k) => ({
      id: k.id,
      topic: k.topic,
      content: k.content,
      tags: k.tags,
      active: k.active,
    }));
  } catch (e) {
    return mockKnowledge;
  }
}

// Métodos de Modificación (Mutaciones) con Simulación Local

export async function updateReservationStatus(id: string, status: string, notes?: string): Promise<boolean> {
  const isConnected = await checkDbConnection();
  if (!isConnected) {
    // Simular éxito en mock
    const idx = mockReservations.findIndex((r) => r.id === id);
    if (idx !== -1) {
      mockReservations[idx].status = status;
      if (notes !== undefined) mockReservations[idx].notes = notes;
      return true;
    }
    return false;
  }

  try {
    await prisma.reservation.update({
      where: { id },
      data: { status, notes },
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function updateHandoffStatus(id: string, status: string): Promise<boolean> {
  const isConnected = await checkDbConnection();
  if (!isConnected) {
    const idx = mockHandoffs.findIndex((h) => h.id === id);
    if (idx !== -1) {
      mockHandoffs[idx].status = status;
      return true;
    }
    return false;
  }

  try {
    await prisma.handoff.update({
      where: { id },
      data: { status },
    });
    return true;
  } catch (e) {
    return false;
  }
}
