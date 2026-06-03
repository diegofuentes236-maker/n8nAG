import React from "react";
import { getServices } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await getServices();

  // Recursos estáticos/mock (mesas) basados en el seed
  const tables = [
    { name: "Mesa 1", capacity: 2, zone: "interior" },
    { name: "Mesa 2", capacity: 4, zone: "interior" },
    { name: "Mesa 3", capacity: 4, zone: "terraza" },
    { name: "Mesa 4", capacity: 6, zone: "terraza" },
    { name: "Mesa 5", capacity: 8, zone: "salon" },
  ];

  return (
    <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      {/* Encabezado */}
      <div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
          Catálogo del Negocio
        </span>
        <h2 className="text-3xl font-black text-white mt-3 tracking-tight">Servicios y Mesas</h2>
        <p className="text-sm text-zinc-400 mt-1">
          Visualiza los servicios activos que la IA ofrece por WhatsApp y la capacidad física de tus mesas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* COLUMNA IZQUIERDA: SERVICIOS (Lg col span 7) */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-2xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] p-6">
            <h3 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 00-2 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Servicios Habilitados
            </h3>

            <div className="space-y-6">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="p-5 rounded-2xl bg-white/5 border border-card-border hover:border-white/10 transition-premium"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-base font-bold text-white block">{service.name}</span>
                      <span className="text-xs text-zinc-500 capitalize">{service.category}</span>
                    </div>
                    <span className="text-sm font-extrabold text-primary">
                      {service.priceAmount ? `${service.priceAmount} ${service.currency}` : "Gratuito / Reservas"}
                    </span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-card-border/50 grid grid-cols-2 gap-4 text-xs text-zinc-400">
                    <div>
                      <span className="font-semibold text-zinc-500 block">Duración Promedio:</span>
                      {service.durationMinutes} minutos
                    </div>
                    <div>
                      <span className="font-semibold text-zinc-500 block">Estado:</span>
                      <span className="text-accent-green font-bold">Activo</span>
                    </div>
                  </div>

                  {service.requirements && (
                    <div className="mt-4 bg-black/30 border border-card-border/50 p-3 rounded-xl text-xs text-zinc-300">
                      <span className="font-semibold text-zinc-400 block mb-1">Requisitos de Reserva:</span>
                      "{service.requirements}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: RECURSOS / MESAS (Lg col span 5) */}
        <div className="lg:col-span-5 bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-2xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] p-6">
            <h3 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Distribución de Mesas
            </h3>

            <div className="space-y-4">
              {tables.map((table, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-card-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-green/10 flex items-center justify-center text-accent-green font-bold text-xs">
                      {table.capacity}p
                    </div>
                    <div>
                      <span className="font-semibold text-white block">{table.name}</span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{table.zone}</span>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-400 bg-white/5 border border-card-border px-3 py-1 rounded-full capitalize">
                    Habilitada
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-card-border text-xs text-zinc-500">
              Las mesas son gestionadas internamente por la IA para asignar el recurso adecuado según el tamaño del grupo de reserva.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
