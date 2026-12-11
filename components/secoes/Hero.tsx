// MODELOHERO2: hero em carrossel com as 3 artes 3D (public/imagens/hero/hero-01..03.webp),
// cada uma com título, texto e botão próprios (components/HeroCarrossel.tsx).
// Em teste. Para voltar ao modelo anterior, veja modelos/MODELOHERO1-AUTOESCOLA-ANDRE.tsx.
import { HeroCarrossel } from "@/components/HeroCarrossel";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-[#f4f7fc] pt-29 text-azul-escuro lg:pt-33">
      <HeroCarrossel />

      {/* Pista no pé do hero: separa do fundo branco da faixa de números. */}
      <div aria-hidden="true" className="relative h-10 overflow-hidden border-t-4 border-b-4 border-t-[#f4f7fb] border-b-[#9aa4b4] bg-gradient-to-b from-[#0c121f] via-[#1d2740] to-[#0c121f]">
        <div className="faixa-central hero-pista absolute top-1/2 left-0 h-1 w-[calc(100%+64px)] -translate-y-1/2 text-amarelo/90 drop-shadow-[0_0_6px_rgba(255,194,14,0.6)]" />
      </div>
    </section>
  );
}
