"use client";

import React, { useState } from "react";
import { ReservationData } from "@/lib/data-service";

interface ReservationsClientProps {
  initialReservations: ReservationData[];
}

export default function ReservationsClient({ initialReservations }: ReservationsClientProps) {
  const [reservations, setReservations] = useState<ReservationData[]>(initialReservations);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [selectedRes, setSelectedRes] = useState<ReservationData | null>(null);
  
  // Estados para la edición de notas
  const [adminNotes, setAdminNotes] = useState<string>("");
  const [isMutating, setIsMutating] = useState<boolean>(false);

  // Filtrado y búsqueda
  const filteredReservations = reservations.filter((res) => {
    const matchesFilter = filter === "all" ? true : res.status === filter;
    const searchLower = search.toLowerCase();
    const matchesSearch =
      res.customerName.toLowerCase().includes(searchLower) ||
      res.customerPhone.includes(searchLower) ||
      (res.notes && res.notes.toLowerCase().includes(searchLower)) ||
      (res.serviceName && res.serviceName.toLowerCase().includes(searchLower));
    
    return matchesFilter && matchesSearch;
  });

  // Abrir panel lateral y cargar notas
  const handleSelectRes = (res: ReservationData) => {
    setSelectedRes(res);
    setAdminNotes(res.notes || "");
  };

  // Mutación de estado en DB/Mock
  const handleUpdateStatus = async (status: string) => {
    if (!selectedRes) return;
    setIsMutating(true);

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedRes.id,
          status,
          notes: adminNotes,
        }),
      });

      if (response.ok) {
        // Actualizar estado local react
        setReservations((prev) =>
          prev.map((r) =>
            r.id === selectedRes.id
              ? { ...r, status, notes: adminNotes }
              : r
          )
        );
        // Actualizar referencia seleccionada
        setSelectedRes((prev) => (prev ? { ...prev, status, notes: adminNotes } : null));
      } else {
        alert("Error al actualizar la reservación.");
      }
    } catch (e) {
      console.error(e);
      alert("Error de conexión al servidor.");
    } finally {
      setIsMutating(false);
    }
  };

  return (
    <div className="space-y-8 relative">
      
      {/* 1. SECCIÓN DE BÚSQUEDA Y FILTRADO */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-white/5 border border-card-border p-4 rounded-2xl">
        {/* Barra de Búsqueda */}
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-3 flex items-center text-zinc-500">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Buscar por cliente, teléfono o notas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/40 border border-card-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-premium"
          />
        </div>

        {/* Pestañas de Filtro */}
        <div className="flex gap-2 p-1 bg-black/40 border border-card-border rounded-xl">
          {[
            { id: "all", label: "Todas" },
            { id: "requested", label: "Pendientes" },
            { id: "confirmed", label: "Confirmadas" },
            { id: "cancelled", label: "Canceladas" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-premium ${
                filter === tab.id
                  ? "bg-primary text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. TABLA DE RESERVAS CON DOUBLE-BEZEL */}
      <div className="bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-2xl overflow-hidden">
        <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-card-border bg-white/5">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-400">Cliente</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-400">Servicio</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-400">Fecha y Hora</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-400 text-center">Pax</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-400">Origen</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-400">Estado</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-400"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {filteredReservations.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-sm text-zinc-500">
                      No se encontraron reservaciones que coincidan con los filtros.
                    </td>
                  </tr>
                ) : (
                  filteredReservations.map((res) => (
                    <tr
                      key={res.id}
                      onClick={() => handleSelectRes(res)}
                      className="hover:bg-white/[0.02] cursor-pointer transition-premium"
                    >
                      <td className="px-6 py-4">
                        <span className="font-semibold text-white block">{res.customerName}</span>
                        <span className="text-xs text-zinc-500">{res.customerPhone}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-zinc-300">
                        {res.serviceName}
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-300">
                        {new Date(res.startAt).toLocaleString("es-ES", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-6 py-4 text-sm text-center font-bold text-white">
                        {res.partySize || "-"}
                      </td>
                      <td className="px-6 py-4 text-xs text-zinc-500 capitalize">
                        {res.source}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full ${
                          res.status === "confirmed"
                            ? "bg-accent-green/20 text-accent-green"
                            : res.status === "requested"
                            ? "bg-accent-orange/20 text-accent-orange"
                            : "bg-zinc-800 text-zinc-400"
                        }`}>
                          {res.status === "confirmed" ? "Confirmada" : res.status === "requested" ? "Solicitada" : "Cancelada"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-zinc-500 hover:text-white transition-premium">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 3. PANEL LATERAL DE DETALLES (SLIDE-OVER / DRAWER) */}
      {selectedRes && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay de fondo traslúcido */}
          <div
            onClick={() => setSelectedRes(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          />

          {/* Contenedor del Drawer */}
          <div className="relative w-full max-w-lg h-screen bg-card-bg/95 border-l border-card-border backdrop-blur-2xl p-8 flex flex-col justify-between shadow-2xl z-10 transition-premium">
            <div>
              {/* Botón cerrar y Header */}
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-white tracking-tight">Detalles de Reservación</h3>
                <button
                  onClick={() => setSelectedRes(null)}
                  className="p-1.5 rounded-lg bg-white/5 border border-card-border text-zinc-400 hover:text-white transition-premium"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Información del Cliente */}
              <div className="space-y-6">
                <div className="bg-white/5 border border-card-border p-5 rounded-2xl">
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold block mb-2">Cliente</span>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                      {selectedRes.customerName.charAt(0)}
                    </div>
                    <div>
                      <span className="font-bold text-white block">{selectedRes.customerName}</span>
                      <span className="text-xs text-zinc-400">{selectedRes.customerPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Detalles de la cita */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-card-border p-4 rounded-xl">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold block mb-1">Servicio</span>
                    <span className="text-sm font-semibold text-white">{selectedRes.serviceName}</span>
                  </div>
                  <div className="bg-white/5 border border-card-border p-4 rounded-xl">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold block mb-1">Personas</span>
                    <span className="text-sm font-semibold text-white">{selectedRes.partySize || "-"} pax</span>
                  </div>
                  <div className="bg-white/5 border border-card-border p-4 rounded-xl col-span-2">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold block mb-1">Fecha y Hora</span>
                    <span className="text-sm font-semibold text-white">
                      {new Date(selectedRes.startAt).toLocaleString("es-ES", {
                        weekday: "long",
                        day: "2-digit",
                        month: "long",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                {/* Mensaje original de WhatsApp */}
                {selectedRes.requestText && (
                  <div className="bg-white/5 border border-card-border p-4 rounded-xl">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold block mb-1.5">
                      Petición por WhatsApp
                    </span>
                    <p className="text-xs text-zinc-300 italic bg-black/20 p-2.5 rounded-lg border border-card-border/50">
                      "{selectedRes.requestText}"
                    </p>
                  </div>
                )}

                {/* Notas Administrativas */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold block">
                    Notas del Administrador (Interno)
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Añade restricciones alimentarias, preferencias de mesa..."
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    className="w-full bg-black/40 border border-card-border rounded-xl p-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-premium"
                  />
                </div>
              </div>
            </div>

            {/* Acciones de Mutación */}
            <div className="pt-6 border-t border-card-border space-y-3">
              {selectedRes.status === "requested" && (
                <div className="flex gap-4">
                  <button
                    disabled={isMutating}
                    onClick={() => handleUpdateStatus("confirmed")}
                    className="flex-1 bg-accent-green hover:bg-accent-green/90 text-white font-semibold text-xs py-3.5 rounded-xl transition-premium flex items-center justify-center gap-2"
                  >
                    {isMutating ? "Procesando..." : "Confirmar Reserva"}
                  </button>
                  <button
                    disabled={isMutating}
                    onClick={() => handleUpdateStatus("cancelled")}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-3.5 border border-card-border rounded-xl transition-premium flex items-center justify-center"
                  >
                    Rechazar
                  </button>
                </div>
              )}
              {selectedRes.status === "confirmed" && (
                <div className="flex gap-4">
                  <button
                    disabled={isMutating}
                    onClick={() => handleUpdateStatus("cancelled")}
                    className="flex-1 bg-accent-red hover:bg-accent-red/90 text-white font-semibold text-xs py-3.5 rounded-xl transition-premium"
                  >
                    {isMutating ? "Procesando..." : "Cancelar Reservación"}
                  </button>
                  <button
                    disabled={isMutating}
                    onClick={() => handleUpdateStatus("confirmed")} // Guarda notas sin cambiar estado
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-3.5 border border-card-border rounded-xl transition-premium"
                  >
                    {isMutating ? "Guardando..." : "Guardar Notas"}
                  </button>
                </div>
              )}
              {selectedRes.status === "cancelled" && (
                <div className="flex gap-4">
                  <button
                    disabled={isMutating}
                    onClick={() => handleUpdateStatus("confirmed")}
                    className="flex-1 bg-primary hover:bg-primary/95 text-white font-semibold text-xs py-3.5 rounded-xl transition-premium"
                  >
                    {isMutating ? "Procesando..." : "Volver a Confirmar"}
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
