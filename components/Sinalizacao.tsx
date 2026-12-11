import { useId } from "react";

/**
 * Sinalização de trânsito decorativa em SVG (sem JS), com volume: gradientes
 * metálicos, espessura, vidro com reflexo e brilho nas luzes. Tudo com
 * aria-hidden: é enfeite, não conteúdo.
 *
 * Cada instância gera ids próprios (useId) para os gradientes, porque um SVG
 * escondido (display: none) não consegue emprestar gradientes para os outros.
 */

const FONTE = "'Sora Variable', ui-sans-serif, system-ui, sans-serif";

type Props = { className?: string };

function useIds() {
  const base = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (nome: string) => `${nome}-${base}`;
}

/** Gradiente de cilindro metálico (poste). */
function GradientePoste({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#3e4656" />
      <stop offset="0.28" stopColor="#d7dde7" />
      <stop offset="0.45" stopColor="#9aa4b4" />
      <stop offset="1" stopColor="#2f3644" />
    </linearGradient>
  );
}

/** Borda metálica (aro de alumínio). */
function GradienteAro({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="0.35" stopColor="#c3c9d4" />
      <stop offset="0.55" stopColor="#f4f6fa" />
      <stop offset="1" stopColor="#7d8696" />
    </linearGradient>
  );
}

/** Reflexo de luz no canto superior esquerdo. */
function GradienteBrilho({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
      <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.08" />
      <stop offset="0.46" stopColor="#ffffff" stopOpacity="0" />
    </linearGradient>
  );
}

function Poste({ id, x, y, altura, largura = 12 }: { id: string; x: number; y: number; altura: number; largura?: number }) {
  return (
    <g>
      <rect x={x - largura / 2} y={y} width={largura} height={altura} fill={`url(#${id})`} />
      <rect x={x - largura / 2 - 2} y={y} width={largura + 4} height="6" rx="2" fill={`url(#${id})`} />
    </g>
  );
}

function Parafuso({ cx, cy, id }: { cx: number; cy: number; id: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="3.2" fill={`url(#${id})`} />
      <circle cx={cx} cy={cy} r="3.2" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="0.8" />
    </g>
  );
}

function GradienteParafuso({ id }: { id: string }) {
  return (
    <radialGradient id={id} cx="0.35" cy="0.35" r="0.7">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="0.5" stopColor="#b9c1cd" />
      <stop offset="1" stopColor="#5d6676" />
    </radialGradient>
  );
}

/* ------------------------------------------------------------------ */
/* Semáforo                                                            */
/* ------------------------------------------------------------------ */

const LUZES = [
  { cor: "vermelha", cy: 48, clara: "#ffd2c9", viva: "#ff3b2f", escura: "#8a0f08", apagada: ["#4a1712", "#1c0705"] },
  { cor: "amarela", cy: 96, clara: "#fff4c2", viva: "#ffc20e", escura: "#a86b00", apagada: ["#4a3a10", "#1a1405"] },
  { cor: "verde", cy: 144, clara: "#d6ffe6", viva: "#22e07a", escura: "#06733a", apagada: ["#0f3d26", "#04150c"] },
] as const;

