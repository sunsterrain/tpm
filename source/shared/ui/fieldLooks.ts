import { joinClassNames } from "../utils/joinClassNames.ts";

/** Colours and border of a field. */
export const FIELD_VARIANTS = {
  dark: "bg-slate-100 dark:bg-slate-950 dark:text-white focus:outline-blue-600 text-slate-900",
  filled: "bg-neutral-200 border-transparent",
  inset:
    "bg-slate-100 dark:bg-white/10 dark:placeholder:text-slate-400 dark:text-white disabled:bg-gray-200 disabled:text-neutral-400 focus:ring-blue-600 focus:ring-inset placeholder:text-slate-600 text-slate-900",
  insetSelect:
    "bg-slate-100 dark:bg-white/10 dark:placeholder:text-slate-400 dark:text-white disabled:bg-gray-200 disabled:text-neutral-400 focus:ring-blue-600 placeholder:text-slate-600 text-slate-900",
  outlined:
    "border border-gray-300 dark:bg-zinc-800 dark:border-gray-700 dark:focus:border-blue-500 focus:border-blue-500",
  raised:
    "border border-gray-300 dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600 focus:border-blue-500 focus:ring-blue-500 shadow-sm",
  raisedLight:
    "border border-gray-300 dark:bg-zinc-700 focus:border-blue-500 focus:ring-blue-500 shadow-sm",
  ringGray:
    "dark:bg-zinc-700 dark:focus:ring-blue-600 dark:ring-gray-500 dark:text-white focus:ring-blue-600 ring-1 ring-gray-300 ring-inset text-gray-900",
  ringGrayDim:
    "dark:bg-zinc-700 dark:focus:ring-blue-600 dark:ring-gray-600 dark:text-white focus:ring-blue-600 ring-1 ring-gray-300 ring-inset text-gray-900",
  ringGrayPlain:
    "dark:bg-zinc-700 dark:text-white focus:ring-blue-600 ring-1 ring-gray-300 ring-inset text-gray-900",
  ringSlate:
    "dark:bg-zinc-800 dark:focus:ring-blue-500 dark:ring-white/20 dark:text-white focus:ring-blue-600 ring-1 ring-inset ring-slate-200 text-slate-900",
  soft: "bg-slate-100 border border-slate-400",
  soft10:
    "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400",
  soft15:
    "bg-slate-100 dark:bg-white/15 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400",
  ringed: "ring-1 ring-inset ring-gray-300 focus:ring-blue-600 text-gray-900 dark:text-white",
};

/** Text size and padding of a field. */
export const FIELD_SCALES = {
  box: "h-6 w-6",
  field: "px-3 py-2 sm:text-sm w-full",
  roomy: "leading-6 px-3 py-2 text-base w-full",
  rounded:
    "rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50",
  selectCompact: "pe-10 ps-3 py-1.5 sm:leading-6 sm:text-sm w-full",
  selectLoose: "leading-6 pe-10 ps-3 py-2 text-base w-full",
  selectRoomy: "pe-10 ps-3 py-2 sm:leading-6 sm:text-sm w-full",
  selectTall: "h-10 px-3 sm:text-sm text-base w-full",
  slider: "h-1.5 w-full",
  tall: "px-3 py-2.5 sm:text-sm text-base w-full",
  wide: "md:text-sm px-2 py-2 text-base w-full",
};

export const FIELD_LAYOUTS = {
  animated: "duration-150 ease-in-out focus:outline-none transition",
  borderless: "block border-0 focus:ring-2",
  flat: "border-0 focus:outline-offset-0 font-normal",
  none: "focus:outline-none",
  plain: "border-none disabled:cursor-default focus:ring-2 grow",
  filled: "border-none focus:ring-2 focus:ring-blue-600",
  filledInset: "border-none focus:ring-2 focus:ring-inset focus:ring-blue-600",
};

export interface FieldLooks {
  variant?: keyof typeof FIELD_VARIANTS | false | null;
  scale?: keyof typeof FIELD_SCALES;
  layout?: keyof typeof FIELD_LAYOUTS;
  className?: string;
}

export function fieldClassNames({ variant, scale, layout, className }: FieldLooks) {
  return joinClassNames(
    variant && FIELD_VARIANTS[variant],
    scale && FIELD_SCALES[scale],
    layout && FIELD_LAYOUTS[layout],
    className,
  );
}
