/**
 * Todos os dados do negócio ficam aqui. Troque neste arquivo e o site inteiro
 * (textos, links, rodapé, SEO e JSON-LD) é atualizado.
 */

// TODO: confirmar o domínio definitivo. Enquanto isso, em deploys na Vercel o
// site usa automaticamente o domínio de produção do projeto (para o link de
// compartilhamento e a imagem OG funcionarem na prévia).
const DOMINIO_PADRAO = "https://www.autoescolaandre.com.br";

export const siteUrl: string =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : DOMINIO_PADRAO);

export const site = {
  nome: "Autoescola André",
  cidade: "Ipatinga",
  uf: "MG",

  endereco: {
    logradouro: "Avenida Macapá",
    logradouroCurto: "Av. Macapá",
    numero: "655",
    complemento: "Loja A",
    bairro: "Veneza",
    cidade: "Ipatinga",
    uf: "MG",
    cep: "35164-253",
    pais: "BR",
  },

  // Avaliações no Google (dados de dez/2026). Atualize de tempos em tempos.
  google: {
    nota: "5,0",
    avaliacoes: 31,
    link: "https://www.google.com/maps/search/?api=1&query=Auto+Escola+Andr%C3%A9%2C+Av.+Macap%C3%A1%2C+655%2C+Ipatinga+-+MG",
  },

  telefone: {
    exibicao: "(31) 2300-0023",
    e164: "+553123000023",
    whatsapp: "553123000023",
  },

  email: "autoescolaandreipatinga@gmail.com",

  instagram: {
    usuario: "@autoescolaandre",
    url: "https://instagram.com/autoescolaandre",
    seguidores: "+12 mil",
  },

  horarios: [
    { dias: "Segunda a sexta", abre: "07:00", fecha: "20:00", texto: "07h às 20h", schema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
    { dias: "Sábado", abre: "08:00", fecha: "12:00", texto: "08h às 12h", schema: ["Saturday"] },
    { dias: "Domingo", abre: null, fecha: null, texto: "Fechado", schema: [] },
  ],

  // A sede fica no Veneza. TODO: confirmar com o cliente se o Canaã é bairro atendido ou outra unidade.
  bairros: ["Veneza", "Canaã"],

  // TODO: número do credenciamento no Detran-MG. Enquanto for null, não aparece no site.
  credenciamentoDetran: null as string | null,

  mapa: {
    embed: "https://www.google.com/maps?q=Avenida+Macap%C3%A1,+655,+Ipatinga+-+MG&output=embed",
    link: "https://www.google.com/maps/search/?api=1&query=Auto+Escola+Andr%C3%A9%2C+Av.+Macap%C3%A1%2C+655%2C+Ipatinga+-+MG",
  },

  logo: "/imagens/logo.png",
  og: "/imagens/og.jpg",
} as const;

export const enderecoCompleto = `${site.endereco.logradouroCurto}, ${site.endereco.numero} · ${site.endereco.bairro}, ${site.endereco.cidade}/${site.endereco.uf}`;

export const mensagens = {
  padrao: "Olá! Vim pelo site e gostaria de informações sobre a CNH.",
  primeiraHabilitacao: "Olá! Vim pelo site e quero tirar minha primeira habilitação. Como faço para começar?",
  adicao: "Olá! Vim pelo site. Já tenho CNH e quero adicionar uma categoria. Pode me explicar como funciona?",
  renovacao: "Olá! Vim pelo site e preciso renovar minha CNH. Vocês podem me orientar?",
  categoriaB: "Olá! Vim pelo site e quero informações sobre a CNH de carro (categoria B).",
  categoriaA: "Olá! Vim pelo site e quero informações sobre a CNH de moto (categoria A).",
  categoriaAB: "Olá! Vim pelo site e quero tirar a CNH de carro e moto (categorias A e B).",
  regras: "Olá! Vim pelo site e queria entender como ficam as novas regras da CNH no meu caso.",
  valores: "Olá! Vim pelo site e gostaria de saber as condições para tirar a CNH.",
} as const;

/** Monta o link do WhatsApp com a mensagem já preenchida. */
export function whatsappLink(mensagem: string = mensagens.padrao): string {
  return `https://wa.me/${site.telefone.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const navegacao = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#aprovados", label: "Aprovados" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
] as const;
