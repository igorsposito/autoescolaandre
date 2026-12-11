import Image from "next/image";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { InstagramIcon } from "@/components/icones";
import { Reveal, RevealChild, RevealGroup } from "@/components/Reveal";
import { site } from "@/lib/site";

// Fotos de aprovados publicadas no Instagram da autoescola (public/imagens/aprovados/).
// Antes de publicar o site, confirmar com o cliente a autorização dos alunos.
// Mosaico: fotos em grupo nos blocos maiores. "posicao" ajusta o recorte (object-position).
const fotos = [
  { src: "/imagens/aprovados/19.webp", alt: "Seis alunas aprovadas com a carteira na mão, ao lado do carro da Autoescola André", classe: "col-span-2 row-span-2 md:col-span-3", posicao: "object-[center_62%]", sizes: "(min-width: 768px) 45vw, 100vw" },
  { src: "/imagens/aprovados/1.webp", alt: "Turma de alunos aprovados em frente ao carro da autoescola", classe: "col-span-2 row-span-2 md:col-span-3", posicao: "object-[center_68%]", sizes: "(min-width: 768px) 45vw, 100vw" },
  { src: "/imagens/aprovados/13.webp", alt: "Aluna aprovada com o instrutor ao lado do carro da autoescola", classe: "row-span-2 md:col-span-2", posicao: "object-[center_30%]", sizes: "(min-width: 768px) 30vw, 50vw" },
  { src: "/imagens/aprovados/9.webp", alt: "Aluna aprovada comemorando com o instrutor", classe: "row-span-2 md:hidden", posicao: "object-[center_30%]", sizes: "50vw" },
  { src: "/imagens/aprovados/53.webp", alt: "Instrutor faz selfie com a turma de aprovados e os carros da autoescola ao fundo", classe: "col-span-2 row-span-2 md:col-span-4", posicao: "object-[center_55%]", sizes: "(min-width: 768px) 60vw, 100vw" },
];

// Faixa de fotos rolando (pares aluno + instrutor ao lado do carro).
const faixaFotos = [2, 10, 3, 11, 14, 12, 15, 17, 18, 16, 27, 28, 29, 30, 35, 36, 4, 7].map((n) => `/imagens/aprovados/${n}.webp`);

// Avaliações reais e públicas do Google (dez/2026). Texto fiel ao original, só com
// pontuação/abreviações ajustadas e trechos longos encurtados. Sobrenome só com a inicial.
const destaques = [
  {
    texto:
      "A melhor de Ipatinga! André é um excelente profissional. Eu recomendo pegar umas aulas com ele: explica tudo muito bem e de maneira de fácil entendimento. Fiz o exame teórico hoje e passei com uma excelente pontuação. Muitas das perguntas que caíram no exame foram estudadas com ele.",
    nome: "Fabio",
  },
  {
    texto: "Melhor autoescola de Ipatinga, podem ir sem medo. E vão na instrutora Nivea, aquela ali é fora do normal, melhor instrutora que tem.",
    nome: "Rayane S.",
  },
  {
    texto: "Ótimos profissionais e de extrema confiança. Processo de habilitação feito com agilidade e transparência!",
    nome: "Hebert S.",
  },
];

const avaliacoesCurtas = [
  { texto: "Atendimento de qualidade. Agilidade total. Super recomendo.", nome: "Gonçalves S." },
  { texto: "Uma empresa séria, acolhedora e comprometida com os alunos. Super indico, tive uma experiência excelente.", nome: "Marcilayne S." },
  { texto: "Ótima autoescola, excelente ensino teórico quanto na prática, funcionários atenciosos e prestativos. Nota 10.", nome: "Lucas G." },
  { texto: "Sou aluna da Autoescola André e super recomendo! Com certeza foi a melhor escolha que eu fiz!", nome: "Deisiele O." },
  { texto: "Amei a autoescola. Me acompanharam em todas as etapas, nada a reclamar. Compromisso total!", nome: "Keila R." },
  { texto: "Autoescola de excelente qualidade, ótimo atendimento e profissionais diferenciados.", nome: "Wéllica C." },
  { texto: "Melhor autoescola para aprender a dominar qualquer veículo. Nota 10000!", nome: "Raissa S." },
];

