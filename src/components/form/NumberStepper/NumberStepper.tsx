import { useId, type ComponentPropsWithoutRef, type Ref } from "react";
import { cva } from "class-variance-authority";
import { cn, focusOpaque, focusRing } from "../../../lib/cn";
import { Icon, type IconName } from "../../icon";
import { useControllableState } from "../FormField/field";

const stepButton = cva(
  [
    "inline-flex shrink-0 items-center justify-center rounded-control text-content",
    "transition-opacity duration-200 ease-gc hover:opacity-60 active:opacity-60",
    "aria-disabled:cursor-not-allowed aria-disabled:text-content-disabled aria-disabled:hover:opacity-100 aria-disabled:active:opacity-100",
    focusRing,
    focusOpaque,
  ],
  {
    variants: {
      size: {
        /** 32px. */
        s: "size-8",
        /** 44px: alvo de toque. */
        m: "size-11",
      },
    },
    defaultVariants: { size: "s" },
  },
);

interface StepButtonProps extends ComponentPropsWithoutRef<"button"> {
  icon: IconName;
  size: "s" | "m";
  inactive: boolean;
}

/**
 * Botão de ícone local. Usa `aria-disabled` (e não `disabled`) para não perder o foco
 * quando o limite é atingido com o teclado.
 */
function StepButton({ icon, size, inactive, onClick, className, ...rest }: StepButtonProps) {
  return (
    <button
      type="button"
      aria-disabled={inactive || undefined}
      onClick={(event) => {
        if (inactive) return;
        onClick?.(event);
      }}
      className={cn(stepButton({ size }), className)}
      {...rest}
    >
      <Icon name={icon} size={16} />
    </button>
  );
}

export interface NumberStepperProps
  extends Omit<ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange" | "children"> {
  ref?: Ref<HTMLDivElement>;
  /** Valor controlado. */
  value?: number;
  /** Valor inicial (não controlado). Padrão: `min`. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Padrão 1. */
  min?: number;
  /** Sem limite se ausente. */
  max?: number;
  /**
   * Padrão 1. "+" e "−" somam ou subtraem `step` ao valor atual, sem encaixá-lo na grade `min + n × step`:
   * com `step` 1, 0,5 vai a 1,5 e a −0,5 (limitado por `min`/`max`).
   */
  step?: number;
  /** `s` = botões de 32px; `m` = 44px (toque). Padrão `s`. */
  size?: "s" | "m";
  disabled?: boolean;
  /** Unidade depois do valor ("cm", "anos"). */
  unit?: string;
  /** Nome acessível do grupo. Padrão "Valor". */
  label?: string;
  /** Rótulos dos botões. */
  decrementLabel?: string;
  incrementLabel?: string;
  /** Com `name`, envia o valor num `<input type="hidden">`. */
  name?: string;
}

/** Casas decimais de um número (`0.1` → 1, `1.25` → 2, `1e-7` → 7). */
function decimalPlaces(n: number) {
  const [mantissa, exponent] = String(n).split("e-");
  const fraction = mantissa.split(".")[1]?.length ?? 0;
  return fraction + (exponent ? Number(exponent) : 0);
}

/** Contador `−  170 cm  +` para números curtos do perfil: altura, idade, anos de experiência, vagas. */
export function NumberStepper({
  ref,
  value,
  min = 1,
  max,
  step = 1,
  defaultValue,
  onValueChange,
  size = "s",
  disabled = false,
  label = "Valor",
  unit,
  decrementLabel = "Diminuir",
  incrementLabel = "Aumentar",
  name,
  className,
  ...rest
}: NumberStepperProps) {
  const valueId = useId();
  const [current, setCurrent] = useControllableState(value, defaultValue ?? min, onValueChange);
  const clamp = (n: number) => Math.min(max ?? Number.POSITIVE_INFINITY, Math.max(min, n));
  // Arredonda pelas casas de `step`, `min`, `max` e do valor atual: 0.1 + 0.2 dá 0.3, não 0.30000000000000004, e um
  // valor fora da grade não perde casas (1.5 + 1 dá 2.5, não 3). Teto de 20 casas: acima disso o `toLocaleString`
  // abaixo lança RangeError (mínimo de casas maior que o máximo). `|| 0` troca o -0 (0.6 − 1 arredondado) por 0.
  const places = Math.min(
    20,
    Math.max(
      decimalPlaces(step),
      decimalPlaces(min),
      decimalPlaces(current),
      max != null ? decimalPlaces(max) : 0,
    ),
  );
  // Os botões somam ou subtraem `step` ao valor atual; não encaixam o valor na grade `min + n × step`.
  const stepTo = (n: number) => setCurrent(clamp(Number(n.toFixed(places)) || 0));
  // Vírgula decimal (pt-BR) e casas fixas; inteiros saem como antes.
  const display = current.toLocaleString("pt-BR", {
    minimumFractionDigits: places,
    maximumFractionDigits: 20,
    useGrouping: false,
  });
  const atMin = disabled || current <= min;
  const atMax = disabled || (max !== undefined && current >= max);

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      aria-disabled={disabled || undefined}
      className={cn("inline-flex items-center", className)}
      {...rest}
    >
      <StepButton
        icon="minus"
        size={size}
        inactive={atMin}
        aria-label={decrementLabel}
        aria-controls={valueId}
        onClick={() => stepTo(current - step)}
      />
      <output
        id={valueId}
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          "min-w-12 px-2 text-center text-action font-medium tabular-nums",
          disabled ? "text-content-disabled" : "text-content",
        )}
      >
        {display}
        {unit && <span className="ml-1 text-label text-content-mid">{unit}</span>}
      </output>
      <StepButton
        icon="plus"
        size={size}
        inactive={atMax}
        aria-label={incrementLabel}
        aria-controls={valueId}
        onClick={() => stepTo(current + step)}
      />
      {name && <input type="hidden" name={name} value={current} disabled={disabled} />}
    </div>
  );
}
