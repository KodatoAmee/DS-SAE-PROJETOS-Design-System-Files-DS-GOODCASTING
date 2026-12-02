import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";
import { cn, focusRing } from "../../../lib/cn";
import { isDevEnv } from "../../../lib/env";

export const linkVariants = cva(
  [
    "inline font-normal text-brand-text underline-offset-4 decoration-1",
    "transition-colors duration-200 ease-gc",
    focusRing,
  ],
  {
    variants: {
      variant: {
        /** Sem sublinhado em repouso; no hover ganha sublinhado de 1px na cor do texto (`brand-text`). O texto não muda de cor. */
        default: "no-underline hover:underline",
        /** Sempre sublinhado (1px, cor do texto); no hover o traço vai a 2px, ainda na cor do texto. Use dentro de texto corrido. */
        underline: "underline hover:decoration-2",
      },
      size: {
        /** `text-label-s`, 12/16: rodapé, metadados, barras finas. */
        "label-s": "text-label-s",
        /** `text-action`, 15/20: ações em linha ("Ajuda", "Ver tudo"). */
        action: "text-action",
        /** `text-body`, 14/20: dentro de parágrafos. */
        body: "text-body",
      },
    },
    defaultVariants: { variant: "default", size: "body" },
  },
);

/** Já avisou nesta página: o aviso do `caps` sai uma vez só, sem hooks (o `Link` segue renderizável em Server Components). */
let capsWarned = false;

function warnCapsDeprecated() {
  // `isDevEnv` (src/lib/env.ts): `import.meta.env.DEV` no Storybook do DS; em quem consome, `process.env.NODE_ENV`
  // substituído pelo bundler. Sem a guarda `typeof process`, que barrava o aviso onde `process` não existe no navegador.
  if (capsWarned || !isDevEnv()) return;
  capsWarned = true;
  console.warn('Link: a prop "caps" está depreciada e não tem efeito. Remova-a; ela sai na próxima versão com quebra de compatibilidade (em 0.x, uma minor).');
}

export interface LinkProps
  extends ComponentPropsWithoutRef<"a">,
    VariantProps<typeof linkVariants> {
  ref?: Ref<HTMLAnchorElement>;
  /** Abre em nova janela (`target="_blank"`, `rel="noopener"`) e avisa leitores de tela. */
  external?: boolean;
  /**
   * @deprecated Sem efeito: o link não usa caixa alta. Remova a prop; ela sai na próxima versão com quebra de compatibilidade (em 0.x, uma minor).
   * Em desenvolvimento, passar `caps` gera um aviso no console (uma vez por página), sem efeito visual: no Storybook
   * do DS e, em quem consome, quando o bundler define `process.env.NODE_ENV` com valor diferente de `"production"`.
   * Se o bundler não define `process.env.NODE_ENV`, o aviso não aparece.
   */
  caps?: boolean | null;
  children?: ReactNode;
}

export function Link({
  variant,
  size,
  caps,
  external = false,
  target,
  rel,
  className,
  children,
  ...rest
}: LinkProps) {
  if (caps != null) warnCapsDeprecated();

  return (
    <a
      target={external ? "_blank" : target}
      rel={external ? (rel ?? "noopener") : rel}
      className={cn(linkVariants({ variant, size }), className)}
      {...rest}
    >
      {children}
      {external && <span className="sr-only"> (abre em nova janela)</span>}
    </a>
  );
}
