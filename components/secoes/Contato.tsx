import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { FormularioContato } from "@/components/FormularioContato";
import { InstagramIcon, WhatsAppIcon } from "@/components/icones";
import { Reveal } from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";

export function Contato() {
  return (
    <section id="contato" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <h2 className="titulo-secao text-azul">
            Passa aqui ou chama no <span className="grifo">WhatsApp</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-tinta/75">
            Estamos na {site.endereco.logradouro}, {site.endereco.numero}, no bairro {site.endereco.bairro}, em {site.cidade}. Atendemos alunos de toda a cidade, incluindo{" "}
            {site.bairros.join(" e ")}.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-azul/10 bg-nevoa">
                <iframe
                  src={site.mapa.embed}
                  title={`Mapa: ${site.nome}, ${site.endereco.logradouro}, ${site.endereco.numero}, ${site.cidade}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block aspect-[4/3] w-full sm:aspect-[16/10]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-azul">
                  <MapPin size={20} className="text-vermelho" aria-hidden="true" />
                  Endereço
                </h3>
                <address className="mt-3 leading-relaxed text-tinta/80 not-italic">
                  {site.endereco.logradouro}, {site.endereco.numero}, {site.endereco.complemento}
                  <br />
                  {site.endereco.bairro} · CEP {site.endereco.cep}
                  <br />
                  {site.endereco.cidade}/{site.endereco.uf}
                </address>
                <a
                  href={site.mapa.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-seta mt-3 inline-flex items-center gap-1.5 font-display font-semibold text-azul"
                >
                  <span className="grifo-vermelho">Abrir no Google Maps</span>
                  <ArrowUpRight size={18} className="seta" aria-hidden="true" />
                </a>
              </div>

              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-azul">
                  <Clock size={20} className="text-vermelho" aria-hidden="true" />
                  Horários
                </h3>
                <dl className="mt-3 space-y-1.5">
                  {site.horarios.map((h) => (
                    <div key={h.dias} className="flex justify-between gap-4 border-b border-dashed border-azul/15 pb-1.5">
                      <dt className="text-tinta/80">{h.dias}</dt>
                      <dd className={`font-medium ${h.abre ? "text-azul" : "text-vermelho"}`}>{h.texto}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ul className="space-y-3 sm:col-span-2 sm:flex sm:flex-wrap sm:gap-x-8 sm:space-y-0">
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-azul hover:text-vermelho">
                    <WhatsAppIcon size={18} className="text-vermelho" />
                    {site.telefone.exibicao}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 font-medium break-all text-azul hover:text-vermelho">
                    <Mail size={18} className="shrink-0 text-vermelho" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-azul hover:text-vermelho">
                    <InstagramIcon size={18} className="text-vermelho" />
                    {site.instagram.usuario}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5" delay={0.12}>
            <div className="tema-escuro relative h-full overflow-hidden rounded-[2rem] bg-azul-escuro p-7 text-white sm:p-10">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Monte sua mensagem</h3>
              <p className="mt-2 mb-8 text-white/75">Preencha e continue a conversa com a gente no WhatsApp.</p>
              <FormularioContato />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