function Estrelas({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

export function Aprovados() {
  return (
    <section id="aprovados" className="tema-amarelo relative isolate overflow-hidden bg-amarelo py-20 text-azul-escuro sm:py-24 lg:py-32">

      <div className="container-site com-pista">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="titulo-secao">Quem passou por aqui já está dirigindo</h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="text-lg leading-relaxed text-azul-escuro/85">
              Cada aprovação vira post no nosso Instagram. Veja algumas e acompanhe as próximas por lá.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid auto-rows-[8.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 md:grid-cols-6 md:auto-rows-[10rem] lg:auto-rows-[12rem]">
          {fotos.map((f) => (
            <RevealChild
              key={f.src}
              className={`group relative overflow-hidden rounded-3xl bg-azul-escuro/10 shadow-[0_25px_45px_-30px_rgba(7,31,77,0.7)] ${f.classe}`}
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes={f.sizes}
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${f.posicao}`}
              />
            </RevealChild>
          ))}
        </RevealGroup>

        {/* Faixa de fotos passando, no sentido contrário ao das avaliações. Decorativa:
            as fotos descritas estão no mosaico acima. Pausa no hover. */}
        <div
          aria-hidden="true"
          className="faixa-fotos relative -mx-5 mt-6 overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] sm:-mx-8 sm:mt-8 lg:mx-0"
        >
          <ul className="faixa-fotos-trilho flex w-max gap-4">
            {[...faixaFotos, ...faixaFotos].map((src, i) => (
              <li
                key={`${src}-${i}`}
                className={`relative h-56 w-40 shrink-0 overflow-hidden rounded-2xl shadow-[0_18px_30px_-18px_rgba(7,31,77,0.6)] ring-4 ring-white transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 sm:h-64 sm:w-48 ${i % 2 ? "rotate-2" : "-rotate-2"}`}
              >
                <Image src={src} alt="" fill sizes="192px" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>

        {/* Nota no Google */}
        <Reveal className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:mt-24">
          <div className="flex items-center gap-4">
            <span className="font-display text-6xl leading-none font-extrabold tracking-tight">{site.google.nota}</span>
            <span>
              <Estrelas className="text-azul-escuro" />
              <span className="mt-1 block text-sm font-medium text-azul-escuro/85">
                {site.google.avaliacoes} avaliações no Google
              </span>
            </span>
          </div>
          <a
            href={site.google.link}
            target="_blank"
            rel="noopener noreferrer"
            className="link-seta inline-flex items-center gap-1.5 font-display font-semibold text-azul-escuro underline decoration-2 underline-offset-4"
          >
            Ver todas no Google
            <ArrowUpRight size={18} className="seta" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <figure className="relative h-full rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-35px_rgba(7,31,77,0.45)] sm:p-12">
              <div className="flex items-center justify-between">
                <Quote size={44} className="text-vermelho" aria-hidden="true" />
                <Estrelas className="text-amarelo drop-shadow-[0_1px_0_rgba(7,31,77,0.35)]" />
              </div>
              <blockquote className="mt-5 font-display text-xl leading-snug font-semibold tracking-tight text-azul sm:text-2xl">
                “{destaques[0].texto}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span aria-hidden="true" className="h-1 w-8 rounded-full bg-amarelo" />
                <span>
                  <strong className="font-display text-azul-escuro">{destaques[0].nome}</strong>
                  <span className="text-tinta/70"> · Avaliação no Google</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-5">
            {destaques.slice(1).map((d, i) => (
              <Reveal key={d.nome} delay={0.1 + i * 0.08} className="flex-1">
                <figure className="h-full border-t-4 border-azul-escuro pt-6">
                  <Estrelas className="text-azul-escuro" />
                  <blockquote className="mt-3 text-lg leading-relaxed text-azul-escuro">“{d.texto}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <strong className="font-display text-azul-escuro">{d.nome}</strong>
                    <span className="text-azul-escuro/75"> · Avaliação no Google</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Faixa de avaliações curtas rolando sozinha (pausa no hover) */}
        <Reveal className="mt-10">
          <div className="faixa-avaliacoes -mx-5 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] sm:-mx-8 lg:mx-0">
            <ul className="faixa-avaliacoes-trilho flex w-max gap-4">
              {[...avaliacoesCurtas, ...avaliacoesCurtas].map((a, i) => (
                <li
                  key={`${a.nome}-${i}`}
                  aria-hidden={i >= avaliacoesCurtas.length ? true : undefined}
                  className="w-72 shrink-0 rounded-2xl bg-white/90 p-5 shadow-[0_15px_30px_-20px_rgba(7,31,77,0.5)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <Estrelas className="text-amarelo drop-shadow-[0_1px_0_rgba(7,31,77,0.35)]" />
                  <p className="mt-2 text-sm leading-relaxed text-azul-escuro">“{a.texto}”</p>
                  <p className="mt-3 font-display text-sm font-bold text-azul-escuro">{a.nome}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Reveal delay={0.1}>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-escuro w-full sm:w-auto">
                <InstagramIcon size={20} />
                Ver aprovados no Instagram
                <ArrowUpRight size={18} className="seta" aria-hidden="true" />
              </a>
              <p className="mt-3 text-sm text-azul-escuro/80">
                {site.instagram.usuario} · {site.instagram.seguidores} seguidores
              </p>
            </Reveal>
        </div>
      </div>
    </section>
  );
}
