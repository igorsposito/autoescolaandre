import { MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/icones";
import { Acordeao } from "@/components/Acordeao";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal } from "@/components/Reveal";
import { PlacaAtencao } from "@/components/Sinalizacao";
import { perguntas } from "@/lib/faq";
import { mensagens, whatsappLink } from "@/lib/site";

export function Duvidas() {
  return (
    <section id="duvidas" className="tema-escuro relative isolate overflow-hidden bg-azul py-20 text-white sm:py-24 lg:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h2 className="titulo-secao">
            Dúvidas <span className="grifo">frequentes</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/80">
            Não achou a sua pergunta aqui? Manda no WhatsApp que a gente responde.
          </p>
          <a href={whatsappLink(mensagens.padrao)} target="_blank" rel="noopener noreferrer" className="btn btn-primario mt-8">
            <WhatsAppIcon size={20} />
            Tirar uma dúvida
          </a>

          <div className="relative mt-32 hidden max-w-sm lg:block">
            {/* Placa antes da foto no DOM: sai de trás dela, com o poste escondido. */}
            <PlacaAtencao simbolo="?" poste={60} className="absolute -top-[5.6rem] right-8 h-40 w-auto drop-shadow-[0_15px_20px_rgba(0,0,0,0.35)]" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_30px_50px_-25px_rgba(0,0,0,0.6)]">
              {/* TODO: foto do atendimento/recepção. Trocar por:
                  <Image src="/imagens/equipe/atendimento.jpg" alt="Atendimento na recepção da Autoescola André" fill sizes="384px" className="object-cover" /> */}
              <PhotoPlaceholder tom="claro" icone={MessageCircle} legenda="Atendimento na recepção" />
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
          <Acordeao itens={perguntas} />
        </Reveal>
      </div>
    </section>
  );
}
