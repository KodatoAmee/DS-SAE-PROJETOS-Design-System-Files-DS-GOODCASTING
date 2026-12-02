import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, Ref } from "react";
import { cn, focusOpaque, focusRing } from "../../../lib/cn";
import { Icon, type IconName } from "../../icon";

export const iconButtonVariants = cva(
  [
    "inline-flex shrink-0 select-none items-center justify-center rounded-control",
    "font-normal text-content",
    "transition-[background-color,border-color,color,opacity] duration-200 ease-gc",
    "disabled:pointer-events-none disabled:text-content-disabled",
    focusRing,
  ],
  {
    variants: {
      // Pressionado (`active:`) repete o hover de cada variante, sem par de cor novo (D-26): no Tailwind v4 o `hover:`
      // só vale em `@media (hover: hover)`, e no toque o botão ficaria sem retorno visual. Desabilitado ignora o
      // ponteiro (`pointer-events-none` na base).
      variant: {
        /**
         * Transparente, sem borda visível. Barras de topo e cabeçalhos. No hover e pressionado a opacidade cai a 60%; com
         * foco de teclado, a opacidade fica em 100% para o anel manter o contraste (D-34).
         */
        ghost: ["border border-transparent bg-transparent hover:opacity-60 active:opacity-60", focusOpaque],
        /**
         * Contorno 1px `line`. Fechar dentro de cartões; para quantidade, use o `NumberStepper`. No hover e pressionado o
         * fundo vai a Azul Tiffany 20% (`brand/20`) e a borda segue `line`: ícone 19,00:1 no claro e 14,76:1 no escuro; borda 21:1.
         */
        outline:
          "border border-line bg-transparent hover:bg-brand/20 active:bg-brand/20 disabled:border-content-disabled",
      },
      size: {
        /** 32px. */
        s: "h-8 min-w-8",
        /** 40px. */
        m: "h-10 min-w-10",
        /** 44px: alvo de toque. */
        l: "h-11 min-w-11",
      },
      /** Com contador o botão fica mais largo que alto e ganha respiro lateral de 8px. */
      withBadge: { true: "gap-1 px-2", false: "" },
    },
    defaultVariants: { variant: "ghost", size: "m", withBadge: false },
  },
);

const iconSize = { s: 16, m: 20, l: 20 } as const;

export interface IconButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "children" | "aria-label">,
    Omit<VariantProps<typeof iconButtonVariants>, "withBadge"> {
  ref?: Ref<HTMLButtonElement>;
  /** Ícone do sistema. */
  icon: IconName;
  /** Nome acessível (vira `aria-label`). Obrigatório: o botão não tem texto visível. */
  label: string;
  /** Contador em `text-label-s` (12/16) ao lado do ícone (ex.: "Salvos 2"). Acima de 99 mostra "99+". */
  badge?: number;
}

export function IconButton({
  icon,
  label,
  badge,
  variant,
  size,
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  const hasBadge = badge !== undefined;
  const badgeText = hasBadge ? (badge > 99 ? "99+" : String(badge)) : "";

  return (
    <button
      type={type}
      aria-label={hasBadge ? `${label}, ${badgeText}` : label}
      className={cn(iconButtonVariants({ variant, size, withBadge: hasBadge }), className)}
      {...rest}
    >
      <Icon name={icon} size={iconSize[size ?? "m"]} />
      {hasBadge && (
        <span aria-hidden className="text-label-s tabular-nums">
          {badgeText}
        </span>
      )}
    </button>
  );
}
