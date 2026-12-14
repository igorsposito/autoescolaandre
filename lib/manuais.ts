// Material de estudo: links para os arquivos OFICIAIS do governo (não hospedamos cópias,
// assim o aluno sempre baixa a versão em vigor).
// Fonte dos manuais: página "Manuais SENATRAN"
// https://www.gov.br/transportes/pt-br/assuntos/transito/senatran/manuais-brasileiros-de-sinalizacao-de-transito
// (conferida em 14/12/2026). Se algum link quebrar, pegar o novo nessa página.

const BASE = "https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/docs";

export const paginaManuaisSenatran =
  "https://www.gov.br/transportes/pt-br/assuntos/transito/senatran/manuais-brasileiros-de-sinalizacao-de-transito";

export type Manual = {
  titulo: string;
  descricao: string;
  oficial: string; // nome oficial do documento
  href: string;
  tipo: "PDF" | "Site";
};

/** As três placas (Volumes I, II e III do Manual Brasileiro de Sinalização de Trânsito). */
export const manuaisPlacas: Manual[] = [
  {
    titulo: "Placas de regulamentação",
    descricao: "PARE, proibido estacionar, velocidade máxima e outras obrigações.",
    oficial: "Manual Brasileiro de Sinalização de Trânsito, Volume I",
    href: `${BASE}/copy_of___01___MBST_Vol._I___Sin._Vert._Regulamentacao_F.pdf/@@display-file/file`,
    tipo: "PDF",
  },
  {
    titulo: "Placas de advertência",
    descricao: "As amarelas: curvas, lombadas, pista escorregadia e outros perigos.",
    oficial: "Manual Brasileiro de Sinalização de Trânsito, Volume II",
    href: `${BASE}/copy_of___02___MBST_Vol._II___Sin._Vert._Advertencia.pdf/@@display-file/file`,
    tipo: "PDF",
  },
  {
    titulo: "Placas de indicação",
    descricao: "Direção, distância, serviços e pontos de referência.",
    oficial: "Manual Brasileiro de Sinalização de Trânsito, Volume III",
    href: `${BASE}/copy_of___03___MBST_Vol._III___Sin._Vert._Indicacao.pdf/@@display-file/file`,
    tipo: "PDF",
  },
];

export const manuaisOutros: (Manual & { icone: "faixa" | "semaforo" | "exame" | "codigo" })[] = [
  {
    titulo: "Faixas e marcas no chão",
    descricao: "Faixa contínua e tracejada, faixa de pedestre, setas e outras marcas da pista.",
    oficial: "Manual Brasileiro de Sinalização de Trânsito, Volume IV",
    href: `${BASE}/copy_of___04___MBST_Vol._IV___Sinalizacao_Horizontal.pdf/@@display-file/file`,
    tipo: "PDF",
    icone: "faixa",
  },
  {
    titulo: "Semáforos",
    descricao: "O que cada luz significa, para veículos e pedestres.",
    oficial: "Manual Brasileiro de Sinalização de Trânsito, Volume V",
    href: `${BASE}/copy_of___05___MBST_Vol._V___Sinalizacao_Semaforica.pdf/@@display-file/file`,
    tipo: "PDF",
    icone: "semaforo",
  },
  {
    titulo: "Exame prático de direção",
    descricao: "Como a prova prática é aplicada e o que o examinador avalia.",
    oficial: "Manual Brasileiro de Exames de Direção Veicular",
    href: `${BASE}/MBEDV.pdf/@@display-file/file`,
    tipo: "PDF",
    icone: "exame",
  },
  {
    titulo: "Código de Trânsito Brasileiro",
    descricao: "A lei completa e sempre atualizada, no site oficial do Planalto.",
    oficial: "Lei nº 9.503/1997 (texto compilado)",
    href: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
    tipo: "Site",
    icone: "codigo",
  },
];
