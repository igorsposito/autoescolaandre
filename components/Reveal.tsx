"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "0px 0px -8% 0px" } as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Deslocamento inicial em px (eixo Y, ou X se `lado`). */
  distancia?: number;
  lado?: "esquerda" | "direita";
};

/** Faz o bloco aparecer quando entra na tela (uma vez só). */
export function Reveal({ children, className, delay = 0, distancia = 28, lado }: RevealProps) {
  const inicial = lado
    ? { opacity: 0, x: lado === "esquerda" ? -distancia : distancia }
    : { opacity: 0, y: distancia };

  return (
    <motion.div
      className={className}
      initial={inicial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const lista: Variants = {
  oculto: {},
  visivel: { transition: { staggerChildren: 0.09 } },
};

const item: Variants = {
  oculto: { opacity: 0, y: 24 },
  visivel: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

type ListaProps = { children: ReactNode; className?: string; ordenada?: boolean };

/** Lista cujos itens (RevealItem) aparecem em sequência. */
export function RevealList({ children, className, ordenada = false }: ListaProps) {
  const props = { className, variants: lista, initial: "oculto", whileInView: "visivel", viewport } as const;
  return ordenada ? <motion.ol {...props}>{children}</motion.ol> : <motion.ul {...props}>{children}</motion.ul>;
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li className={className} variants={item}>
      {children}
    </motion.li>
  );
}

/** Grupo genérico (div) com filhos RevealChild em sequência. */
export function RevealGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={lista} initial="oculto" whileInView="visivel" viewport={viewport}>
      {children}
    </motion.div>
  );
}

export function RevealChild({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
