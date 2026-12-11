"use client";

import { Clock, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/icones";
import { Logo } from "@/components/Logo";
import { navegacao, site, whatsappLink } from "@/lib/site";

// solidoSempre: fundo azul desde o topo (usado com o hero claro em carrossel, MODELOHERO2).
export function Header({ solidoSempre = false }: { solidoSempre?: boolean }) {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const primeiroLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const atualizar = () => setRolou(window.scrollY > 24);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    return () => window.removeEventListener("scroll", atualizar);
  }, []);

  useEffect(() => {
    if (!aberto) return;

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    const fecharNoDesktop = () => {
      if (window.innerWidth >= 1024) setAberto(false);
    };

    document.addEventListener("keydown", aoTeclar);
    window.addEventListener("resize", fecharNoDesktop);
    document.body.style.overflow = "hidden";
    primeiroLinkRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("resize", fecharNoDesktop);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const solido = solidoSempre || rolou || aberto;
  const esconderFaixa = rolou && !aberto;

  return (
    <header
      className={`tema-escuro fixed inset-x-0 top-0 z-50 transition-[translate] duration-300 ease-out ${
        esconderFaixa ? "-translate-y-9" : ""
      }`}
    >
      {/* Faixa de cima: WhatsApp em destaque e horário. Some ao rolar a página. */}
      <div className="relative z-10 h-9 bg-[#04122d] text-[0.8rem] text-white/80 sm:text-sm">
        <div className="container-site flex h-full items-center justify-between gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-semibold text-white"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#25D366] text-white transition-transform duration-300 group-hover:scale-110">
              <WhatsAppIcon size={14} />
            </span>
            <span className="sr-only sm:not-sr-only">WhatsApp</span>
            <span className="text-amarelo underline-offset-4 group-hover:underline">{site.telefone.exibicao}</span>
          </a>
          <p className="flex items-center gap-2">
            <Clock size={15} className="text-amarelo" aria-hidden="true" />
            <span className="sm:hidden">Seg a sex 7h às 20h</span>
            <span className="hidden sm:inline">
              Seg a sex, {site.horarios[0].texto} · Sáb, {site.horarios[1].texto}
            </span>
          </p>
        </div>
      </div>

      <div className="relative">
      {/* Fundo em camada própria: a transição anima só a opacidade. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b border-white/10 bg-azul-escuro/95 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] backdrop-blur-md transition-opacity duration-300 ${
          solido ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="container-site relative flex h-20 items-center justify-between gap-6 lg:h-24">
        <a href="#inicio" className="shrink-0" aria-label={`${site.nome}, voltar ao início`}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navegacao.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative inline-block px-3 py-2 text-[0.95rem] font-medium text-white/85 transition-colors hover:text-white"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 bg-amarelo transition-transform duration-300 group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primario hidden min-h-11 px-5 py-2.5 text-sm sm:inline-flex"
          >
            <WhatsAppIcon size={18} />
            Falar no WhatsApp
          </a>

          <button
            ref={botaoRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/20 text-white lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      </div>

      <div
        id="menu-mobile"
        hidden={!aberto}
        className="fixed inset-x-0 top-29 bottom-0 overflow-y-auto bg-azul-escuro lg:hidden"
      >
        <nav aria-label="Menu móvel" className="container-site anima-painel flex min-h-full flex-col py-8">
          <ul className="flex flex-col">
            {navegacao.map((item, i) => (
              <li key={item.href} className="border-b border-white/10">
                <a
                  ref={i === 0 ? primeiroLinkRef : undefined}
                  href={item.href}
                  onClick={() => setAberto(false)}
                  className="flex items-center justify-between py-5 font-display text-2xl font-semibold text-white"
                >
                  {item.label}
                  <span aria-hidden="true" className="font-mono text-sm text-amarelo">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primario mt-10 w-full"
            onClick={() => setAberto(false)}
          >
            <WhatsAppIcon size={20} />
            Falar no WhatsApp
          </a>
          <p className="mt-6 text-sm text-white/70">
            Seg a sex, 07h às 20h · Sáb, 08h às 12h
          </p>
        </nav>
      </div>
    </header>
  );
}
