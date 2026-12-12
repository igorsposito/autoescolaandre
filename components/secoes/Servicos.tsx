import Image from "next/image";
import { ArrowRight, Car, Check, Motorbike } from "lucide-react";
import { WhatsAppIcon } from "@/components/icones";
import { Reveal, RevealItem, RevealList } from "@/components/Reveal";
import { PlacaAtencao, PlacaProibidoPedestre, PlacaVelocidade } from "@/components/Sinalizacao";
import { mensagens, whatsappLink } from "@/lib/site";

const servicos = [
  {
    titulo: "Primeira habilitação",
    texto: "Para quem vai tirar a CNH pela primeira vez, de carro, de moto ou as duas. A gente explica cada etapa, dos exames até o dia da prova prática.",
    mensagem: mensagens.primeiraHabilitacao,
    foto: "/imagens/servicos/primeira-habilitacao.webp",
    alt: "Mão segurando a carteira de habilitação dentro do carro",
  },
  {
    titulo: "Adição de categoria",
    texto: "Já dirige carro e quer pilotar moto, ou o contrário? Você mantém a sua CNH e inclui a nova categoria com aulas práticas e o exame.",
    mensagem: mensagens.adicao,
    foto: "/imagens/servicos/adicao-categoria.webp",
    alt: "Motociclista fazendo curva entre cones em pista de treino",
  },
  {
    titulo: "Renovação de CNH",
    texto: "CNH vencendo ou já vencida? Orientamos sobre o exame médico, os documentos e o que fazer para renovar sem dor de cabeça.",
    mensagem: mensagens.renovacao,
    foto: "/imagens/servicos/renovacao.webp",
    alt: "Mão segurando a carteira de habilitação e a chave do carro",
  },
];

