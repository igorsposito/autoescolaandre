"use client";

import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Pista sinuosa na lateral direita de duas seções seguidas (Como funciona e
 * Aprovados). Conforme a página rola, o carrinho desce pela pista, acende a
 * faixa central atrás dele e para na linha de chegada.
 *
 * Aparece em todas as telas: no celular é uma pista estreita colada na borda
 * direita (asfalto e carro em escala menor). O conteúdo das seções usa a classe
 * `com-pista` para abrir espaço para ela.
 * Desempenho: um único listener de scroll (passivo + requestAnimationFrame)
 * que só altera atributos de transform e stroke-dashoffset.
 */

const ESTRADA = 58; // largura do asfalto no desktop, em px
const ALTURA_CARRO_NA_TELA = 0.55; // o carro fica a ~55% da altura da janela

type Geometria = {
  largura: number;
  altura: number;
  d: string;
  dPista: string;
  fimX: number;
  fimY: number;
  estrada: number; // largura do asfalto nesta tela
  k: number; // escala do carro e dos detalhes (1 no desktop)
};

function montarGeometria(largura: number, altura: number): Geometria {
  const inicioY = -80;
  const fimY = altura - 170;
  const pequena = largura < 120; // celular/tablet: pista estreita
  const estrada = pequena ? Math.round(largura * 0.5) : ESTRADA;
  const k = estrada / ESTRADA;
  const xs = pequena ? [largura * 0.6, largura * 0.4] : [largura * 0.66, largura * 0.34];
  const trechos = Math.max(2, Math.round((fimY - inicioY) / 720));
  const passo = (fimY - inicioY) / trechos;

  let x = xs[0];
  let y = inicioY;
  let d = `M ${x} ${y}`;
  for (let i = 0; i < trechos; i++) {
    const nx = xs[(i + 1) % 2];
    const ny = y + passo;
    d += ` C ${x} ${y + passo * 0.5}, ${nx} ${ny - passo * 0.5}, ${nx} ${ny}`;
    x = nx;
    y = ny;
  }
  return { largura, altura, d, dPista: `${d} L ${x} ${altura + 40}`, fimX: x, fimY: y, estrada, k };
}

