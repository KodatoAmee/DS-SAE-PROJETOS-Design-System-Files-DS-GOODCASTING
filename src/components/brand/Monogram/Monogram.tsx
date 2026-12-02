import type { ComponentPropsWithRef, ComponentPropsWithoutRef } from "react";
import { cn } from "../../../lib/cn";
import monogramWhite from "../../../assets/brand/gd-casting.svg";
import monogramBlack from "../../../assets/brand/gd-casting-preto.svg";
import monogramFullWhite from "../../../assets/brand/gd-casting-completa.svg";
import monogramFullBlack from "../../../assets/brand/gd-casting-completa-preto.svg";

const sources = {
  simbolo: { preto: monogramBlack, branco: monogramWhite },
  completa: { preto: monogramFullBlack, branco: monogramFullWhite },
} as const;

/** Cores do monograma, mais `auto`, que segue o tema. */
export type MonogramTone = "auto" | keyof (typeof sources)["simbolo"];

/** Formas do monograma: só o símbolo ou a marca completa (símbolo, "Casting" e ®). */
export type MonogramVariant = keyof typeof sources;

/** Atributos repassados às `<img>`. */
export type MonogramImageProps = Pick<
  ComponentPropsWithoutRef<"img">,
  "loading" | "decoding" | "crossOrigin" | "referrerPolicy" | "fetchPriority"
>;

/**
 * Atributos do `<span>` raiz: `className`, `style`, `id`, `ref`, `hidden`, `data-*`, `aria-*` e eventos.
 * `onLoad`/`onError` ficam de fora porque não disparam num `<span>`.
 */
export type MonogramWrapperProps = Omit<
  ComponentPropsWithRef<"span">,
  "children" | "onLoad" | "onLoadCapture" | "onError" | "onErrorCapture"
>;

export interface MonogramProps extends MonogramWrapperProps, MonogramImageProps {
  /**
   * `auto`: preto no claro, branco no escuro (segue o `[data-theme]` mais próximo).
   * `preto`: sobre fundo claro. `branco`: sobre fundo escuro ou de cor.
   */
  tone?: MonogramTone;
  /**
   * `simbolo`: só o ícone GD, para espaços pequenos. `completa`: símbolo com "Casting" e ®;
   * use em tamanhos grandes, porque "Casting" fica ilegível pequeno.
   */
  variant?: MonogramVariant;
  /** Largura em px. Padrão 120. Sem piso: o brandbook não define mínimo para o monograma (valor pendente). */
  width?: number;
  /** Texto alternativo. Vazio quando o monograma é decorativo ao lado do nome. */
  alt?: string;
}

/**
 * Monograma GD Casting® (vetores oficiais da marca). O símbolo serve a espaços pequenos: avatar,
 * favicon, ícone do app, telas de acesso. A versão `completa` inclui "Casting" e ®, ilegíveis em
 * tamanho pequeno: use só em tamanhos grandes. A largura mínima ainda está pendente da marca.
 * Não alterar cor, proporção nem aplicar efeitos.
 *
 * Renderiza um `<span>` raiz (`block`, largura do conteúdo) com as imagens dentro. Em `auto` há duas
 * `<img>` e o tema decide qual aparece (`--gc-show-on-light` e `--gc-show-on-dark`); a oculta sai da
 * árvore de acessibilidade.
 */
export function Monogram({
  tone = "auto",
  variant = "simbolo",
  width = 120,
  alt = "GD Casting",
  className,
  loading,
  decoding,
  crossOrigin,
  referrerPolicy,
  fetchPriority,
  ...rest
}: MonogramProps) {
  const src = sources[variant];
  const img = {
    alt,
    width,
    draggable: false,
    className: "block h-auto",
    loading,
    decoding,
    crossOrigin,
    referrerPolicy,
    fetchPriority,
  };

  return (
    <span className={cn("block w-fit select-none", className)} {...rest}>
      {tone === "auto" ? (
        <>
          <img src={src.preto} {...img} style={{ display: "var(--gc-show-on-light, block)" }} />
          <img src={src.branco} {...img} style={{ display: "var(--gc-show-on-dark, none)" }} />
        </>
      ) : (
        <img src={src[tone]} {...img} />
      )}
    </span>
  );
}
