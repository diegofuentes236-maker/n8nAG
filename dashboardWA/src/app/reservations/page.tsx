import React from "react";
import { getReservations } from "@/lib/data-service";
import ReservationsClient from "./ReservationsClient";

export const dynamic = "force-dynamic";

export default async function ReservationsPage() {
  // Obtener reservaciones (conexión DB real o mock fallback)
  const reservations = await getReservations();

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
          Gestión Operativa
        </span>
        <h2 className="text-3xl font-black text-white mt-3 tracking-tight">Reservaciones</h2>
        <p className="text-sm text-zinc-400 mt-1">
          Confirma solicitudes entrantes de WhatsApp, cancela citas o añade notas internas para el servicio.
        </p>
      </div>

      {/* Renderizar componente interactivo cliente */}
      <ReservationsClient initialReservations={reservations} />
    </div>
  );
}
