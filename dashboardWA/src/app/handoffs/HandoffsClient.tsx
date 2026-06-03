"use client";

import React, { useState } from "react";
import { HandoffData } from "@/lib/data-service";

interface HandoffsClientProps {
  initialHandoffs: HandoffData[];
}

interface ParsedMessage {
  sender: "client" | "ai" | "system";
  text: string;
}

export default function HandoffsClient({ initialHandoffs }: HandoffsClientProps) {
  const [handoffs, setHandoffs] = useState<HandoffData[]>(initialHandoffs);
  const [filter, setFilter] = useState<string>("open");
  const [selectedHandoff, setSelectedHandoff] = useState<HandoffData | null>(
    initialHandoffs.find((h) => h.status === "open") || null
  );
  const [isMutating, setIsMutating] = useState<boolean>(false);

  // Filtrado de derivaciones
  const filteredHandoffs = handoffs.filter((h) => {
    if (filter === "all") return true;
    return h.status === filter;
  });

  // Convertir el texto plano de la transcripción en burbujas de chat
  const parseTranscript = (text: string | null): ParsedMessage[] => {
    if (!text) return [];
    return text.split("\n").map((line) => {
      const cleanLine = line.trim();
      if (cleanLine.startsWith("[Client]:") || cleanLine.startsWith("[User]:")) {
        return {
          sender: "client",
          text: cleanLine.replace(/^\[(Client|User)\]:\s*/, ""),
        };
      } else if (cleanLine.startsWith("[AI]:") || cleanLine.startsWith("[Agent]:")) {
        return {
          sender: "ai",
          text: cleanLine.replace(/^\[(AI|Agent)\]:\s*/, ""),
        };
      } else {
        return {
          sender: "system",
          text: cleanLine,
        };
      }
    });
  };

  // Marcar derivación como resuelta
  const handleResolve = async (id: string) => {
    setIsMutating(true);
    try {
      const response = await fetch("/api/handoffs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "resolved" }),
      });

      if (response.ok) {
        // Actualizar estado local react
        setHandoffs((prev) =>
          prev.map((h) => (h.id === id ? { ...h, status: "resolved" } : h))
        );
        // Actualizar el seleccionado actual
        setSelectedHandoff((prev) => (prev ? { ...prev, status: "resolved" } : null));
      } else {
        alert("Error al resolver la derivación.");
      }
    } catch (e) {
      console.error(e);
      alert("Error de conexión con el servidor.");
    } finally {
      setIsMutating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-[calc(100vh-14rem)]">
      
      {/* COLUMNA 1: LISTADO DE CHATS (Lg col span 5) */}
      <div className="lg:col-span-5 flex flex-col gap-4 h-full overflow-hidden">
        {/* Barra de Filtros */}
        <div className="flex gap-2 p-1.5 bg-white/5 border border-card-border rounded-2xl w-full">
          {[
            { id: "open", label: "Pendientes" },
            { id: "resolved", label: "Resueltos" },
            { id: "all", label: "Todos" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-premium ${
                filter === tab.id
                  ? "bg-primary text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Lista de Handoffs */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {filteredHandoffs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white/5 border border-card-border rounded-[2rem] p-6 h-48">
              <svg className="w-8 h-8 text-zinc-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-semibold text-white">Ningún chat pendiente</span>
              <p className="text-xs text-zinc-500 mt-1">El asistente IA tiene el control total de los chats.</p>
            </div>
          ) : (
            filteredHandoffs.map((h) => {
              const isSelected = selectedHandoff?.id === h.id;
              return (
                <div
                  key={h.id}
                  onClick={() => setSelectedHandoff(h)}
                  className={`p-1.5 rounded-[2rem] border transition-premium cursor-pointer ${
                    isSelected
                      ? "bg-white/10 border-primary"
                      : "bg-white/5 border-card-border hover:border-white/20"
                  }`}
                >
                  <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] p-5">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-white block">{h.customerName}</span>
                        <span className="text-xs text-zinc-400">{h.customerPhone}</span>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className={`text-[9px] uppercase font-extrabold px-2 py-0.5 rounded-full ${
                          h.priority === "high"
                            ? "bg-accent-red/20 text-accent-red"
                            : "bg-accent-orange/20 text-accent-orange"
                        }`}>
                          {h.priority === "high" ? "Alta" : "Media"}
                        </span>
                        {h.status === "resolved" && (
                          <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-accent-green/20 text-accent-green">
                            Resuelto
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-300 mt-3 line-clamp-2 italic">
                      "{h.reason}"
                    </p>
                    <span className="text-[10px] text-zinc-500 block mt-4 text-right">
                      {new Date(h.createdAt).toLocaleDateString("es-ES", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* COLUMNA 2: VISOR DE CHAT Y DETALLES (Lg col span 7) */}
      <div className="lg:col-span-7 bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden h-full">
        {selectedHandoff ? (
          <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] flex flex-col h-full overflow-hidden">
            {/* Header del Chat */}
            <div className="p-6 border-b border-card-border flex justify-between items-center bg-white/[0.02]">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-accent-red font-semibold bg-accent-red/10 px-2 py-0.5 rounded-full">
                  Asistencia Solicitada
                </span>
                <h3 className="font-bold text-white mt-1.5">{selectedHandoff.customerName}</h3>
                <span className="text-xs text-zinc-500">{selectedHandoff.customerPhone}</span>
              </div>
              
              {selectedHandoff.status === "open" && (
                <button
                  disabled={isMutating}
                  onClick={() => handleResolve(selectedHandoff.id)}
                  className="bg-accent-green hover:bg-accent-green/90 text-white font-semibold text-xs px-4 py-2.5 rounded-full transition-premium shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                >
                  {isMutating ? "Procesando..." : "Marcar Resuelto"}
                </button>
              )}
            </div>

            {/* Motivo de la derivación */}
            <div className="p-4 bg-white/5 border-b border-card-border text-xs text-zinc-300 flex items-start gap-2.5">
              <svg className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <span className="font-semibold text-zinc-400 block mb-0.5">Motivo del Handoff:</span>
                "{selectedHandoff.reason}"
              </div>
            </div>

            {/* Transcripción del Chat */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-black/20">
              {parseTranscript(selectedHandoff.transcript).map((msg, i) => {
                if (msg.sender === "client") {
                  return (
                    <div key={i} className="flex justify-end">
                      <div className="max-w-[75%] bg-primary text-white text-xs px-4 py-3 rounded-2xl rounded-tr-sm shadow-md">
                        {msg.text}
                      </div>
                    </div>
                  );
                } else if (msg.sender === "ai") {
                  return (
                    <div key={i} className="flex justify-start">
                      <div className="max-w-[75%] bg-white/10 border border-card-border text-zinc-100 text-xs px-4 py-3 rounded-2xl rounded-tl-sm">
                        <span className="text-[9px] uppercase tracking-wider text-primary font-bold block mb-1">Asistente IA</span>
                        {msg.text}
                      </div>
                    </div>
                  );
                } else {
                  return (
                    <div key={i} className="flex justify-center">
                      <div className="text-[10px] text-zinc-500 bg-white/5 border border-card-border/30 px-3 py-1 rounded-full italic">
                        {msg.text}
                      </div>
                    </div>
                  );
                }
              })}
            </div>

            {/* Acciones de contacto */}
            <div className="p-6 border-t border-card-border bg-white/[0.02]">
              <div className="p-4 rounded-xl bg-white/5 border border-card-border text-xs text-zinc-400 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <span>
                  Llama al cliente o escríbele por WhatsApp para resolver su solicitud.
                </span>
                <a
                  href={`https://wa.me/${selectedHandoff.customerPhone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent-green text-white font-bold px-4 py-2 rounded-lg hover:bg-accent-green/90 transition-premium inline-flex items-center gap-1.5 text-[11px]"
                >
                  Abrir WhatsApp
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center h-full">
            <svg className="w-12 h-12 text-zinc-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-sm font-semibold text-white">Selecciona una conversación</span>
            <p className="text-xs text-zinc-500 mt-1">Haz clic en una derivación de la lista para ver la transcripción.</p>
          </div>
        )}
      </div>

    </div>
  );
}
