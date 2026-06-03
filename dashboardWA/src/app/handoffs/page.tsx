import React from "react";
import { getHandoffs } from "@/lib/data-service";
import HandoffsClient from "./HandoffsClient";

export const dynamic = "force-dynamic";

export default async function HandoffsPage() {
  // Obtener derivaciones (conexión DB real o mock fallback)
  const handoffs = await getHandoffs();

  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out] h-full">
      <div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-accent-red font-semibold bg-accent-red/10 px-3 py-1 rounded-full">
          Atención Humana
        </span>
        <h2 className="text-3xl font-black text-white mt-3 tracking-tight">Derivaciones de Chats</h2>
        <p className="text-sm text-zinc-400 mt-1">
          Clientes que han solicitado hablar con una persona o han tenido problemas durante la conversación con el asistente IA.
        </p>
      </div>

      {/* Renderizar componente interactivo cliente */}
      <HandoffsClient initialHandoffs={handoffs} />
    </div>
  );
}
