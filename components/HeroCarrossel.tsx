"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icones";
import { enderecoCompleto, mensagens, whatsappLink } from "@/lib/site";

type Slide = {
  src: string;
  alt: string;
  posicao: string;
  titulo: ReactNode;
  texto: string;
  cta: string;
  mensagem: string;
};

const slides: Slide[] = [
  {
    src: "/imagens/hero/hero-01.webp",
    alt: "Carro azul e branco cercado de placas de trânsito, semáforo e cavaletes de obra",
    // Zoom leve ancorado à direita: tira a logo do canto esquerdo da arte de baixo do título.
    posicao: "origin-right scale-[1.12] object-[100%_50%] lg:scale-[1.22] lg:object-[85%_50%]",
    titulo: (
      <>
        Tire sua CNH de carro ou moto <span className="grifo whitespace-nowrap">em Ipatinga</span>
      </>
    ),
    texto:
      "Aulas teóricas e práticas para as categorias A e B, adição de categoria e renovação. Fale direto com a gente pelo WhatsApp e tire suas dúvidas antes de começar.",
    cta: "Falar no WhatsApp",
    mensagem: mensagens.padrao,
  },
  {
    src: "/imagens/hero/hero-02.webp",
    alt: "Moto esportiva vermelha em uma pista com cones e faixa de pedestre",
    posicao: "object-[60%_50%] lg:object-[50%_50%]",
    titulo: (
      <>
        Aprenda a pilotar moto <span className="grifo whitespace-nowrap">com segurança</span>
      </>
    ),
    texto:
      "Aulas práticas de moto com instrutor, do primeiro contato com a moto até as manobras cobradas no exame. Quer carro e moto? Dá para tirar as duas categorias juntas.",
    cta: "Quero a CNH de moto",
    mensagem: mensagens.categoriaA,
  },
  {
    src: "/imagens/hero/hero-03.webp",
    alt: "Carteira de habilitação com chave de carro, placas de trânsito e semáforo",
    posicao: "object-[100%_50%] lg:object-[100%_50%]",
    titulo: (
      <>
        Já tem CNH? Adicione categoria ou <span className="grifo whitespace-nowrap">renove</span>
      </>
    ),
    texto:
      "Adição de categoria para quem já é habilitado e orientação para renovar a sua CNH. Pergunte no WhatsApp quais documentos separar.",
    cta: "Falar sobre minha CNH",
    mensagem: mensagens.adicao,
  },
];

const INTERVALO = 8000;
const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as CSSProperties;

