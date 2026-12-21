import { cx } from "./cx.js";
const VARIANT = {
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
};
const SCALE = {
  box: "h-6 w-6",
  field: "px-3 py-2 sm:text-sm w-full",
  roomy: "leading-6 px-3 py-2 text-base w-full",
  selectCompact: "pe-10 ps-3 py-1.5 sm:leading-6 sm:text-sm w-full",
  selectLoose: "leading-6 pe-10 ps-3 py-2 text-base w-full",
  selectRoomy: "pe-10 ps-3 py-2 sm:leading-6 sm:text-sm w-full",
  selectTall: "h-10 px-3 sm:text-sm text-base w-full",
  slider: "h-1.5 w-full",
  tall: "px-3 py-2.5 sm:text-sm text-base w-full",
  wide: "md:text-sm px-2 py-2 text-base w-full",
};
const ROUNDED = {
  lg: "rounded-lg",
  md: "rounded-md",
  sm: "rounded",
  xl: "rounded-xl",
};
const LAYOUT = {
  animated: "duration-150 ease-in-out focus:outline-none transition",
  borderless: "block border-0 focus:ring-2",
  flat: "border-0 focus:outline-offset-0 font-normal",
  none: "focus:outline-none",
  plain: "border-none disabled:cursor-default focus:ring-2 grow",
};
const PADDING = {
  x3: "px-3",
  x4: "px-4",
  y2: "py-2",
};
const TEXT = {
  base: "text-base",
  sm: "text-sm",
};
const FONT = {
  normal: "font-normal",
};
export function Field({
  as: Tag = "input",
  variant,
  scale,
  rounded,
  layout,
  padding,
  fullWidth,
  text,
  font,
  hidden,
  className,
  ...props
}) {
  return (
    <Tag
      className={cx(
        VARIANT[variant],
        SCALE[scale],
        ROUNDED[rounded],
        LAYOUT[layout],
        PADDING[padding],
        fullWidth && "w-full",
        TEXT[text],
        FONT[font],
        hidden && "hidden",
        className,
      )}
      {...props}
    />
  );
}
