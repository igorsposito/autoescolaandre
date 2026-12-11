"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";

type Item = { pergunta: string; resposta: string };

export function Acordeao({ itens }: { itens: Item[] }) {
  const base = useId();
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <div className="border-t border-white/15">
      {itens.map((item, i) => {
        const estaAberto = aberto === i;
        const botaoId = `${base}-botao-${i}`;
        const painelId = `${base}-painel-${i}`;

        return (
          <div key={item.pergunta} className="border-b border-white/15">
            <h3>
              <button
                id={botaoId}
                type="button"
                aria-expanded={estaAberto}
                aria-controls={painelId}
                onClick={() => setAberto(estaAberto ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold sm:text-xl"
              >
                <span className="transition-colors group-hover:text-amarelo">{item.pergunta}</span>
                <span
                  aria-hidden="true"
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 transition-transform duration-300 ${
                    estaAberto ? "rotate-45 border-amarelo bg-amarelo text-azul-escuro" : "text-amarelo"
                  }`}
                >
                  <Plus size={20} />
                </span>
              </button>
            </h3>
            <div id={painelId} role="region" aria-labelledby={botaoId} hidden={!estaAberto}>
              <p className="anima-painel max-w-2xl pr-14 pb-7 leading-relaxed text-white/80">{item.resposta}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
