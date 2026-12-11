// Carrinhos vistos de cima passando, um de cada vez, na pista do fim da página.
// Só CSS (transform), sem JavaScript. Mão de direção brasileira: quem vai para a
// direita usa a faixa de baixo; quem vai para a esquerda, a de cima.
// Com movimento reduzido, a animação é desligada e os carros ficam fora da tela.

type Carro = { cor: string; teto: string; sentido: "direita" | "esquerda" };

const carros: Carro[] = [
  { cor: "#c8211b", teto: "#9e1712", sentido: "direita" },
  { cor: "#ffc20e", teto: "#d9a100", sentido: "esquerda" },
  { cor: "#f4f7fb", teto: "#c9d2e0", sentido: "direita" },
  { cor: "#2f7de1", teto: "#1d5fb5", sentido: "esquerda" },
  { cor: "#1f9d55", teto: "#157a41", sentido: "direita" },
];

// Duração total do ciclo: cada carro tem a sua "vez" (CICLO / quantidade).
const CICLO = 30;

function CarroTopo({ cor, teto }: { cor: string; teto: string }) {
  // Desenhado apontando para a direita (frente em x alto).
  return (
    <svg viewBox="0 0 64 30" className="h-full w-auto" aria-hidden="true">
      {/* sombra */}
      <rect x="3" y="4" width="58" height="24" rx="9" fill="#000" opacity="0.35" />
      {/* rodas */}
      <rect x="10" y="1" width="10" height="4" rx="1.5" fill="#111" />
      <rect x="44" y="1" width="10" height="4" rx="1.5" fill="#111" />
      <rect x="10" y="25" width="10" height="4" rx="1.5" fill="#111" />
      <rect x="44" y="25" width="10" height="4" rx="1.5" fill="#111" />
      {/* lataria */}
      <rect x="2" y="3" width="60" height="24" rx="8" fill={cor} />
      {/* teto e vidros */}
      <rect x="18" y="6" width="28" height="18" rx="5" fill={teto} />
      <path d="M46 7 L52 9 L52 21 L46 23 Z" fill="#1b2a44" />
      <path d="M18 7 L13 9 L13 21 L18 23 Z" fill="#1b2a44" />
      {/* brilho */}
      <rect x="6" y="5" width="50" height="3" rx="1.5" fill="#fff" opacity="0.35" />
      {/* faróis e lanternas */}
      <rect x="59" y="5" width="3" height="5" rx="1" fill="#fff6c8" />
      <rect x="59" y="20" width="3" height="5" rx="1" fill="#fff6c8" />
      <rect x="2" y="5" width="2.5" height="5" rx="1" fill="#ff3b30" />
      <rect x="2" y="20" width="2.5" height="5" rx="1" fill="#ff3b30" />
    </svg>
  );
}

export function CarrinhosPista() {
  const vez = CICLO / carros.length;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {carros.map((c, i) => (
        <div
          key={i}
          className={`carrinho absolute left-0 h-7 ${
            c.sentido === "direita" ? "carrinho-direita bottom-1" : "carrinho-esquerda top-1"
          }`}
          style={{ animationDuration: `${CICLO}s`, animationDelay: `${i * vez}s` }}
        >
          <div className={`h-full ${c.sentido === "esquerda" ? "-scale-x-100" : ""}`}>
            <CarroTopo cor={c.cor} teto={c.teto} />
          </div>
        </div>
      ))}
    </div>
  );
}
