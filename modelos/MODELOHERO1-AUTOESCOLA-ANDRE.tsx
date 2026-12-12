// MODELOHERO1-AUTOESCOLA-ANDRE: hero original (foto com semáforo inclinado, carteirinhas CNH flutuando e selo "Carro e moto").
// Salvo em 11/12/2026 antes de testar o hero em carrossel.
// Para voltar: (1) copie este arquivo para components/secoes/Hero.tsx, substituindo o atual;
// (2) em app/page.tsx troque <Header solidoSempre /> por <Header /> (header volta a ser transparente no topo).
// O carrossel (components/HeroCarrossel.tsx e public/imagens/hero/hero-0*.webp) pode ficar ou ser apagado.
// (3) o header ficou mais alto e ganhou a faixa de cima (WhatsApp + horário): aumente o pt do <section> deste hero em ~4rem (ex.: pt-28 -> pt-44, lg:pt-40 -> lg:pt-52).
// O CSS usado (anima-topo, anima-flutuar, semáforo, faixa-pedestre) continua em app/globals.css.

import { ArrowRight, Car, Clock, MapPin, Motorbike, UserRound } from "lucide-react";
import type { CSSProperties } from "react";
import { WhatsAppIcon } from "@/components/icones";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { CartaoCnh, Semaforo } from "@/components/Sinalizacao";
import { enderecoCompleto, whatsappLink } from "@/lib/site";

const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="inicio" className="tema-escuro relative isolate overflow-hidden bg-azul pt-28 pb-24 text-white sm:pt-32 lg:pt-40 lg:pb-32">
      {/* Fundo: brilhos suaves */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -right-40 top-10 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(7,31,77,0.75),transparent_65%)]" />
        <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(14,74,168,0.9),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-azul-escuro/40 to-transparent" />
      </div>

      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 className="anima-topo font-display text-[2.6rem] leading-[1.04] font-extrabold tracking-tight sm:text-6xl lg:text-[4.4rem]">
            Tire sua CNH de carro ou moto <span className="grifo whitespace-nowrap">em Ipatinga</span>
          </h1>

          <p className="anima-topo mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl" style={atraso(120)}>
            Aulas teóricas e práticas para as categorias A e B, adição de categoria e renovação. Fale direto com a
            gente pelo WhatsApp e tire suas dúvidas antes de começar.
          </p>

          <div className="anima-topo mt-9 flex flex-col gap-3 sm:flex-row" style={atraso(220)}>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primario text-base">
              <WhatsAppIcon size={20} />
              Falar no WhatsApp
            </a>
            <a href="#categorias" className="btn btn-contorno-claro text-base hover:border-white">
              Ver categorias
              <ArrowRight size={18} className="seta" aria-hidden="true" />
            </a>
          </div>

          <ul className="anima-topo mt-10 flex flex-col gap-3 text-sm text-white/80 sm:flex-row sm:gap-8" style={atraso(320)}>
            <li className="flex items-center gap-2">
              <MapPin size={17} className="text-amarelo" aria-hidden="true" />
              {enderecoCompleto}
            </li>
            <li className="flex items-center gap-2">
              <Clock size={17} className="text-amarelo" aria-hidden="true" />
              Seg a sex até 20h · Sáb até 12h
            </li>
          </ul>
        </div>

        <div className="anima-topo-lado relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" style={atraso(200)}>
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-amarelo sm:translate-x-5 sm:translate-y-5" />
          {/* Semáforo antes da foto no DOM: sai de trás dela, com o poste escondido. */}
          <Semaforo className="absolute -top-28 -left-6 hidden h-56 w-auto origin-bottom -rotate-[14deg] drop-shadow-[0_20px_25px_rgba(0,0,0,0.45)] lg:block" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
            {/* TODO: foto de aluno aprovado sorrindo com a chave do carro na mão (com autorização).
                Ideal: foto em PNG recortada (sem fundo). Trocar por:
                <Image src="/imagens/hero/aluno-chave.png" alt="Aluno aprovado da Autoescola André com a chave do carro na mão" fill preload sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" /> */}
            <PhotoPlaceholder tom="claro" icone={UserRound} legenda="Foto recortada: aluno aprovado sorrindo com a chave do carro na mão" />
          </div>

          {/* Carteirinhas flutuando */}
          <div aria-hidden="true" className="absolute -top-8 -right-3 w-32 rotate-[9deg] sm:-right-10 sm:w-44">
            <div className="anima-flutuar drop-shadow-[0_18px_22px_rgba(0,0,0,0.4)]">
              <CartaoCnh categoria="AB" className="h-auto w-full" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute right-6 -bottom-12 hidden w-32 -rotate-[11deg] sm:block">
            <div className="anima-flutuar drop-shadow-[0_18px_22px_rgba(0,0,0,0.4)] [animation-delay:-2.5s]">
              <CartaoCnh categoria="B" className="h-auto w-full" />
            </div>
          </div>

          <div className="anima-flutuar absolute -bottom-6 -left-3 sm:-left-8">
            <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-azul-escuro shadow-[0_20px_40px_-20px_rgba(7,31,77,0.6)]">
              <span className="flex -space-x-2" aria-hidden="true">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-azul text-white ring-2 ring-white">
                  <Car size={18} />
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-vermelho text-white ring-2 ring-white">
                  <Motorbike size={18} />
                </span>
              </span>
              <span className="leading-tight">
                <strong className="block font-display text-base">Carro e moto</strong>
                <span className="text-sm text-tinta/70">Categorias A e B</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa de pedestre na base do hero */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3 overflow-hidden text-white/15">
        <div className="faixa-pedestre anima-faixa h-full w-[calc(100%+80px)] [animation-duration:6s]" />
      </div>
    </section>
  );
}
