import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// O DS reescreve escalas do Tailwind (theme.css, @theme). Sem isto o merge não reconhece os nomes do DS:
// `text-*` vira cor em vez de tamanho, `shadow-card` vira cor de sombra, `rounded-control` e `z-overlay` não
// disputam com o padrão e `bg-brand-gradient` vira cor de fundo (some ao lado de `bg-base`).
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["xs", "sm", "md", "control", "lg", "xl"],
      shadow: ["card", "overlay"],
      ease: ["gc"],
      animate: ["gc-fade-in", "gc-slide-up", "gc-pulse"],
    },
    classGroups: {
      z: [{ z: ["overlay", "toast", "raised", "sticky"] }],
      "bg-image": [{ bg: ["brand-gradient"] }],
      "font-size": [
        {
          text: [
            "caption",
            "label-s",
            "label",
            "action",
            "body",
            "title-s",
            "title",
            "heading",
            "display",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Anel de foco único do sistema: 2px, teal de texto (AA), deslocado 2px.
 * A cor fica fora de `focus-visible:` de propósito: assim ela já está definida em repouso e `transition-colors`
 * não anima o `outline-color` ao focar. Em repouso o anel fica invisível com `outline-none`, não `outline-hidden`:
 * no modo de alto contraste (`forced-colors: active`) o `outline-hidden` vira `outline: 2px solid transparent`, o
 * sistema pinta esse contorno e o elemento em repouso ficaria igual ao focado (WCAG 2.4.7).
 */
export const focusRing =
  "outline-none outline-brand-text focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2";
