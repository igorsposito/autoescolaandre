import { Header } from "@/components/Header";
import { PistaRolagem } from "@/components/PistaRolagem";
import { Rodape } from "@/components/Rodape";
import { Aprovados } from "@/components/secoes/Aprovados";
import { ComoFunciona } from "@/components/secoes/ComoFunciona";
import { Contato } from "@/components/secoes/Contato";
import { CtaFinal } from "@/components/secoes/CtaFinal";
import { Duvidas } from "@/components/secoes/Duvidas";
import { Hero } from "@/components/secoes/Hero";
import { Manuais } from "@/components/secoes/Manuais";
import { Numeros } from "@/components/secoes/Numeros";
import { PorQue } from "@/components/secoes/PorQue";
import { Servicos } from "@/components/secoes/Servicos";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";

export default function Home() {
  return (
    <>
      <Header solidoSempre />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Numeros />
        <Servicos />
        <PistaRolagem>
          <ComoFunciona />
          <Aprovados />
        </PistaRolagem>
        <PorQue />
        <Manuais />
        <Duvidas />
        <Contato />
        <CtaFinal />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
