import { ArrowUpRight, ClipboardCheck, Download, Scale } from "lucide-react";
import { Reveal, RevealItem, RevealList } from "@/components/Reveal";
import { PlacaAtencao, PlacaPare, Semaforo } from "@/components/Sinalizacao";
import { manuaisOutros, manuaisPlacas, paginaManuaisSenatran, type Manual } from "@/lib/manuais";

function aviso(m: Manual) {
  return m.tipo === "PDF" ? "(PDF, abre no site do governo)" : "(abre no site do Planalto)";
}

function IconeManual({ tipo }: { tipo: "faixa" | "semaforo" | "exame" | "codigo" }) {
  if (tipo === "semaforo") return <Semaforo modo="verde" className="h-11 w-auto" />;
  if (tipo === "exame") return <ClipboardCheck size={24} />;
  if (tipo === "codigo") return <Scale size={24} />;
  // faixa de pedestre em miniatura
  return (
    <span className="flex h-7 w-9 gap-[3px] rounded-[4px] bg-tinta p-[3px]">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="flex-1 rounded-[1px] bg-white" />
      ))}
    </span>
  );
}

export function Manuais() {
  return (
    <section id="material-de-estudo" className="relative isolate overflow-hidden bg-nevoa py-20 sm:py-24 lg:py-32">
      <div aria-hidden="true" className="textura-clara absolute inset-0 -z-10 opacity-60" />

      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="titulo-secao text-azul">
              Material para estudar <span className="grifo">em casa</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-tinta/75">
              Os manuais oficiais do governo com placas, faixas e semáforos, de graça e em PDF. Baixe, leia no celular e
              chegue nas aulas teóricas já com uma base.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-tinta/65">
              Arquivos oficiais da Secretaria Nacional de Trânsito (SENATRAN) e do Planalto. Os links abrem nos sites do
              governo.{" "}
              <a
                href={paginaManuaisSenatran}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-azul underline decoration-azul/30 underline-offset-4 hover:decoration-azul"
              >
                Ver todos os manuais
              </a>
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-[1.1fr_1fr] lg:col-span-8">
          {/* Destaque: os três manuais de placas */}
          <Reveal delay={0.05}>
            <article className="tema-escuro group relative isolate h-full overflow-hidden rounded-[2rem] bg-azul p-7 pt-28 text-white shadow-[0_30px_60px_-35px_rgba(7,31,77,0.7)] sm:p-9 sm:pt-32">
              <div aria-hidden="true" className="absolute top-5 right-6 flex items-end gap-1">
                <PlacaAtencao className="placa h-20 w-auto -rotate-6 drop-shadow-[0_12px_14px_rgba(0,0,0,0.35)]" />
                <PlacaPare className="placa h-24 w-auto rotate-6 drop-shadow-[0_12px_14px_rgba(0,0,0,0.35)]" />
              </div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Placas de trânsito</h3>
              <p className="mt-2 text-white/75">O significado de cada placa, com o desenho e a explicação.</p>

              <ul className="mt-7 flex flex-col gap-3">
                {manuaisPlacas.map((m) => (
                  <li key={m.href}>
                    <a
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-4 rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10 transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-white/[0.14]"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-display font-semibold">{m.titulo}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-white/70">{m.descricao}</span>
                        <span className="sr-only">
                          {m.oficial} {aviso(m)}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amarelo text-azul-escuro transition-transform duration-300 group-hover/link:translate-y-0.5"
                      >
                        <Download size={18} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Demais materiais, em lista */}
          <RevealList className="flex flex-col rounded-[2rem] bg-white p-3 shadow-[0_25px_50px_-35px_rgba(7,31,77,0.5)] sm:p-4">
            {manuaisOutros.map((m, i) => (
              <RevealItem key={m.href} className={i > 0 ? "border-t border-azul/10" : ""}>
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-nevoa"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-nevoa text-azul transition-transform duration-300 group-hover:-rotate-6"
                  >
                    <IconeManual tipo={m.icone} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="font-display font-bold text-azul">{m.titulo}</span>
                      <span className="rounded-md bg-vermelho/10 px-1.5 py-0.5 font-mono text-[0.65rem] font-bold text-vermelho">
                        {m.tipo}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-tinta/70">{m.descricao}</span>
                    <span className="sr-only">
                      {m.oficial} {aviso(m)}
                    </span>
                  </span>
                  {m.tipo === "PDF" ? (
                    <Download size={20} aria-hidden="true" className="shrink-0 text-vermelho transition-transform duration-300 group-hover:translate-y-0.5" />
                  ) : (
                    <ArrowUpRight size={20} aria-hidden="true" className="seta shrink-0 text-vermelho" />
                  )}
                </a>
              </RevealItem>
            ))}
          </RevealList>
        </div>
      </div>
    </section>
  );
}
