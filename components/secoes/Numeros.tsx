import { RevealItem, RevealList } from "@/components/Reveal";
import { site } from "@/lib/site";

// Números de autoridade.
// TODO: "+5 mil" alunos aprovados e "+10" anos são ESTIMATIVAS provisórias para a prévia.
// Confirmar os números reais com o cliente antes de publicar (não deixar número inventado no ar).
const numeros = [
  { valor: "+5 mil", rotulo: "alunos aprovados" },
  { valor: `${site.google.nota} ★`, rotulo: `nota no Google, com ${site.google.avaliacoes} avaliações` },
  { valor: "+10 anos", rotulo: "formando motoristas em Ipatinga" },
  { valor: "A e B", rotulo: "carro e moto, separadas ou juntas" },
];

export function Numeros() {
  return (
    <section aria-label="Autoescola André em números" className="bg-white">
      <div className="container-site">
        <RevealList className="grid grid-cols-2 lg:grid-cols-4">
          {numeros.map((n, i) => (
            <RevealItem
              key={n.rotulo}
              className={`relative py-10 lg:py-14 ${i % 2 === 1 ? "pl-6 sm:pl-10" : "pr-4"} ${
                i > 1 ? "border-t border-azul/10 lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l lg:border-azul/10 lg:pl-10" : ""}`}
            >
              <span aria-hidden="true" className={`absolute top-0 hidden h-1 w-10 bg-vermelho lg:block ${i === 0 ? "left-0" : "left-10"}`} />
              <p className="font-display text-3xl font-extrabold tracking-tight text-azul sm:text-4xl lg:text-5xl">{n.valor}</p>
              <p className="mt-2 max-w-[14rem] text-sm leading-snug text-tinta/70 sm:text-base">{n.rotulo}</p>
            </RevealItem>
          ))}
        </RevealList>
      </div>
    </section>
  );
}
