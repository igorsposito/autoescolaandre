import Image from "next/image";
import { BookOpen, Clock, MapPin, Motorbike } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icones";
import { Reveal, RevealItem, RevealList } from "@/components/Reveal";
import { PlacaPare } from "@/components/Sinalizacao";
import { site } from "@/lib/site";

const motivos = [
  {
    icone: <BookOpen size={22} />,
    titulo: "Teoria e prática no mesmo lugar",
    texto: "As aulas teóricas e as práticas ficam com a mesma equipe. Você não precisa correr de um endereço para outro.",
  },
  {
    icone: <Motorbike size={22} />,
    titulo: "Carro e moto",
    texto: "Categorias A e B, separadas ou juntas. Quem quer as duas resolve tudo aqui.",
  },
  {
    icone: <Clock size={22} />,
    titulo: "Aberto até 20h",
    texto: "De segunda a sexta, das 07h às 20h, e sábado de manhã. Dá para encaixar depois do trabalho ou da aula.",
  },
  {
    icone: <MapPin size={22} />,
    titulo: `No ${site.endereco.bairro}, na ${site.endereco.logradouroCurto}`,
    texto: `Fácil de chegar e perto de você: atendemos alunos de toda ${site.cidade}, incluindo ${site.bairros.join(" e ")}.`,
  },
  {
    icone: <WhatsAppIcon size={22} />,
    titulo: "Resposta direta no WhatsApp",
    texto: "Documentos, horários, valores: pergunte por mensagem e fale com quem cuida do seu processo.",
  },
  {
    icone: <InstagramIcon size={22} />,
    titulo: "Instagram ativo",
    texto: `${site.instagram.seguidores} pessoas acompanham dicas de trânsito e as aprovações dos alunos.`,
  },
];

export function PorQue() {
  return (
    <section id="por-que" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="titulo-secao text-azul">
              Por que a <span className="grifo">Autoescola André</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="relative mt-28">
            {/* PARE antes da foto no DOM: sai de trás dela, com o poste escondido. */}
            <PlacaPare poste={70} className="absolute -top-[5.5rem] left-10 h-44 w-auto drop-shadow-[0_15px_20px_rgba(7,31,77,0.3)]" />
            <div className="group relative mr-10 aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-35px_rgba(7,31,77,0.55)] sm:mr-16">
              <Image
                src="/imagens/equipe/equipe-completa.webp"
                alt="Equipe da Autoescola André, de uniforme azul, reunida na sede"
                fill
                sizes="(min-width: 1024px) 35vw, 90vw"
                className="object-cover object-[center_40%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="group absolute right-0 -bottom-10 aspect-square w-[45%] overflow-hidden rounded-3xl ring-8 ring-white">
              <Image
                src="/imagens/equipe/e1.webp"
                alt="Instrutor e parte da equipe da Autoescola André"
                fill
                sizes="(min-width: 1024px) 16vw, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            </div>
          </Reveal>

          {/* TODO: incluir o número do credenciamento no Detran-MG (lib/site.ts → credenciamentoDetran).
              Só aparece quando for preenchido; nunca inventar. */}
          {site.credenciamentoDetran && (
            <p className="mt-16 text-sm text-tinta/70">Credenciada no Detran-MG · nº {site.credenciamentoDetran}</p>
          )}
        </div>

        <RevealList className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
          {motivos.map((m) => (
            <RevealItem key={m.titulo} className="group border-t border-azul/15 py-8">
              <span
                aria-hidden="true"
                className="grid h-12 w-12 place-items-center rounded-xl bg-nevoa text-azul transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-6deg]"
              >
                {m.icone}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-azul">{m.titulo}</h3>
              <p className="mt-2 leading-relaxed text-tinta/75">{m.texto}</p>
            </RevealItem>
          ))}
        </RevealList>
      </div>
    </section>
  );
}
