import Image from "next/image";
import { Info } from "lucide-react";
import { WhatsAppIcon } from "@/components/icones";
import { Reveal, RevealItem, RevealList } from "@/components/Reveal";
import { mensagens, whatsappLink } from "@/lib/site";

// Texto genérico de propósito: desde a resolução do Contran de dez/2025 a autoescola
// deixou de ser obrigatória, o curso teórico pode ser feito online e gratuito e o mínimo
// de aulas práticas mudou. Não citar carga horária nem dizer que a autoescola é obrigatória.
const etapas = [
  {
    titulo: "Abertura do processo e matrícula",
    texto: "Você abre o processo de habilitação no Detran-MG. A gente explica quais documentos separar e ajuda a organizar tudo para começar.",
  },
  {
    titulo: "Exames médico e psicológico",
    texto: "Avaliação em clínica credenciada, com a coleta da biometria: foto, digitais e assinatura.",
  },
  {
    titulo: "Aulas teóricas",
    texto: "Legislação de trânsito, direção defensiva, primeiros socorros e noções de mecânica. Aqui você estuda com instrutor e tira as dúvidas na hora.",
  },
  {
    titulo: "Prova teórica",
    texto: "Prova de múltipla escolha aplicada pelo Detran-MG. É obrigatória e precisa ser aprovada para seguir para a parte prática.",
  },
  {
    titulo: "Aulas práticas",
    texto: "No carro ou na moto, com instrutor ao lado. Você treina as manobras e o trânsito até se sentir seguro para o exame.",
  },
  {
    titulo: "Exame prático",
    texto: "Avaliação no veículo da categoria escolhida, também obrigatória. Aprovado, você recebe a Permissão para Dirigir.",
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="tema-escuro relative isolate overflow-hidden bg-azul-escuro py-20 text-white sm:py-24 lg:py-32">

      <div className="container-site com-pista grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 className="titulo-secao">
                Como funciona para tirar a <span className="grifo">CNH</span>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">
                São seis etapas, do primeiro documento até o exame prático. Em cada uma, você sabe o que vem depois e o que precisa levar.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 flex gap-4 rounded-2xl border-l-4 border-amarelo bg-white/[0.06] p-5 sm:p-6">
                <Info size={22} className="mt-0.5 hidden shrink-0 text-amarelo sm:block" aria-hidden="true" />
                <div>
                  <p className="leading-relaxed text-white/90">
                    As regras para tirar a CNH mudaram recentemente. Pergunte no WhatsApp como fica o seu caso.
                  </p>
                  <a
                    href={whatsappLink(mensagens.regras)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primario mt-5 min-h-11 px-5 py-2.5 text-sm"
                  >
                    <WhatsAppIcon size={18} />
                    Perguntar no WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="group relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-2xl sm:block">
              <Image
                src="/imagens/moto/aula-moto-04.webp"
                alt="Pista de treino com alunos em aula prática de moto e instrutores da Autoescola André"
                fill
                sizes="(min-width: 1024px) 400px, 90vw"
                className="object-cover object-[center_62%] transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </Reveal>
          </div>
        </div>

        <RevealList ordenada className="relative lg:col-span-6 lg:col-start-7">
          {etapas.map((e, i) => (
            <RevealItem key={e.titulo} className="group relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
              {i < etapas.length - 1 && (
                <span aria-hidden="true" className="absolute top-14 bottom-2 left-[1.45rem] w-px bg-gradient-to-b from-amarelo/70 to-white/15" />
              )}
              <span
                aria-hidden="true"
                className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amarelo font-display text-lg font-bold text-azul-escuro transition-transform duration-300 group-hover:scale-110"
              >
                {i + 1}
              </span>
              <div className="pt-2">
                <h3 className="font-display text-xl font-semibold sm:text-2xl">{e.titulo}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{e.texto}</p>
              </div>
            </RevealItem>
          ))}
        </RevealList>
      </div>
    </section>
  );
}