export function Semaforo({ className = "", modo = "ciclo", base = false }: Props & { modo?: "ciclo" | "verde"; base?: boolean }) {
  const id = useIds();

  return (
    <svg
      viewBox={`0 0 130 ${base ? 336 : 320}`}
      aria-hidden="true"
      focusable="false"
      className={`${modo === "ciclo" ? "semaforo-ciclo" : "semaforo-verde"} ${className}`}
    >
      <defs>
        <GradientePoste id={id("poste")} />
        <linearGradient id={id("caixa")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a465e" />
          <stop offset="0.18" stopColor="#1b2436" />
          <stop offset="0.7" stopColor="#0b111d" />
          <stop offset="1" stopColor="#222c40" />
        </linearGradient>
        <linearGradient id={id("borda")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a8aa8" />
          <stop offset="1" stopColor="#1a2233" />
        </linearGradient>
        <linearGradient id={id("pala")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b475e" />
          <stop offset="1" stopColor="#05080f" />
        </linearGradient>
        <radialGradient id={id("vao")} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0.7" stopColor="#000" />
          <stop offset="1" stopColor="#2b3548" />
        </radialGradient>
        {LUZES.map((l) => (
          <g key={l.cor}>
            <radialGradient id={id(`acesa-${l.cor}`)} cx="0.4" cy="0.38" r="0.65">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.18" stopColor={l.clara} />
              <stop offset="0.55" stopColor={l.viva} />
              <stop offset="1" stopColor={l.escura} />
            </radialGradient>
            <radialGradient id={id(`apagada-${l.cor}`)} cx="0.4" cy="0.38" r="0.7">
              <stop offset="0" stopColor={l.apagada[0]} />
              <stop offset="1" stopColor={l.apagada[1]} />
            </radialGradient>
            <radialGradient id={id(`halo-${l.cor}`)} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={l.viva} stopOpacity="0.75" />
              <stop offset="0.45" stopColor={l.viva} stopOpacity="0.25" />
              <stop offset="1" stopColor={l.viva} stopOpacity="0" />
            </radialGradient>
          </g>
        ))}
      </defs>

      {/* Poste e braçadeira */}
      {base && (
        <g>
          <ellipse cx="65" cy="328" rx="44" ry="7" fill="#000" opacity="0.35" />
          <path d="M 35 326 L 42 306 L 88 306 L 95 326 Z" fill={`url(#${id("poste")})`} />
          <rect x="31" y="322" width="68" height="8" rx="3" fill="#1a2233" />
          <rect x="44" y="300" width="42" height="8" rx="3" fill={`url(#${id("poste")})`} />
        </g>
      )}
      <Poste id={id("poste")} x={65} y={186} altura={base ? 116 : 134} largura={16} />
      <rect x="50" y="176" width="30" height="14" rx="4" fill="#141b29" />

      {/* Caixa: lateral (profundidade) + frente */}
      <rect x="28" y="12" width="84" height="176" rx="20" fill="#05080f" />
      <rect x="22" y="8" width="84" height="176" rx="20" fill={`url(#${id("caixa")})`} stroke={`url(#${id("borda")})`} strokeWidth="2" />
      <path d="M 30 26 Q 30 14 42 13" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      <rect x="26" y="24" width="2" height="140" rx="1" fill="#ffffff" opacity="0.12" />

      {LUZES.map((l) => {
        const cx = 64;
        const acesaVisivel = modo === "verde" ? (l.cor === "verde" ? 1 : 0) : undefined;
        return (
          <g key={l.cor}>
            {/* vão da lente */}
            <circle cx={cx} cy={l.cy} r="25" fill={`url(#${id("vao")})`} />
            {/* lente apagada */}
            <circle cx={cx} cy={l.cy} r="20" fill={`url(#${id(`apagada-${l.cor}`)})`} />
            {/* luz acesa (halo + lente) */}
            <g className={`luz-${l.cor}`} style={{ opacity: acesaVisivel }}>
              <circle cx={cx} cy={l.cy} r="48" fill={`url(#${id(`halo-${l.cor}`)})`} />
              <circle cx={cx} cy={l.cy} r="20" fill={`url(#${id(`acesa-${l.cor}`)})`} />
              <circle cx={cx} cy={l.cy} r="14" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1" />
              <circle cx={cx} cy={l.cy} r="8" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />
            </g>
            {/* reflexo do vidro (sempre visível) */}
            <ellipse cx={cx - 7} cy={l.cy - 8} rx="8" ry="4.5" transform={`rotate(-35 ${cx - 7} ${l.cy - 8})`} fill="#ffffff" opacity="0.55" />
            <circle cx={cx + 8} cy={l.cy + 9} r="1.8" fill="#ffffff" opacity="0.35" />
            {/* pala (viseira) */}
            <path
              d={`M ${cx - 28} ${l.cy - 6} Q ${cx} ${l.cy - 44} ${cx + 28} ${l.cy - 6} L ${cx + 24} ${l.cy - 3} Q ${cx} ${l.cy - 34} ${cx - 24} ${l.cy - 3} Z`}
              fill={`url(#${id("pala")})`}
            />
            <path d={`M ${cx - 24} ${l.cy - 10} Q ${cx - 12} ${l.cy - 34} ${cx + 4} ${l.cy - 34}`} fill="none" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.2" />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Placas                                                              */
/* ------------------------------------------------------------------ */

function octogono(cx: number, cy: number, r: number) {
  return Array.from({ length: 8 }, (_, i) => {
    const a = ((22.5 + i * 45) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

function losango(cx: number, cy: number, r: number) {
  return `M ${cx} ${cy - r} L ${cx + r} ${cy} L ${cx} ${cy + r} L ${cx - r} ${cy} Z`;
}

type PlacaProps = Props & { poste?: number };

export function PlacaPare({ className = "", poste = 0 }: PlacaProps) {
  const id = useIds();
  const c = 60;

  return (
    <svg viewBox={`0 0 124 ${124 + poste}`} aria-hidden="true" focusable="false" className={`placa ${className}`}>
      <defs>
        <GradientePoste id={id("poste")} />
        <GradienteAro id={id("aro")} />
        <GradienteBrilho id={id("brilho")} />
        <GradienteParafuso id={id("parafuso")} />
        <linearGradient id={id("face")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0463c" />
          <stop offset="0.5" stopColor="#c8211b" />
          <stop offset="1" stopColor="#8a130e" />
        </linearGradient>
        <clipPath id={id("recorte")}>
          <polygon points={octogono(c, c, 50)} />
        </clipPath>
      </defs>

      {poste > 0 && <Poste id={id("poste")} x={c} y={100} altura={poste + 24} />}
      {/* espessura da chapa */}
      <polygon points={octogono(c + 3, c + 4, 57)} fill="#4d0907" />
      <polygon points={octogono(c, c, 57)} fill={`url(#${id("aro")})`} />
      <polygon points={octogono(c, c, 52)} fill={`url(#${id("face")})`} />
      <polygon points={octogono(c, c, 46)} fill="none" stroke="#ffffff" strokeWidth="3" />
      <text x={c + 1.2} y={c + 10.5} textAnchor="middle" fontFamily={FONTE} fontWeight="800" fontSize="27" fill="#000" opacity="0.3">
        PARE
      </text>
      <text x={c} y={c + 9} textAnchor="middle" fontFamily={FONTE} fontWeight="800" fontSize="27" fill="#ffffff">
        PARE
      </text>
      <g clipPath={`url(#${id("recorte")})`}>
        <rect x="0" y="0" width="124" height="124" fill={`url(#${id("brilho")})`} />
      </g>
      <Parafuso cx={c} cy={c - 40} id={id("parafuso")} />
      <Parafuso cx={c} cy={c + 40} id={id("parafuso")} />
    </svg>
  );
}

export function PlacaVelocidade({ className = "", valor = "40", poste = 0 }: PlacaProps & { valor?: string }) {
  const id = useIds();
  const c = 60;

  return (
    <svg viewBox={`0 0 124 ${124 + poste}`} aria-hidden="true" focusable="false" className={`placa ${className}`}>
      <defs>
        <GradientePoste id={id("poste")} />
        <GradienteAro id={id("aro")} />
        <GradienteBrilho id={id("brilho")} />
        <GradienteParafuso id={id("parafuso")} />
        <radialGradient id={id("face")} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dee7" />
        </radialGradient>
        <linearGradient id={id("anel")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0463c" />
          <stop offset="0.55" stopColor="#c8211b" />
          <stop offset="1" stopColor="#8a130e" />
        </linearGradient>
        <clipPath id={id("recorte")}>
          <circle cx={c} cy={c} r="52" />
        </clipPath>
      </defs>

      {poste > 0 && <Poste id={id("poste")} x={c} y={100} altura={poste + 24} />}
      <circle cx={c + 3} cy={c + 4} r="57" fill="#3a404c" />
      <circle cx={c} cy={c} r="57" fill={`url(#${id("aro")})`} />
      <circle cx={c} cy={c} r="52" fill={`url(#${id("face")})`} />
      <circle cx={c} cy={c} r="45" fill="none" stroke={`url(#${id("anel")})`} strokeWidth="12" />
      <text x={c + 1} y={c + 3} textAnchor="middle" dominantBaseline="middle" fontFamily={FONTE} fontWeight="800" fontSize="36" fill="#000" opacity="0.18">
        {valor}
      </text>
      <text x={c} y={c + 1.5} textAnchor="middle" dominantBaseline="middle" fontFamily={FONTE} fontWeight="800" fontSize="36" fill="#0d1b33">
        {valor}
      </text>
      <text x={c} y={c + 24} textAnchor="middle" fontFamily={FONTE} fontWeight="700" fontSize="9" fill="#0d1b33">
        km/h
      </text>
      <g clipPath={`url(#${id("recorte")})`}>
        <rect x="0" y="0" width="124" height="124" fill={`url(#${id("brilho")})`} />
      </g>
      <Parafuso cx={c} cy={c - 33} id={id("parafuso")} />
    </svg>
  );
}

/** Placa de advertência (losango amarelo) com um símbolo de texto. */
export function PlacaAtencao({ className = "", simbolo = "!", poste = 0 }: PlacaProps & { simbolo?: string }) {
  const id = useIds();
  const c = 62;

  return (
    <svg viewBox={`0 0 128 ${128 + poste}`} aria-hidden="true" focusable="false" className={`placa ${className}`}>
      <defs>
        <GradientePoste id={id("poste")} />
        <GradienteAro id={id("aro")} />
        <GradienteBrilho id={id("brilho")} />
        <GradienteParafuso id={id("parafuso")} />
        <linearGradient id={id("face")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset="0.5" stopColor="#ffc20e" />
          <stop offset="1" stopColor="#d99a00" />
        </linearGradient>
        <clipPath id={id("recorte")}>
          <path d={losango(c, c, 54)} />
        </clipPath>
      </defs>

      {poste > 0 && <Poste id={id("poste")} x={c} y={108} altura={poste + 20} />}
      <path d={losango(c + 3, c + 4, 60)} fill="#5c4300" strokeLinejoin="round" stroke="#5c4300" strokeWidth="6" />
      <path d={losango(c, c, 60)} fill={`url(#${id("aro")})`} strokeLinejoin="round" stroke={`url(#${id("aro")})`} strokeWidth="6" />
      <path d={losango(c, c, 55)} fill="#0d1b33" strokeLinejoin="round" stroke="#0d1b33" strokeWidth="4" />
      <path d={losango(c, c, 49)} fill={`url(#${id("face")})`} strokeLinejoin="round" stroke={`url(#${id("face")})`} strokeWidth="4" />
      <text x={c + 1.2} y={c + 3.2} textAnchor="middle" dominantBaseline="middle" fontFamily={FONTE} fontWeight="800" fontSize="42" fill="#000" opacity="0.18">
        {simbolo}
      </text>
      <text x={c} y={c + 2} textAnchor="middle" dominantBaseline="middle" fontFamily={FONTE} fontWeight="800" fontSize="42" fill="#0d1b33">
        {simbolo}
      </text>
      <g clipPath={`url(#${id("recorte")})`}>
        <rect x="0" y="0" width="128" height="128" fill={`url(#${id("brilho")})`} />
      </g>
      <Parafuso cx={c} cy={c - 38} id={id("parafuso")} />
      <Parafuso cx={c} cy={c + 38} id={id("parafuso")} />
    </svg>
  );
}

/** Placa "proibido trânsito de pedestres": o "deixe de andar a pé". */
export function PlacaProibidoPedestre({ className = "", poste = 0 }: PlacaProps) {
  const id = useIds();
  const c = 60;

  return (
    <svg viewBox={`0 0 124 ${124 + poste}`} aria-hidden="true" focusable="false" className={`placa ${className}`}>
      <defs>
        <GradientePoste id={id("poste")} />
        <GradienteAro id={id("aro")} />
        <GradienteBrilho id={id("brilho")} />
        <GradienteParafuso id={id("parafuso")} />
        <radialGradient id={id("face")} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dee7" />
        </radialGradient>
        <linearGradient id={id("anel")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0463c" />
          <stop offset="0.55" stopColor="#c8211b" />
          <stop offset="1" stopColor="#8a130e" />
        </linearGradient>
        <clipPath id={id("recorte")}>
          <circle cx={c} cy={c} r="52" />
        </clipPath>
      </defs>

      {poste > 0 && <Poste id={id("poste")} x={c} y={100} altura={poste + 24} />}
      <circle cx={c + 3} cy={c + 4} r="57" fill="#3a404c" />
      <circle cx={c} cy={c} r="57" fill={`url(#${id("aro")})`} />
      <circle cx={c} cy={c} r="52" fill={`url(#${id("face")})`} />
      {/* pedestre andando */}
      <g fill="#0d1b33" stroke="#0d1b33" strokeLinecap="round" strokeLinejoin="round">
        <circle cx={c + 2} cy={c - 26} r="6.5" stroke="none" />
        <path d={`M ${c + 1} ${c - 17} L ${c - 3} ${c + 4}`} strokeWidth="9" fill="none" />
        <path d={`M ${c - 3} ${c + 4} L ${c - 12} ${c + 18} L ${c - 15} ${c + 30}`} strokeWidth="6.5" fill="none" />
        <path d={`M ${c - 3} ${c + 4} L ${c + 7} ${c + 16} L ${c + 14} ${c + 29}`} strokeWidth="6.5" fill="none" />
        <path d={`M ${c} ${c - 13} L ${c - 11} ${c - 2} L ${c - 16} ${c + 8}`} strokeWidth="5" fill="none" />
        <path d={`M ${c} ${c - 13} L ${c + 10} ${c - 4} L ${c + 17} ${c + 4}`} strokeWidth="5" fill="none" />
      </g>
      {/* anel e tarja de proibição */}
      <circle cx={c} cy={c} r="45" fill="none" stroke={`url(#${id("anel")})`} strokeWidth="12" />
      <path d={`M ${c - 31} ${c - 31} L ${c + 31} ${c + 31}`} stroke={`url(#${id("anel")})`} strokeWidth="11" />
      <g clipPath={`url(#${id("recorte")})`}>
        <rect x="0" y="0" width="124" height="124" fill={`url(#${id("brilho")})`} />
      </g>
      <Parafuso cx={c} cy={c - 33} id={id("parafuso")} />
    </svg>
  );
}

/**
 * Carteirinha de habilitação ilustrada (genérica, sem imitar o documento
 * oficial: sem brasão, sem textos oficiais e sem dados de ninguém).
 */
export function CartaoCnh({ className = "", categoria = "AB" }: Props & { categoria?: string }) {
  const id = useIds();

  return (
    <svg viewBox="0 0 232 152" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id={id("cartao")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2fbf4" />
          <stop offset="0.55" stopColor="#d3efdb" />
          <stop offset="1" stopColor="#a9dcb8" />
        </linearGradient>
        <linearGradient id={id("faixa")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b3a8c" />
          <stop offset="1" stopColor="#0e4aa8" />
        </linearGradient>
        <GradienteBrilho id={id("brilho")} />
        <clipPath id={id("recorte")}>
          <rect x="6" y="6" width="220" height="140" rx="12" />
        </clipPath>
      </defs>

      {/* espessura e sombra */}
      <rect x="9" y="10" width="220" height="140" rx="12" fill="#0d1b33" opacity="0.35" />
      <rect x="6" y="6" width="220" height="140" rx="12" fill={`url(#${id("cartao")})`} stroke="#ffffff" strokeWidth="1.5" />
      <g clipPath={`url(#${id("recorte")})`}>
        {/* faixa superior */}
        <rect x="6" y="6" width="220" height="30" fill={`url(#${id("faixa")})`} />
        <text x="20" y="27" fontFamily={FONTE} fontWeight="800" fontSize="15" fill="#ffffff" letterSpacing="1">
          CNH
        </text>
        <text x="66" y="26" fontFamily={FONTE} fontWeight="600" fontSize="8" fill="#ffffff" opacity="0.85" letterSpacing="0.6">
          HABILITAÇÃO
        </text>
        <rect x="186" y="14" width="30" height="14" rx="4" fill="#ffc20e" />
        <text x="201" y="24.5" textAnchor="middle" fontFamily={FONTE} fontWeight="800" fontSize="9" fill="#0d1b33">
          {categoria}
        </text>
        {/* foto 3x4 com silhueta */}
        <rect x="18" y="46" width="52" height="66" rx="5" fill="#ffffff" stroke="#9cc9a9" />
        <circle cx="44" cy="70" r="11" fill="#22314d" />
        <path d="M 24 112 C 24 92 34 85 44 85 C 54 85 64 92 64 112 Z" fill="#22314d" />
        {/* linhas de dados (genéricas) */}
        {[50, 64, 78, 92].map((y, i) => (
          <g key={y}>
            <rect x="82" y={y} width="34" height="4" rx="2" fill="#5f8f70" opacity="0.6" />
            <rect x="82" y={y + 6} width={[118, 92, 104, 76][i]} height="5" rx="2.5" fill="#22314d" opacity="0.7" />
          </g>
        ))}
        {/* assinatura */}
        <path d="M 84 126 C 92 116 98 132 106 122 C 112 115 116 130 126 121 C 132 116 136 126 146 120" fill="none" stroke="#0b3a8c" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="18" y="120" width="52" height="4" rx="2" fill="#5f8f70" opacity="0.5" />
        {/* reflexo plástico */}
        <rect x="0" y="0" width="232" height="152" fill={`url(#${id("brilho")})`} />
      </g>
    </svg>
  );
}

/** Faixa central de pista (tracejado horizontal). */
export function FaixaCentral({ className = "" }: Props) {
  return <div aria-hidden="true" className={`faixa-central h-1.5 ${className}`} />;
}
