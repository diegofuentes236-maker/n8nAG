import React from "react";
import Link from "next/link";
import { getReservations, getHandoffs, getBusinessInfo, getServices } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Obtener datos (del DB real o fallback mock)
  const business = await getBusinessInfo();
  const allReservations = await getReservations();
  const allHandoffs = await getHandoffs();
  const services = await getServices();

  // Calcular métricas
  const todayStr = new Date().toDateString();
  const reservationsToday = allReservations.filter(
    (r) => new Date(r.startAt).toDateString() === todayStr
  );
  
  const pendingHandoffs = allHandoffs.filter((h) => h.status === "open");
  const activeReservationsCount = allReservations.filter((r) => r.status === "confirmed").length;

  return (
    <div className="space-y-12">
      {/* 1. SECCIÓN DE BIENVENIDA */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
            Panel de Operaciones
          </span>
          <h2 className="text-3xl font-black text-white mt-3 tracking-tight">
            Bienvenido a {business.name}
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Aquí tienes el estado actual de tus reservas y atención de WhatsApp en tiempo real.
          </p>
        </div>
        <div className="text-xs text-zinc-500">
          Última actualización: {new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>

      {/* 2. GRID DE METRICAS (BENTO CARDS CON DOUBLE-BEZEL) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* KPI 1: Reservas de Hoy */}
        <div className="bg-white/5 border border-white/10 p-1 rounded-[2rem] shadow-xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.25rem)] p-6">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-zinc-400">Reservas de Hoy</span>
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-4xl font-extrabold text-white tracking-tight">{reservationsToday.length}</span>
              <span className="text-xs text-zinc-500 block mt-1">Solicitadas hoy</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Handoffs Activos */}
        <div className="bg-white/5 border border-white/10 p-1 rounded-[2rem] shadow-xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.25rem)] p-6">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-zinc-400">Chats Derivados</span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                pendingHandoffs.length > 0 ? "bg-accent-red/20 text-accent-red" : "bg-zinc-800 text-zinc-500"
              }`}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              <span className={`text-4xl font-extrabold tracking-tight ${
                pendingHandoffs.length > 0 ? "text-accent-red" : "text-white"
              }`}>
                {pendingHandoffs.length}
              </span>
              <span className="text-xs text-zinc-500 block mt-1">Esperando humano</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Reservas Confirmadas */}
        <div className="bg-white/5 border border-white/10 p-1 rounded-[2rem] shadow-xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.25rem)] p-6">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-zinc-400">Total Confirmadas</span>
              <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-4xl font-extrabold text-white tracking-tight">{activeReservationsCount}</span>
              <span className="text-xs text-zinc-500 block mt-1">Histórico confirmado</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Servicios Activos */}
        <div className="bg-white/5 border border-white/10 p-1 rounded-[2rem] shadow-xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.25rem)] p-6">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-zinc-400">Servicios Disponibles</span>
              <div className="w-8 h-8 rounded-full bg-accent-purple/10 flex items-center justify-center text-accent-purple">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </div>
            </div>
            <div className="mt-4">
              <span className="text-4xl font-extrabold text-white tracking-tight">{services.length}</span>
              <span className="text-xs text-zinc-500 block mt-1">En el menú / catálogo</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. DISEÑO ASIMÉTRICO BENTO: ACTIVIDADES Y CHATS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LADO IZQUIERDO (Bento Major - 7 Columnas): Reservas Recientes */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-2xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-lg text-white">Reservaciones Recientes</h3>
                  <p className="text-xs text-zinc-500">Últimas interacciones y estado</p>
                </div>
                <Link
                  href="/reservations"
                  className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
                >
                  Ver todas
                  <span>→</span>
                </Link>
              </div>

              <div className="space-y-4">
                {allReservations.slice(0, 3).map((res) => (
                  <div
                    key={res.id}
                    className="flex justify-between items-center p-4 rounded-2xl bg-white/5 border border-card-border hover:bg-card-bg-hover transition-premium"
                  >
                    <div>
                      <span className="font-semibold text-white block">{res.customerName}</span>
                      <span className="text-xs text-zinc-500 block mt-0.5">
                        {new Date(res.startAt).toLocaleString("es-ES", {
                          weekday: "short",
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs block font-semibold text-zinc-300">{res.serviceName}</span>
                      <span className={`inline-block text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full mt-1.5 ${
                        res.status === "confirmed"
                          ? "bg-accent-green/20 text-accent-green"
                          : res.status === "requested"
                          ? "bg-accent-orange/20 text-accent-orange"
                          : "bg-zinc-800 text-zinc-400"
                      }`}>
                        {res.status === "confirmed" ? "Confirmada" : res.status === "requested" ? "Solicitada" : "Cancelada"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-card-border">
              <span className="text-xs text-zinc-500">
                Se muestran las últimas 3 reservas. Para gestionar y confirmar solicitudes pendientes ve a la sección de reservas.
              </span>
            </div>
          </div>
        </div>

        {/* LADO DERECHO (Bento Minor - 5 Columnas): Atención Humana Solicitada */}
        <div className="lg:col-span-5 bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-2xl">
          <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-lg text-white">Derivaciones de WhatsApp</h3>
                  <p className="text-xs text-zinc-500">Chats que requieren un humano</p>
                </div>
                <Link
                  href="/handoffs"
                  className="text-xs text-accent-red font-semibold hover:underline flex items-center gap-1"
                >
                  Ir al panel
                  <span>→</span>
                </Link>
              </div>

              {pendingHandoffs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green mb-3">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-white">Todo al día</span>
                  <p className="text-xs text-zinc-500 mt-1">El asistente IA está atendiendo a todos los clientes.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingHandoffs.slice(0, 2).map((handoff) => (
                    <div
                      key={handoff.id}
                      className="p-4 rounded-2xl bg-white/5 border border-card-border hover:bg-card-bg-hover transition-premium"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-semibold text-white block">{handoff.customerName}</span>
                          <span className="text-xs text-zinc-500 block mt-0.5">{handoff.customerPhone}</span>
                        </div>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                          handoff.priority === "high"
                            ? "bg-accent-red/20 text-accent-red animate-pulse"
                            : "bg-accent-orange/20 text-accent-orange"
                        }`}>
                          {handoff.priority === "high" ? "Alta" : "Media"}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-3 line-clamp-2 italic">
                        "{handoff.reason}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {pendingHandoffs.length > 0 && (
              <div className="mt-6 pt-6 border-t border-card-border text-center">
                <Link
                  href="/handoffs"
                  className="inline-block text-xs font-semibold text-white bg-accent-red hover:bg-accent-red/90 px-4 py-2 rounded-full transition-premium"
                >
                  Atender {pendingHandoffs.length} chat{pendingHandoffs.length > 1 ? "s" : ""}
                </Link>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
