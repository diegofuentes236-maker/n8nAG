import React from "react";
import { getKnowledgeBase } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function KnowledgePage() {
  const knowledge = await getKnowledgeBase();

  return (
    <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      {/* Encabezado */}
      <div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-accent-purple font-semibold bg-accent-purple/10 px-3 py-1 rounded-full">
          Cerebro del Asistente
        </span>
        <h2 className="text-3xl font-black text-white mt-3 tracking-tight">Base de Conocimiento de la IA</h2>
        <p className="text-sm text-zinc-400 mt-1">
          Estas son las reglas, preguntas frecuentes e información que tu asistente de WhatsApp consulta para responder a tus clientes.
        </p>
      </div>

      {/* Grid de Artículos de Conocimiento */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {knowledge.map((item) => (
          <div
            key={item.id}
            className="bg-white/5 border border-white/10 p-1.5 rounded-[2rem] shadow-xl hover:shadow-2xl hover:border-white/25 transition-premium flex flex-col justify-between"
          >
            <div className="bg-card-bg rounded-[calc(2rem-0.375rem)] p-6 h-full flex flex-col justify-between">
              <div>
                {/* Header de la tarjeta */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-white capitalize text-base tracking-tight">{item.topic}</h3>
                  <span className="w-2 h-2 rounded-full bg-accent-green" />
                </div>

                {/* Contenido */}
                <p className="text-xs text-zinc-300 leading-relaxed bg-black/30 border border-card-border p-3.5 rounded-xl font-mono">
                  "{item.content}"
                </p>
              </div>

              {/* Tags en el Footer */}
              <div className="mt-6 pt-4 border-t border-card-border/50">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-semibold text-zinc-400 bg-white/5 border border-card-border px-2 py-0.5 rounded-full capitalize"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Nota sobre IA */}
      <div className="p-6 rounded-3xl bg-accent-purple/5 border border-accent-purple/15 text-xs text-zinc-400 flex items-start gap-3">
        <svg className="w-5 h-5 text-accent-purple shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <span className="font-bold text-white block mb-0.5">Cómo se alimentan estos datos</span>
          El agente de WhatsApp utiliza un modelo de Lenguaje Grande (LLM) que lee este contexto antes de responder a cualquier mensaje de tus clientes. Si necesitas modificar el comportamiento de las respuestas (por ejemplo, cambiar la dirección de tu local o añadir nuevas políticas), actualiza las tablas correspondientes en tu base de datos y la IA se adaptará de inmediato.
        </div>
      </div>
    </div>
  );
}
