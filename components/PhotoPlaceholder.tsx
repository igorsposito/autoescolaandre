import { Camera, type LucideIcon } from "lucide-react";

type PhotoPlaceholderProps = {
  /** Descrição da foto que vai entrar aqui (vira o aria-label). */
  legenda: string;
  className?: string;
  tom?: "azul" | "claro";
  icone?: LucideIcon;
};

/**
 * Ocupa o lugar de uma foto real enquanto ela não chega.
 * Para trocar, use next/image no mesmo lugar, por exemplo:
 *   <Image src="/imagens/aprovados/aluno-1.jpg" alt="..." fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
 */
export function PhotoPlaceholder({ legenda, className = "", tom = "azul", icone: Icone = Camera }: PhotoPlaceholderProps) {
  const escuro = tom === "azul";

  return (
    <div
      role="img"
      aria-label={`Espaço reservado para foto: ${legenda}`}
      className={`relative isolate flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden p-4 text-center ${
        escuro ? "textura-clara bg-azul text-white" : "textura-azul bg-nevoa text-azul"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 ${
          escuro
            ? "bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.16),transparent_60%)]"
            : "bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.95),transparent_65%)]"
        }`}
      />
      <span
        aria-hidden="true"
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-full sm:h-14 sm:w-14 ${
          escuro ? "bg-white/10 text-amarelo ring-1 ring-white/20" : "bg-white text-azul shadow-[0_10px_25px_-12px_rgba(11,58,140,0.5)]"
        }`}
      >
        <Icone size={22} strokeWidth={1.8} />
      </span>
      <span aria-hidden="true" className={`max-w-[16rem] text-xs leading-snug font-medium sm:text-sm ${escuro ? "text-white/85" : "text-azul/75"}`}>
        {legenda}
      </span>
    </div>
  );
}
