import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";
import { cn, focusOpaque, focusRing } from "../../../lib/cn";
import { Icon, type IconName } from "../../icon";

export const buttonVariants = cva(
  [
    "inline-flex select-none items-center justify-center gap-2 rounded-control",
    "font-medium whitespace-nowrap",
    "transition-[background-color,border-color,color,opacity] duration-200 ease-gc",
    "disabled:pointer-events-none aria-disabled:pointer-events-none",
    focusRing,
  ],
  {
    variants: {
      // Pressionado (`active:`) repete o hover de cada variante, sem par de cor novo (D-26): no Tailwind v4 o `hover:`
      // só vale em `@media (hover: hover)`, e no toque o botão ficaria sem retorno visual. Desabilitado e carregando
      // ignoram o ponteiro (`pointer-events-none` na base), e `disabled:` vem depois de `active:` no CSS gerado.
      // Onde o hover e o pressionado são por opacidade (`brand`, `tertiary`), `focusOpaque` mantém 100% com foco de
      // teclado, para o anel não esmaecer junto (D-34).
      variant: {
        /** Fundo `inverse` (preto no claro, branco no escuro), texto `on-inverse`. Uma por tela. */
        primary:
          "border border-inverse bg-inverse text-on-inverse hover:border-inverse-hover hover:bg-inverse-hover active:border-inverse-hover active:bg-inverse-hover disabled:border-content-disabled disabled:bg-content-disabled",
        /**
         * Fundo `brand` (Azul Tiffany), texto `on-brand` (preto, 12,67:1). Destaque de marca: "Completar perfil", "Candidatar".
         * Com foco de teclado, a opacidade fica em 100% para o anel manter o contraste.
         */
        brand: [
          "border border-brand bg-brand text-on-brand hover:opacity-85 active:opacity-85 disabled:border-content-disabled disabled:bg-content-disabled disabled:text-on-inverse",
          focusOpaque,
        ],
        /**
         * Contorno 1px `line`, fundo transparente. No hover e pressionado o fundo vai a Azul Tiffany 20% (`brand/20`) e a borda segue `line`:
         * texto 19,00:1 no claro e 14,76:1 no escuro; borda 21:1.
         */
        secondary:
          "border border-line bg-transparent text-content hover:bg-brand/20 active:bg-brand/20 disabled:border-content-disabled disabled:text-content-disabled",
        /**
         * Só texto, sem sublinhado no hover. No hover e pressionado a opacidade cai a 60%, como no `IconButton` `ghost`:
         * texto 5,74:1 sobre a base e 5,44:1 sobre `canvas` no claro; 7,37:1 e 6,97:1 no escuro. Com foco de teclado, a
         * opacidade fica em 100% para o anel manter o contraste (a 60%, o anel cairia a 2,6:1 sobre a base no claro).
         */
        tertiary: [
          "border border-transparent bg-transparent text-content hover:opacity-60 active:opacity-60 disabled:text-content-disabled",
          focusOpaque,
        ],
      },
      size: {
        /** 40px, `text-label` (13/18): ações compactas. */
        s: "h-10 px-4 text-label",
        /** 48px, `text-action` (15/20): padrão. */
        m: "h-12 px-5 text-action",
        /** 56px, `text-action` (15/20): CTA de rodapé do app e alvo de toque. */
        l: "h-14 px-6 text-action",
      },
      fullWidth: { true: "w-full", false: "" },
    },
    compoundVariants: [{ variant: "tertiary", class: "px-0" }],
    defaultVariants: { variant: "primary", size: "m", fullWidth: false },
  },
);

export interface ButtonProps
  extends ComponentPropsWithoutRef<"button">,
    VariantProps<typeof buttonVariants> {
  ref?: Ref<HTMLButtonElement>;
  /** Ícone antes do texto. */
  iconStart?: IconName;
  /** Ícone depois do texto. */
  iconEnd?: IconName;
  /** Mostra estado de espera e bloqueia o clique. */
  loading?: boolean;
  children?: ReactNode;
}

export function Button({
  variant,
  size,
  fullWidth,
  iconStart,
  iconEnd,
  loading = false,
  disabled,
  className,
  children,
  type = "button",
  onClick,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      // `pointer-events-none` não bloqueia Enter/Espaço: em loading o clique é anulado aqui.
      onClick={loading ? (event) => event.preventDefault() : onClick}
      {...rest}
    >
      {loading ? (
        <span aria-hidden className="inline-flex gap-1">
          <span className="size-1 animate-gc-pulse bg-current" />
          <span className="size-1 animate-gc-pulse bg-current [animation-delay:var(--gc-duration-fast)]" />
          <span className="size-1 animate-gc-pulse bg-current [animation-delay:calc(var(--gc-duration-fast)*2)]" />
        </span>
      ) : (
        iconStart && <Icon name={iconStart} size={16} />
      )}
      {children}
      {!loading && iconEnd && <Icon name={iconEnd} size={16} />}
    </button>
  );
}
