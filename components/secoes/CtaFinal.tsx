import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icones";
import { CarrinhosPista } from "@/components/CarrinhosPista";
import { Reveal } from "@/components/Reveal";
import { Semaforo } from "@/components/Sinalizacao";
import { site, whatsappLink } from "@/lib/site";

export function CtaFinal() {
  return (
    <section aria-labelledby="cta-final-titulo" className="tema-escuro relative isolate overflow-hidden bg-azul pt-20 text-white sm:pt-28">
      <div aria-hidden="true" className="absolute -top-40 -right-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(14,74,168,0.9),transparent_65%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-3 overflow-hidden text-amarelo/80">
        <div className="faixa-pedestre h-full w-full" />
      </div>

      <Reveal className="container-site grid items-end gap-10 pb-20 sm:pb-24 lg:grid-cols-[1fr_auto_auto] lg:gap-14">
        <div className="max-w-3xl">
          <h2 id="cta-final-titulo" className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Sinal verde para a sua CNH. <span className="grifo">Chama no WhatsApp.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Conta o que você precisa e a gente explica como fica o seu caso. Atendimento de segunda a sexta até 20h e sábado até 12h.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primario px-8 text-base">
            <WhatsAppIcon size={20} />
            Falar no WhatsApp
          </a>
          <a href={`tel:${site.telefone.e164}`} className="btn btn-contorno-claro text-base hover:border-white">
            <Phone size={18} aria-hidden="true" />
            Ligar {site.telefone.exibicao}
          </a>
        </div>

        <Semaforo modo="verde" className="-mb-20 hidden h-72 w-auto self-end drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)] sm:-mb-24 lg:block" />
      </Reveal>

      {/* Pista horizontal no pé da seção, que leva ao rodapé, com carrinhos passando */}
      <div aria-hidden="true" className="relative h-20 border-t-4 border-b-4 border-t-[#f4f7fb] border-b-[#9aa4b4] bg-gradient-to-b from-[#0c121f] via-[#1d2740] to-[#0c121f] shadow-[0_-10px_25px_-10px_rgba(0,0,0,0.5)]">
        <div className="faixa-central absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 text-amarelo/90 drop-shadow-[0_0_6px_rgba(255,194,14,0.6)]" />
        <CarrinhosPista />
      </div>
    </section>
  );
}