export function HeroCarrossel() {
  const [ativo, setAtivo] = useState(0);
  const [segurando, setSegurando] = useState(false);
  const [movimentoReduzido, setMovimentoReduzido] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setMovimentoReduzido(mq.matches);
    atualizar();
    mq.addEventListener("change", atualizar);
    return () => mq.removeEventListener("change", atualizar);
  }, []);

  const rodando = !segurando && !movimentoReduzido;

  // Reinicia a contagem a cada troca (automática ou pelas setas) e ao soltar o clique.
  useEffect(() => {
    if (!rodando) return;
    const t = window.setTimeout(() => setAtivo((i) => (i + 1) % slides.length), INTERVALO);
    return () => window.clearTimeout(t);
  }, [ativo, rodando]);

  const ir = (passo: number) => setAtivo((i) => (i + passo + slides.length) % slides.length);
  const soltar = () => setSegurando(false);

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques da Autoescola André"
      className="relative flex flex-col lg:block lg:min-h-[clamp(36rem,calc(100svh-4.5rem),46rem)]"
    >
      {/* Imagens + setas. No celular a imagem vem primeiro, com sombra embaixo, e o texto sobe por cima dela;
          no desktop cobre o hero e a imagem ocupa a direita. */}
      <div className="relative order-1 lg:pointer-events-none lg:absolute lg:inset-0">
        {/* Clicar e segurar na imagem pausa; soltar continua. */}
        <div
          className="anima-topo relative aspect-[4/3] w-full touch-pan-y sm:aspect-[16/9] select-none [-webkit-touch-callout:none] lg:pointer-events-auto lg:absolute lg:inset-y-0 lg:right-0 lg:left-[36%] lg:aspect-auto lg:w-auto lg:[mask-image:linear-gradient(to_right,transparent,transparent_14%,black_45%)] xl:left-[28%]"
          onPointerDown={() => setSegurando(true)}
          onPointerUp={soltar}
          onPointerCancel={soltar}
          onPointerLeave={soltar}
          onContextMenu={(e) => e.preventDefault()}
        >
          {slides.map((s, i) => (
            <div
              key={s.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${slides.length}`}
              aria-hidden={i !== ativo}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-out ${
                i === ativo ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                draggable={false}
                preload={i === 0}
                sizes="(min-width: 1024px) 72vw, 100vw"
                className={`object-cover ${s.posicao} ${i === ativo ? "hero-zoom" : ""}`}
              />
            </div>
          ))}
          {/* Sombra embaixo da imagem (só celular/tablet): o texto entra por cima dela. */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#f4f7fc] via-[#f4f7fc]/70 to-transparent lg:hidden" />
        </div>

        <button type="button" onClick={() => ir(-1)} aria-label="Imagem anterior" className="hero-seta top-[38%] left-2 sm:left-4 lg:top-1/2 lg:left-3">
          <ChevronLeft size={24} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => ir(1)} aria-label="Próxima imagem" className="hero-seta top-[38%] right-2 sm:right-4 lg:top-1/2 lg:right-5">
          <ChevronRight size={24} aria-hidden="true" />
        </button>
      </div>

      {/* Textos: os três ficam empilhados na mesma célula (altura fixa, sem pulo) e só o ativo aparece. */}
      <div className="container-site relative z-10 order-2 -mt-20 flex items-center pb-12 sm:-mt-32 sm:pb-16 lg:pointer-events-none lg:mt-0 lg:min-h-[inherit] lg:py-16">
        <div className="max-w-xl lg:pointer-events-auto lg:ml-6 lg:max-w-[25rem] xl:max-w-[34rem] 2xl:ml-0">
          <div className="anima-topo grid">
            {slides.map((s, i) => {
              const visivel = i === ativo;
              const Titulo = i === 0 ? "h1" : "p";
              return (
                <div
                  key={s.src}
                  aria-hidden={!visivel}
                  inert={!visivel}
                  className={`[grid-area:1/1] transition-[opacity,translate] duration-700 ease-out ${
                    visivel ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <Titulo className="font-display text-[2.6rem] leading-[1.04] font-extrabold tracking-tight text-azul sm:text-6xl lg:text-[3.4rem] xl:text-[4rem]">
                    {s.titulo}
                  </Titulo>
                  <p className="mt-6 text-lg leading-relaxed text-tinta/80 sm:text-xl">{s.texto}</p>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <a href={whatsappLink(s.mensagem)} target="_blank" rel="noopener noreferrer" className="btn btn-primario text-base">
                      <WhatsAppIcon size={20} />
                      {s.cta}
                    </a>
                    <a href="#categorias" className="btn btn-contorno-escuro bg-white/70 text-base hover:border-azul">
                      Ver categorias
                      <ArrowRight size={18} className="seta" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <ul className="anima-topo mt-10 flex flex-col gap-3 text-sm text-tinta/80 sm:flex-row sm:flex-wrap sm:gap-x-8" style={atraso(320)}>
            <li className="flex items-center gap-2">
              <MapPin size={17} className="text-vermelho" aria-hidden="true" />
              {enderecoCompleto}
            </li>
            <li className="flex items-center gap-2">
              <Clock size={17} className="text-vermelho" aria-hidden="true" />
              Seg a sex até 20h · Sáb até 12h
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
