import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import "dotenv/config";

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set in the environment");
    return;
  }
  
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  console.log("Iniciando la carga de datos demo (Seeding)...");

  // 1. Crear el Negocio Demo
  const business = await prisma.business.upsert({
    where: { id: "11111111-1111-1111-1111-111111111111" },
    update: {
      name: "Restaurante Demo",
      businessType: "restaurante",
      location: "Madrid",
    },
    create: {
      id: "11111111-1111-1111-1111-111111111111",
      name: "Restaurante Demo",
      businessType: "restaurante",
      location: "Madrid",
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
      metadata: {},
    },
  });

  console.log(`Negocio registrado/actualizado: ${business.name}`);

  // 2. Crear Servicios
  // Primero limpiamos los servicios existentes para este negocio para evitar duplicados en re-seeds
  await prisma.service.deleteMany({ where: { businessId: business.id } });
  
  const service1 = await prisma.service.create({
    data: {
      businessId: business.id,
      name: "Reserva de mesa",
      category: "reservas",
      durationMinutes: 90,
      priceAmount: null,
      currency: "EUR",
      requirements: "Indicar numero de personas, fecha y hora.",
      metadata: {},
    },
  });

  const service2 = await prisma.service.create({
    data: {
      businessId: business.id,
      name: "Menu degustacion",
      category: "menu",
      durationMinutes: 120,
      priceAmount: 45.0,
      currency: "EUR",
      requirements: "Avisar alergias o restricciones alimentarias.",
      metadata: { alergenos_importante: true },
    },
  });

  console.log("Servicios creados exitosamente.");

  // 3. Crear Recursos (Mesas del restaurante)
  await prisma.resource.deleteMany({ where: { businessId: business.id } });

  const resourcesData = [
    { name: "Mesa 1", resourceType: "mesa", capacity: 2, metadata: { zona: "interior" } },
    { name: "Mesa 2", resourceType: "mesa", capacity: 4, metadata: { zona: "interior" } },
    { name: "Mesa 3", resourceType: "mesa", capacity: 4, metadata: { zona: "terraza" } },
    { name: "Mesa 4", resourceType: "mesa", capacity: 6, metadata: { zona: "terraza" } },
    { name: "Mesa 5", resourceType: "mesa", capacity: 8, metadata: { zona: "salon" } },
  ];

  for (const res of resourcesData) {
    await prisma.resource.create({
      data: {
        businessId: business.id,
        name: res.name,
        resourceType: res.resourceType,
        capacity: res.capacity,
        metadata: res.metadata,
      },
    });
  }

  console.log("Recursos (mesas) creados exitosamente.");

  // 4. Crear Reglas de Disponibilidad
  await prisma.availabilityRule.deleteMany({ where: { businessId: business.id } });

  const weekdayRules = [
    { weekday: 1, start: "12:00", end: "23:00" },
    { weekday: 2, start: "12:00", end: "23:00" },
    { weekday: 3, start: "12:00", end: "23:00" },
    { weekday: 4, start: "12:00", end: "23:00" },
    { weekday: 5, start: "12:00", end: "00:00" },
    { weekday: 6, start: "12:00", end: "00:00" },
    { weekday: 0, start: "12:00", end: "23:00" },
  ];

  for (const rule of weekdayRules) {
    await prisma.availabilityRule.create({
      data: {
        businessId: business.id,
        weekday: rule.weekday,
        startTime: rule.start,
        endTime: rule.end,
        slotMinutes: 30,
        capacity: 5,
        metadata: {},
      },
    });
  }

  console.log("Reglas de disponibilidad creadas exitosamente.");

  // 5. Crear Base de Conocimiento
  await prisma.businessKnowledge.deleteMany({ where: { businessId: business.id } });

  const knowledgeData = [
    { topic: "ubicacion", content: "Estamos en Madrid centro.", tags: ["ubicacion", "direccion"] },
    { topic: "alergenos", content: "Podemos adaptar platos para gluten, lactosa y frutos secos si el cliente avisa al reservar.", tags: ["alergenos", "menu"] },
    { topic: "politica reservas", content: "Las reservas por WhatsApp se registran como solicitadas y el equipo confirma disponibilidad definitiva.", tags: ["reservas", "politica"] },
  ];

  for (const know of knowledgeData) {
    await prisma.businessKnowledge.create({
      data: {
        businessId: business.id,
        topic: know.topic,
        content: know.content,
        tags: know.tags,
        metadata: {},
      },
    });
  }

  console.log("Base de conocimiento de la IA creada exitosamente.");
  console.log("Carga de datos demo completada con éxito.");

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error("Error cargando los datos demo:", e);
  process.exit(1);
});
