import { perguntas } from "@/lib/faq";
import { site, siteUrl } from "@/lib/site";

/** JSON-LD (schema.org) da autoescola. Tudo vem de lib/site.ts. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["DrivingSchool", "LocalBusiness"],
      "@id": `${siteUrl}/#autoescola`,
      name: site.nome,
      url: siteUrl,
      logo: `${siteUrl}${site.logo}`,
      image: `${siteUrl}${site.og}`,
      description: "Autoescola em Ipatinga/MG com aulas teóricas e práticas de carro (B) e moto (A), adição de categoria e renovação de CNH.",
      telephone: site.telefone.e164,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${site.endereco.logradouro}, ${site.endereco.numero}, ${site.endereco.complemento} - ${site.endereco.bairro}`,
        addressLocality: site.endereco.cidade,
        addressRegion: site.endereco.uf,
        postalCode: site.endereco.cep,
        addressCountry: site.endereco.pais,
      },
      hasMap: site.mapa.link,
      openingHoursSpecification: site.horarios
        .filter((h) => h.abre)
        .map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.schema,
          opens: h.abre,
          closes: h.fecha,
        })),
      areaServed: [
        { "@type": "City", name: `${site.cidade}, ${site.uf}` },
        ...site.bairros.map((b) => ({ "@type": "Place", name: `${b}, ${site.cidade} - ${site.uf}` })),
      ],
      sameAs: [site.instagram.url],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: ["Primeira habilitação", "Adição de categoria", "Renovação de CNH", "CNH categoria A (moto)", "CNH categoria B (carro)"].map(
          (nome) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: nome } }),
        ),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#duvidas`,
      mainEntity: perguntas.map((p) => ({
        "@type": "Question",
        name: p.pergunta,
        acceptedAnswer: { "@type": "Answer", text: p.resposta },
      })),
    },
  ],
};
