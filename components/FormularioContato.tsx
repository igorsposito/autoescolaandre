"use client";

import { ArrowRight } from "lucide-react";
import { type FormEvent, useState } from "react";
import { WhatsAppIcon } from "@/components/icones";
import { whatsappLink } from "@/lib/site";

const servicos = ["Primeira habilitação", "Adição de categoria", "Renovação de CNH", "Outra dúvida"];

const categorias = [
  { valor: "Carro (B)", rotulo: "Carro", sigla: "B" },
  { valor: "Moto (A)", rotulo: "Moto", sigla: "A" },
  { valor: "Carro e moto (AB)", rotulo: "Carro e moto", sigla: "AB" },
  { valor: "Ainda não sei", rotulo: "Ainda não sei", sigla: "?" },
];

export function FormularioContato() {
  const [erro, setErro] = useState("");

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const nome = String(dados.get("nome") ?? "").trim();
    const servico = String(dados.get("servico") ?? "");
    const categoria = String(dados.get("categoria") ?? "");

    if (!nome) {
      setErro("Escreva seu nome para a gente saber com quem está falando.");
      (e.currentTarget.elements.namedItem("nome") as HTMLInputElement | null)?.focus();
      return;
    }
    setErro("");

    const linhas = [`Olá! Meu nome é ${nome} e vim pelo site.`, `Tenho interesse em: ${servico}.`];
    if (categoria && categoria !== "Ainda não sei") linhas.push(`Categoria: ${categoria}.`);
    if (categoria === "Ainda não sei") linhas.push("Ainda não sei qual categoria escolher.");
    linhas.push("Pode me passar mais informações?");

    const url = whatsappLink(linhas.join("\n"));
    const janela = window.open(url, "_blank");
    if (janela) janela.opener = null;
    else window.location.href = url;
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-7">
      <div>
        <label htmlFor="nome" className="block font-display text-sm font-semibold">
          Seu nome
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          required
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? "erro-nome" : undefined}
          placeholder="Como podemos te chamar?"
          className="mt-2 block min-h-12 w-full rounded-xl border-2 border-white/15 bg-white/[0.06] px-4 text-white placeholder:text-white/60 focus:border-amarelo"
        />
        <p id="erro-nome" role="alert" className="mt-2 text-sm text-amarelo empty:hidden">
          {erro}
        </p>
      </div>

      <div>
        <label htmlFor="servico" className="block font-display text-sm font-semibold">
          O que você precisa?
        </label>
        <select
          id="servico"
          name="servico"
          defaultValue={servicos[0]}
          className="mt-2 block min-h-12 w-full appearance-none rounded-xl border-2 border-white/15 bg-white/[0.06] select-seta px-4 pr-12 text-white focus:border-amarelo [&>option]:text-tinta"
        >
          {servicos.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="font-display text-sm font-semibold">Categoria</legend>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {categorias.map((c, i) => (
            <label key={c.valor} className="group relative cursor-pointer">
              <input type="radio" name="categoria" value={c.valor} defaultChecked={i === 0} className="peer sr-only" />
              <span className="flex min-h-14 items-center gap-3 rounded-xl border-2 border-white/15 px-3.5 py-3 transition-transform duration-200 group-hover:-translate-y-0.5 peer-checked:border-amarelo peer-checked:bg-amarelo peer-checked:text-azul-escuro peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-amarelo">
                <span aria-hidden="true" className="grid h-8 min-w-8 place-items-center rounded-lg bg-white/10 px-1.5 font-display text-sm font-bold">
                  {c.sigla}
                </span>
                <span className="text-sm leading-tight font-medium">{c.rotulo}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="btn btn-primario w-full text-base">
        <WhatsAppIcon size={20} />
        Enviar pelo WhatsApp
        <ArrowRight size={18} className="seta" aria-hidden="true" />
      </button>
      <p className="text-center text-xs text-white/70">Abre o WhatsApp com a mensagem pronta. Nada é salvo no site.</p>
    </form>
  );
}
