import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";
import { cn, focusOpaque, focusRing } from "../../../lib/cn";
import { Icon, type IconName } from "../../icon";

export const headerVariants = cva("inset-x-0 top-0 z-sticky w-full text-content", {
  variants: {
    variant: {
      /** Sem fundo: sobre mídia/conteúdo editorial. */
      transparent: "bg-transparent",
      /** Fundo da página. */
      solid: "bg-base",
    },
    sticky: {
      // `**:-scroll-mt-12`: `scroll-margin-top: -48px` em todo descendente. Anula, para os controles do próprio
      // Header, o `scroll-padding-top` de 48px que a página aplica no elemento que rola: sem ele, focar
      // "Abrir menu" (topo 4px < 48px) fazia o navegador rolar a página para "desobstruir" o controle.
      true: "sticky **:-scroll-mt-12",
      false: "relative",
    },
  },
  defaultVariants: { variant: "transparent", sticky: false },
});

export interface HeaderAction {
  /** Nome acessível do ícone (ou rótulo visível, quando a ação não tem `icon`). */
  label: string;
  /** Com `href` vira link; sem ele, botão. */
  href?: string;
  onClick?: () => void;
  /** Ícone da ação (todos os breakpoints). Sem ícone, o rótulo aparece em texto. */
  icon?: IconName;
  /** Contador (ex.: notificações não lidas). */
  count?: number;
}

export interface HeaderSearch {
  /** Padrão: "Pesquisar". */
  label?: string;
  onClick: () => void;
}

export interface HeaderProps
  extends Omit<ComponentPropsWithoutRef<"header">, "children">,
    VariantProps<typeof headerVariants> {
  ref?: Ref<HTMLElement>;
  /**
   * Fixa o Header no topo ao rolar (`position: sticky`, `z-sticky`). Pede `scroll-padding-top`
   * de 48px no elemento que rola (por exemplo, `scroll-pt-12` no `<html>`), para o foco não
   * ficar escondido sob o Header (WCAG 2.4.11). O próprio Header compensa esse recuo nos seus
   * controles (`scroll-margin-top: -48px` em todo descendente): focá-los não rola a página.
   * Padrão: `false`.
   */
  sticky?: VariantProps<typeof headerVariants>["sticky"];
  /**
   * Marca. Passe um `<a>` se o logotipo for link para a home: um `<a>` como filho direto
   * recebe o anel de foco do sistema.
   */
  logo?: ReactNode;
  /** Sem ele, o botão de menu não é renderizado. */
  onMenuClick?: () => void;
  /** Estado do menu: anima o hambúrguer em X e define `aria-expanded`. */
  menuOpen?: boolean;
  /** `id` da gaveta controlada (vira `aria-controls` enquanto aberta). */
  menuId?: string;
  /** Padrão: "Abrir menu" / "Fechar menu". */
  menuLabel?: { open?: string; close?: string };
  actions?: HeaderAction[];
  search?: HeaderSearch;
}

const actionText =
  "inline-flex min-h-6 items-center gap-1 whitespace-nowrap text-action leading-5.5 font-normal underline-offset-4 decoration-1";

/**
 * Alvo dos ícones à direita (o botão de menu tem classes próprias, sem hover). Hover e pressionado a 60% de opacidade
 * (D-35); com foco de teclado, a opacidade fica em 100% para o anel manter o contraste (D-34).
 */
const iconTarget = cn(
  "relative inline-flex h-10 min-w-10 items-center justify-center gap-0.5 transition-opacity duration-200 ease-gc hover:opacity-60 active:opacity-60",
  focusOpaque,
);

/** Hambúrguer de 3 linhas (20x13, traço 1px) que vira X quando aberto. */
function MenuGlyph({ open }: { open: boolean }) {
  const line =
    "absolute left-0 h-px w-full bg-current transition-[translate,rotate,opacity] duration-500 ease-gc";
  return (
    <span aria-hidden className="relative block h-3.25 w-5">
      <span className={cn(line, "top-0", open && "translate-y-1.5 rotate-45")} />
      <span className={cn(line, "top-1.5", open && "opacity-0")} />
      <span className={cn(line, "bottom-0", open && "-translate-y-1.5 -rotate-45")} />
    </span>
  );
}

function ActionControl({
  action,
  className,
  children,
  ariaLabel,
}: {
  action: HeaderAction;
  className: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const classes = cn(className, focusRing);
  if (action.href) {
    return (
      <a href={action.href} onClick={action.onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={action.onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}

export function Header({
  ref,
  logo,
  onMenuClick,
  menuOpen = false,
  menuId,
  menuLabel,
  actions = [],
  search,
  variant,
  sticky,
  className,
  ...rest
}: HeaderProps) {
  const searchLabel = search?.label ?? "Pesquisar";

  return (
    <header ref={ref} className={cn(headerVariants({ variant, sticky }), className)} {...rest}>
      <div className="flex h-12 items-center pl-5 pr-3">
        {/* Mesmo layout em todos os breakpoints: menu, logo e ícones à direita. */}
        {onMenuClick && (
          <div className="-ml-2.5 flex shrink-0">
            <button
              type="button"
              onClick={onMenuClick}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? menuId : undefined}
              aria-label={
                menuOpen ? (menuLabel?.close ?? "Fechar menu") : (menuLabel?.open ?? "Abrir menu")
              }
              className={cn("inline-flex size-10 items-center justify-center", focusRing)}
            >
              <MenuGlyph open={menuOpen} />
            </button>
          </div>
        )}

        {logo && (
          // `<a>` filho direto: `inline-flex` faz o contorno envolver o monograma (`span` block)
          // e recebe o mesmo anel de `focusRing` (o slot não controla as classes do link).
          <div
            className={cn(
              "flex min-w-0 items-center",
              "[&>a]:inline-flex [&>a]:outline-none [&>a]:outline-brand-text",
              "[&>a:focus-visible]:outline-solid [&>a:focus-visible]:outline-2 [&>a:focus-visible]:outline-offset-2",
              onMenuClick && "ml-2",
            )}
          >
            {logo}
          </div>
        )}

        {/* Direita: ícones 20px em alvos 40x40. */}
        <div className="ml-auto flex items-center">
          {search && (
            <button
              type="button"
              onClick={search.onClick}
              aria-label={searchLabel}
              className={cn(iconTarget, focusRing)}
            >
              <Icon name="search" />
            </button>
          )}
          {actions.length > 0 && (
            <ul className="flex items-center">
              {actions.map((action) => {
                const name =
                  action.count !== undefined ? `${action.label}, ${action.count}` : action.label;
                return (
                  <li key={action.label}>
                    {action.icon ? (
                      <ActionControl action={action} className={iconTarget} ariaLabel={name}>
                        <Icon name={action.icon} />
                        {action.count !== undefined && (
                          <span aria-hidden className="text-caption">
                            {action.count}
                          </span>
                        )}
                      </ActionControl>
                    ) : (
                      <ActionControl action={action} className={cn(actionText, "min-h-10 px-2")}>
                        {action.label}
                        {action.count !== undefined && <span>{action.count}</span>}
                      </ActionControl>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
