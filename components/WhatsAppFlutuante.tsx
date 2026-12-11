import { WhatsAppIcon } from "@/components/icones";
import { mensagens, whatsappLink } from "@/lib/site";

export function WhatsAppFlutuante() {
  return (
    <a
      href={whatsappLink(mensagens.padrao)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Autoescola André no WhatsApp"
      className="anima-entrada-float group fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
    >
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.5s]" />
      <span className="relative grid h-15 w-15 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(7,31,77,0.6)] ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
        <WhatsAppIcon size={30} />
      </span>
    </a>
  );
}