export function Servicos() {
  return (
    <section id="servicos" className="bg-nevoa py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="titulo-secao text-azul">
              Primeira CNH, nova categoria ou <span className="grifo">renovação</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="text-lg leading-relaxed text-tinta/75">
              Tudo o que você precisa para dirigir com a sua carteira em dia, com aulas teóricas e práticas na mesma autoescola.
            </p>
          </Reveal>
        </div>

        <RevealList ordenada className="mt-14 border-t border-azul/15">
          {servicos.map((s, i) => (
            <RevealItem key={s.titulo} className="group border-b border-azul/15">
              <div className="grid gap-4 py-8 sm:py-10 md:grid-cols-[4.5rem_11rem_1fr_auto] md:items-center md:gap-8">
                <span aria-hidden="true" className="font-display text-2xl font-bold text-vermelho md:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block">
                  <Image
                    src={s.foto}
                    alt={s.alt}
                    fill
                    sizes="176px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-azul sm:text-3xl">{s.titulo}</h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-tinta/75">{s.texto}</p>
                </div>
                <a
                  href={whatsappLink(s.mensagem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-seta inline-flex items-center gap-2 self-start font-display font-semibold text-azul md:self-center"
                >
                  <WhatsAppIcon size={18} className="text-vermelho" />
                  <span className="grifo-vermelho">Consultar no WhatsApp</span>
                  <span className="sr-only"> sobre {s.titulo.toLowerCase()}</span>
                  <ArrowRight size={18} className="seta" aria-hidden="true" />
                </a>
              </div>
            </RevealItem>
          ))}
        </RevealList>

        <div id="categorias" className="mt-24 lg:mt-32">
          <Reveal>
            <h3 className="max-w-2xl font-display text-3xl leading-tight font-bold tracking-tight text-azul sm:text-4xl">
              Carro, moto ou os dois: escolha sua categoria
            </h3>
          </Reveal>

          <div className="relative mt-10">
          {/* Placas "plantadas" atrás dos cards: o pé dos postes fica escondido por eles. */}
          <div aria-hidden="true" className="absolute right-8 bottom-[calc(100%-4rem)] z-0 hidden items-end gap-1 lg:flex">
            <PlacaAtencao simbolo="!" poste={70} className="h-40 w-auto" />
            <PlacaProibidoPedestre poste={110} className="h-52 w-auto" />
            <PlacaVelocidade valor="40" poste={80} className="h-44 w-auto" />
          </div>

          <div className="relative z-10 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <article className="tema-escuro group relative isolate grid h-full gap-8 overflow-hidden rounded-[2rem] bg-azul p-8 text-white sm:grid-cols-[1fr_13rem] sm:p-10 xl:grid-cols-[1fr_15rem]">
                <div className="relative order-first min-h-56 overflow-hidden rounded-2xl sm:order-last sm:min-h-0">
                  <Image
                    src="/imagens/aprovados/51.webp"
                    alt="Carros da Autoescola André, com a faixa da marca, e alunas aprovadas"
                    fill
                    sizes="(min-width: 1280px) 240px, (min-width: 640px) 208px, 100vw"
                    className="object-cover object-[center_70%] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -bottom-5 font-display text-[6rem] leading-none sm:-bottom-6 sm:text-[8rem] font-extrabold text-amarelo drop-shadow-[0_6px_0_rgba(7,31,77,0.6)] transition-transform duration-500 group-hover:-translate-y-2"
                  >
                    B
                  </span>
                </div>
                <div>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-amarelo" aria-hidden="true">
                  <Car size={28} />
                </span>
                <h4 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
                  Categoria B <span className="text-white/60">· Carro</span>
                </h4>
                <p className="mt-3 max-w-md leading-relaxed text-white/80">
                  Para dirigir carros de passeio, com até 8 lugares além do motorista. A categoria mais procurada por quem vai tirar a primeira CNH.
                </p>
                <ul className="mt-6 space-y-3 sm:max-w-sm">
                  {["Aulas práticas de carro com instrutor", "Treino das manobras cobradas no exame", "Aulas teóricas na própria autoescola"].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <Check size={20} className="mt-0.5 shrink-0 text-amarelo" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                <a href={whatsappLink(mensagens.categoriaB)} target="_blank" rel="noopener noreferrer" className="btn btn-primario mt-9">
                  Quero tirar a categoria B
                  <ArrowRight size={18} className="seta" aria-hidden="true" />
                </a>
                </div>
              </article>
            </Reveal>

            <div className="grid gap-5 lg:col-span-5">
              <Reveal delay={0.1}>
                <article className="group relative isolate h-full overflow-hidden rounded-[2rem] border-2 border-azul/10 bg-white p-8 sm:p-10">
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 -bottom-12 -z-10 font-display text-[12rem] leading-none font-extrabold text-vermelho/10 transition-transform duration-500 group-hover:-translate-y-2"
                  >
                    A
                  </span>
                  <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
                    <Image
                      src="/imagens/moto/aula-moto-02.webp"
                      alt="Aluna em aula prática de moto, com o instrutor da Autoescola André orientando ao lado"
                      fill
                      sizes="(min-width: 1024px) 420px, 100vw"
                      className="object-cover object-[center_58%] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <span className="-mt-7 ml-5 relative grid h-14 w-14 place-items-center rounded-2xl bg-vermelho text-white ring-4 ring-white" aria-hidden="true">
                    <Motorbike size={28} />
                  </span>
                  <h4 className="mt-4 font-display text-3xl font-bold text-azul">
                    Categoria A <span className="text-azul/50">· Moto</span>
                  </h4>
                  <p className="mt-3 leading-relaxed text-tinta/75">
                    Para pilotar motos, motonetas e ciclomotores. Ideal para quem usa a moto no dia a dia ou para trabalhar.
                  </p>
                  <a
                    href={whatsappLink(mensagens.categoriaA)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-seta mt-6 inline-flex items-center gap-2 font-display font-semibold text-vermelho"
                  >
                    <span className="grifo-vermelho">Quero tirar a categoria A</span>
                    <ArrowRight size={18} className="seta" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>

              <Reveal delay={0.18}>
                <article className="flex flex-col gap-4 rounded-[2rem] border-2 border-dashed border-azul/25 p-8 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="font-display text-xl font-bold text-azul">Carro e moto juntos (AB)</h4>
                    <p className="mt-1 text-tinta/75">Dá para tirar as duas categorias no mesmo processo.</p>
                  </div>
                  <a
                    href={whatsappLink(mensagens.categoriaAB)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-contorno-escuro shrink-0 hover:border-azul"
                  >
                    Perguntar
                    <ArrowRight size={18} className="seta" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
