import Image from "next/image";
import { InstagramIcon, WhatsAppIcon } from "@/components/icones";
import { Logo } from "@/components/Logo";
import { navegacao, site, whatsappLink } from "@/lib/site";

export function Rodape() {
  const ano = new Date().getFullYear();

  return (
    <footer className="tema-escuro bg-azul-escuro pt-16 pb-28 text-white sm:pb-12 lg:pt-20">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo alt={site.nome} className="h-16 sm:h-20" />
            <p className="mt-5 max-w-xs leading-relaxed text-white/70">
              CNH de carro e moto em {site.cidade}/{site.uf}. Primeira habilitação, adição de categoria e renovação.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Autoescola André"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-amarelo transition-transform duration-300 hover:-translate-y-1"
              >
                <WhatsAppIcon size={20} />
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Autoescola André"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-amarelo transition-transform duration-300 hover:-translate-y-1"
              >
                <InstagramIcon size={20} />
              </a>
            </div>
          </div>

          <div className="hidden lg:col-span-3 lg:block">
            <h2 className="font-display text-sm font-semibold tracking-wide text-amarelo uppercase">Endereço</h2>
            <address className="mt-4 leading-relaxed text-white/80 not-italic">
              {site.endereco.logradouro}, {site.endereco.numero}, {site.endereco.complemento}
              <br />
              {site.endereco.bairro} · CEP {site.endereco.cep}
              <br />
              {site.endereco.cidade}/{site.endereco.uf}
            </address>
            <a href={site.mapa.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-white/80 underline decoration-amarelo underline-offset-4 hover:text-white">
              Ver no mapa
            </a>
            <p className="mt-4 text-sm text-white/70">
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                {site.email}
              </a>
            </p>
          </div>

          <div className="hidden lg:col-span-3 lg:block">
            <h2 className="font-display text-sm font-semibold tracking-wide text-amarelo uppercase">Horários</h2>
            <dl className="mt-4 space-y-2 text-white/80">
              {site.horarios.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4">
                  <dt>{h.dias}</dt>
                  <dd className="text-white">{h.texto}</dd>
                </div>
              ))}
            </dl>
          </div>

          <nav aria-label="Rodapé" className="hidden lg:col-span-2 lg:block">
            <h2 className="font-display text-sm font-semibold tracking-wide text-amarelo uppercase">Links</h2>
            <ul className="mt-4 space-y-2">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-white/80 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ano} {site.nome}. Todos os direitos reservados.
          </p>
          <a
            href="https://agavelab.com.br"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2.5 opacity-80 transition-opacity hover:opacity-100"
          >
            Desenvolvido por
            <Image src="/agave-lab-logo.png" alt="Ágave Lab" width={491} height={126} className="h-auto w-[92px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