export function PistaRolagem({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const camadaRef = useRef<HTMLDivElement>(null);
  const caminhoRef = useRef<SVGPathElement>(null);
  const rastroRef = useRef<SVGPathElement>(null);
  const carroRef = useRef<SVGGElement>(null);
  const tabela = useRef<{ comprimento: number; ys: Float32Array; reduzido: boolean; k: number }>({
    comprimento: 0,
    ys: new Float32Array(0),
    reduzido: false,
    k: 1,
  });
  const [geo, setGeo] = useState<Geometria | null>(null);

  // Mede a camada da pista (largura/altura) sempre que o tamanho muda.
  useEffect(() => {
    const camada = camadaRef.current;
    if (!camada) return;
    const medir = () => {
      const { width, height } = camada.getBoundingClientRect();
      if (width > 0 && height > 0) setGeo(montarGeometria(Math.round(width), Math.round(height)));
      else setGeo(null);
    };
    const ro = new ResizeObserver(medir);
    ro.observe(camada);
    return () => ro.disconnect();
  }, []);

  const posicionar = useCallback(() => {
    const caminho = caminhoRef.current;
    const carro = carroRef.current;
    const rastro = rastroRef.current;
    const t = tabela.current;
    if (!caminho || !carro || !rastro || t.comprimento === 0) return;

    let comprimento = t.comprimento;
    if (!t.reduzido) {
      // Y desejado do carro dentro da pista, para ele ficar numa altura fixa da tela.
      const topo = wrapRef.current?.getBoundingClientRect().top ?? 0;
      const alvo = window.innerHeight * ALTURA_CARRO_NA_TELA - topo;
      const n = t.ys.length - 1;
      if (alvo <= t.ys[0]) comprimento = 0;
      else if (alvo >= t.ys[n]) comprimento = t.comprimento;
      else {
        let lo = 0;
        let hi = n;
        while (hi - lo > 1) {
          const meio = (lo + hi) >> 1;
          if (t.ys[meio] < alvo) lo = meio;
          else hi = meio;
        }
        const f = (alvo - t.ys[lo]) / (t.ys[hi] - t.ys[lo] || 1);
        comprimento = ((lo + f) / n) * t.comprimento;
      }
    }

    const p = caminho.getPointAtLength(comprimento);
    const a = caminho.getPointAtLength(Math.max(0, comprimento - 2));
    const b = caminho.getPointAtLength(Math.min(t.comprimento, comprimento + 2));
    const angulo = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90;

    carro.setAttribute(
      "transform",
      `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angulo.toFixed(1)}) scale(${t.k})`,
    );
    rastro.style.strokeDashoffset = String(t.comprimento - comprimento);
  }, []);

  // Recalcula a tabela (comprimento → y) quando a geometria muda.
  useLayoutEffect(() => {
    const caminho = caminhoRef.current;
    const wrap = wrapRef.current;
    if (!geo || !caminho || !wrap) return;

    const comprimento = caminho.getTotalLength();
    const amostras = 600;
    const ys = new Float32Array(amostras + 1);
    for (let i = 0; i <= amostras; i++) ys[i] = caminho.getPointAtLength((i / amostras) * comprimento).y;

    tabela.current = {
      comprimento,
      ys,
      reduzido: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      k: geo.k,
    };
    if (rastroRef.current) rastroRef.current.style.strokeDasharray = `${comprimento} ${comprimento}`;
    posicionar();
  }, [geo, posicionar]);

  useEffect(() => {
    let quadro = 0;
    const aoRolar = () => {
      if (quadro) return;
      quadro = requestAnimationFrame(() => {
        quadro = 0;
        posicionar();
      });
    };
    const aoRedimensionar = aoRolar;
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRedimensionar);
    window.addEventListener("load", aoRedimensionar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRedimensionar);
      window.removeEventListener("load", aoRedimensionar);
    };
  }, [posicionar]);

  return (
    <div ref={wrapRef} className="relative">
      {children}

      <div
        ref={camadaRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[52px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_120px,black_calc(100%-70px),transparent)] sm:w-[68px] lg:w-[150px] lg:overflow-visible xl:w-[190px] 2xl:right-[calc((100vw-80rem)/2-7rem)]"
      >
        {geo && (
          <svg width={geo.largura} height={geo.altura} viewBox={`0 0 ${geo.largura} ${geo.altura}`} className="block overflow-visible">
            <defs>
              <linearGradient id="farol" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff6d1" stopOpacity="0.7" />
                <stop offset="0.35" stopColor="#fff3c4" stopOpacity="0.28" />
                <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="carro-lataria" cx="0.38" cy="0.4" r="0.75">
                <stop offset="0" stopColor="#ff7a6b" />
                <stop offset="0.35" stopColor="#e0281e" />
                <stop offset="0.8" stopColor="#a5170f" />
                <stop offset="1" stopColor="#6e0d08" />
              </radialGradient>
              <linearGradient id="carro-teto" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#f2483d" />
                <stop offset="0.5" stopColor="#d3231a" />
                <stop offset="1" stopColor="#9a150e" />
              </linearGradient>
              <linearGradient id="carro-vidro" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7d9fd6" />
                <stop offset="0.45" stopColor="#1d3560" />
                <stop offset="1" stopColor="#070f1f" />
              </linearGradient>
              <radialGradient id="carro-farol" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="0.3" stopColor="#fff3c4" stopOpacity="0.8" />
                <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="carro-lanterna" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#ff8a7a" stopOpacity="1" />
                <stop offset="0.35" stopColor="#ff2d1f" stopOpacity="0.7" />
                <stop offset="1" stopColor="#ff2d1f" stopOpacity="0" />
              </radialGradient>
              <filter id="carro-sombra" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" />
              </filter>
              <linearGradient id="bandeira" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f0463c" />
                <stop offset="1" stopColor="#8a130e" />
              </linearGradient>
              <linearGradient id="mastro" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#5d6676" />
                <stop offset="0.4" stopColor="#e8ecf2" />
                <stop offset="1" stopColor="#3e4656" />
              </linearGradient>
              <pattern id="xadrez" width="12" height="12" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="#ffffff" />
                <rect width="6" height="6" fill="#0d1b33" />
                <rect x="6" y="6" width="6" height="6" fill="#0d1b33" />
              </pattern>
            </defs>

            {/* Sombra, acostamento (linhas de borda brancas) e asfalto */}
            {/* sombra suave em camadas (sem filtro, para não pesar na rolagem) */}
            <path d={geo.dPista} fill="none" stroke="#000" strokeOpacity="0.07" strokeWidth={geo.estrada + 34 * geo.k} />
            <path d={geo.dPista} fill="none" stroke="#000" strokeOpacity="0.1" strokeWidth={geo.estrada + 24 * geo.k} />
            <path d={geo.dPista} fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth={geo.estrada + 16 * geo.k} />
            {/* meio-fio branco com borda escura */}
            <path d={geo.dPista} fill="none" stroke="#9aa4b4" strokeWidth={geo.estrada + 11 * geo.k} />
            <path d={geo.dPista} fill="none" stroke="#f4f7fb" strokeWidth={geo.estrada + 8 * geo.k} />
            {/* asfalto com abaulamento: bordas mais escuras, centro mais claro */}
            <path d={geo.dPista} fill="none" stroke="#0c121f" strokeWidth={geo.estrada} />
            <path d={geo.dPista} fill="none" stroke="#151d2f" strokeWidth={geo.estrada - 8 * geo.k} />
            <path d={geo.dPista} fill="none" stroke="#1b2438" strokeWidth={geo.estrada - 20 * geo.k} />
            <path d={geo.dPista} fill="none" stroke="#212b42" strokeOpacity="0.8" strokeWidth={geo.estrada - 34 * geo.k} />
            {/* Faixa central tracejada (apagada) */}
            <path d={geo.dPista} fill="none" stroke="#ffc20e" strokeOpacity="0.35" strokeWidth={3 * Math.max(geo.k, 0.7)} strokeDasharray={`${16 * geo.k} ${14 * geo.k}`} />
            {/* Rastro aceso atrás do carro */}
            <path
              ref={rastroRef}
              d={geo.d}
              fill="none"
              stroke="#ffc20e"
              strokeWidth={4 * Math.max(geo.k, 0.7)}
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 6px rgba(255,194,14,0.9))" }}
            />
            {/* Caminho de referência (invisível) para posicionar o carro */}
            <path ref={caminhoRef} d={geo.d} fill="none" stroke="none" />

            {/* Linha de chegada */}
            <rect x={geo.fimX - geo.estrada / 2} y={geo.fimY - 8 * geo.k} width={geo.estrada} height={16 * geo.k} fill="url(#xadrez)" />
            <rect x={geo.fimX - geo.estrada / 2} y={geo.fimY + 8 * geo.k} width={geo.estrada} height="3" fill="#000" opacity="0.35" />
            {/* No celular a bandeira fica do lado esquerdo da pista (espelhada) para não sair da tela. */}
            <g
              transform={
                geo.k < 1
                  ? `translate(${geo.fimX - geo.estrada / 2 - 6} ${geo.fimY - 60 * geo.k}) scale(${-geo.k} ${geo.k})`
                  : `translate(${geo.fimX + ESTRADA / 2 + 12} ${geo.fimY - 60})`
              }
            >
              <ellipse cx="2" cy="68" rx="7" ry="2.5" fill="#000" opacity="0.3" />
              <rect x="0" y="0" width="4" height="68" rx="2" fill="url(#mastro)" />
              <circle cx="2" cy="0" r="3" fill="url(#mastro)" />
              <path d="M 4 3 C 14 0 20 8 34 5 L 32 21 C 20 24 14 16 4 20 Z" fill="url(#bandeira)" />
              <path d="M 4 3 C 14 0 20 8 34 5" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.2" />
            </g>

            {/* Carrinho (desenhado apontando para baixo, centrado em 0,0) */}
            <g ref={carroRef} transform={`translate(${geo.largura * 0.66} 0)`}>
              {/* facho dos faróis */}
              <path d="M -10 22 L 10 22 L 30 110 L -30 110 Z" fill="url(#farol)" />
              {/* sombra no asfalto */}
              <rect x="-15" y="-22" width="32" height="52" rx="10" fill="#000" opacity="0.55" filter="url(#carro-sombra)" />
              {/* rodas aparecendo nas laterais */}
              <rect x="-17" y="-17" width="5" height="10" rx="2" fill="#05070c" />
              <rect x="12" y="-17" width="5" height="10" rx="2" fill="#05070c" />
              <rect x="-17" y="9" width="5" height="10" rx="2" fill="#05070c" />
              <rect x="12" y="9" width="5" height="10" rx="2" fill="#05070c" />
              {/* lataria */}
              <path
                d="M -11 -24 C -14 -24 -14.5 -21 -14.5 -18 L -14.5 15 C -14.5 22 -11 25.5 -5 25.5 L 5 25.5 C 11 25.5 14.5 22 14.5 15 L 14.5 -18 C 14.5 -21 14 -24 11 -24 Z"
                fill="url(#carro-lataria)"
                stroke="#5a0a06"
                strokeWidth="0.8"
              />
              {/* retrovisores */}
              <ellipse cx="-16" cy="5" rx="2.6" ry="1.8" fill="#8e120d" />
              <ellipse cx="16" cy="5" rx="2.6" ry="1.8" fill="#8e120d" />
              {/* vidro traseiro, teto e para-brisa */}
              <path d="M -10.5 -12 L 10.5 -12 L 11.5 -18.5 Q 0 -20.5 -11.5 -18.5 Z" fill="url(#carro-vidro)" />
              <rect x="-10.5" y="-12" width="21" height="18" rx="3" fill="url(#carro-teto)" />
              <ellipse cx="-3.5" cy="-4" rx="4.5" ry="7" fill="#ffffff" opacity="0.22" />
              <path d="M -10.5 6 L 10.5 6 L 12.3 13.5 Q 0 16 -12.3 13.5 Z" fill="url(#carro-vidro)" />
              {/* reflexos nos vidros */}
              <path d="M -7 7.5 L -2 7.5 L -5 13.5 L -9.5 13 Z" fill="#ffffff" opacity="0.45" />
              <path d="M -8 -17.5 L -4 -17.8 L -5.5 -13 L -9 -13 Z" fill="#ffffff" opacity="0.3" />
              {/* vincos do capô e brilho lateral */}
              <path d="M -6 15.5 L -5 24" stroke="#000" strokeOpacity="0.25" strokeWidth="0.8" />
              <path d="M 6 15.5 L 5 24" stroke="#000" strokeOpacity="0.25" strokeWidth="0.8" />
              <path d="M -13.2 -17 L -13.2 14" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
              {/* faróis e lanternas acesos */}
              <circle cx="-8" cy="24" r="6" fill="url(#carro-farol)" />
              <circle cx="8" cy="24" r="6" fill="url(#carro-farol)" />
              <ellipse cx="-8" cy="23.6" rx="3" ry="1.5" fill="#ffffff" />
              <ellipse cx="8" cy="23.6" rx="3" ry="1.5" fill="#ffffff" />
              <circle cx="-8.5" cy="-24" r="5" fill="url(#carro-lanterna)" />
              <circle cx="8.5" cy="-24" r="5" fill="url(#carro-lanterna)" />
              <rect x="-11" y="-24.6" width="5" height="1.8" rx="0.9" fill="#ff3b2f" />
              <rect x="6" y="-24.6" width="5" height="1.8" rx="0.9" fill="#ff3b2f" />
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}
