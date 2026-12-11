import Image from "next/image";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  /** Vazio quando a logo está dentro de um link que já tem aria-label. */
  alt?: string;
};

// Logo oficial da Autoescola André (public/imagens/logo.png, fundo transparente, 1200x463).
// O nome já está escrito na logo. No header o texto alternativo fica no link que a envolve.
export function Logo({ className = "h-14 sm:h-[3.75rem] lg:h-[4.5rem]", alt = "" }: LogoProps) {
  return (
    <Image
      src={site.logo}
      alt={alt}
      width={1200}
      height={463}
      sizes="(min-width: 1024px) 200px, 170px"
      className={`w-auto drop-shadow-[0_4px_10px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-[1.03] ${className}`}
    />
  );
}
