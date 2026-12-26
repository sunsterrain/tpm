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
  soft10:
    "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400",
  soft15:
    "bg-slate-100 dark:bg-white/15 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400",
  ringed: "ring-1 ring-inset ring-gray-300 focus:ring-blue-600 text-gray-900 dark:text-white",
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
  filled: "border-none focus:ring-2 focus:ring-blue-600",
  filledInset: "border-none focus:ring-2 focus:ring-inset focus:ring-blue-600",
};

const PADDING = {
  x3: "px-3",
  x4: "px-4",
  y2: "py-2",
  row: "px-3 py-2",
  rowTight: "px-3 py-1.5",
};

const TEXT = {
  base: "text-base",
  sm: "text-sm",
  fine: "text-base sm:text-sm",
};

const FONT = {
  normal: "font-normal",
};

const WEIGHT = {
  medium: "font-medium",
  semibold: "font-semibold",
};

const PS = {
  3: "ps-3",
  4: "ps-4",
  9: "ps-9",
  10: "ps-10",
  "45px": "ps-[45px]",
  "8": "ps-8",
};

const PE = {
  2: "pe-2",
  3: "pe-3",
  8: "pe-8",
  10: "pe-10",
  "6": "pe-6",
};

const MS = {
  auto: "ms-auto",
};

const H = {
  10: "h-10",
  11: "h-11",
  12: "h-12",
};

const W = {
  5: "w-5",
  fit: "w-fit",
};

const LINE = {
  gray: "border border-gray-300 dark:border-gray-500",
  grayZinc: "border border-gray-300 dark:border-zinc-600",
};

const FOCUS_LINE = {
  blue: "focus:ring-blue-500 focus:border-blue-500 dark:focus:border-blue-500 dark:focus:ring-blue-500",
  blueRing: "focus:ring-blue-500 focus:border-blue-500",
  none: "focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:outline-none",
};

const FILL = {
  zincDark: "dark:bg-zinc-700",
  slate: "bg-slate-100 dark:bg-white/10",
  clear: "bg-transparent",
  zincDeepDark: "dark:bg-zinc-800",
  slatePlain: "bg-slate-100",
};

const TONE = {
  strong: "text-slate-900 dark:text-white",
  gray: "text-gray-900 dark:text-white",
};

const HINT = {
  slate: "placeholder:text-slate-600 dark:placeholder:text-slate-400",
  slateLight: "placeholder:text-slate-400",
};

const DIMMED_WHEN_DISABLED = {
  dark: "dark:disabled:bg-gray-700 dark:disabled:text-neutral-500 dark:disabled:opacity-50",
};

const PY = {
  1: "py-1",
  2: "py-2",
  3: "py-3",
  1.5: "py-1.5",
  2.5: "py-2.5",
  px: "py-px",
  "4": "py-4",
};

const PX = {
  2: "px-2",
  3: "px-3",
  "0.5": "px-0.5",
};

const MT = {
  1: "mt-1",
  2: "mt-2",
  4: "mt-4",
};

const LEADING = {
  6: "leading-6",
  normal: "leading-normal",
  sm6: "sm:leading-6",
};

const CHECK = {
  blue: "h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600",
};

const LINE_COLOR = {
  gray300: "border-gray-300",
  slate: "border-slate-300",
  "dark white/20": "dark:border-white/20",
  "dark gray-600": "dark:border-gray-600",
  "dark gray-500": "dark:border-gray-500",
  "dark zinc-500": "dark:border-zinc-500",
};

const FOCUS_RING = {
  blueStrong: "focus:ring-blue-600",
  blue: "focus:ring-blue-500",
  "dark blue-500": "dark:focus:ring-blue-500",
  "0": "focus:ring-0",
  "2": "focus:ring-2",
};

const FOCUS_LINE_DARK = {
  blue: "dark:focus:border-blue-500",
  blueStrong: "focus:border-blue-600 dark:focus:border-blue-600",
};

const SCALE_SM = {
  sm: "sm:text-sm",
};

const DISABLED_TONE = {
  gray: "disabled:text-gray-500",
};

const DISABLED_OPACITY = {
  50: "disabled:opacity-50",
};

const DISABLED_CURSOR = {
  default: "disabled:cursor-default",
};

const P = {
  2: "p-2",
  3: "p-3",
};

export const FIELD_LOOKS = {
  variant: VARIANT,
  scale: SCALE,
  rounded: ROUNDED,
  layout: LAYOUT,
  padding: PADDING,
  fullWidth: "w-full",
  text: TEXT,
  font: FONT,
  hidden: "hidden",
  grow: "flex-1",
  weight: WEIGHT,
  fixedSize: "resize-none",
  greyWhenDisabled: "disabled:bg-gray-200 disabled:text-neutral-400",
  borderless: "border-none",
  ps: PS,
  pe: PE,
  ms: MS,
  h: H,
  w: W,
  line: LINE,
  focusLine: FOCUS_LINE,
  fill: FILL,
  tone: TONE,
  hint: HINT,
  dimmedWhenDisabled: DIMMED_WHEN_DISABLED,
  centered: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
  py: PY,
  px: PX,
  mt: MT,
  leading: LEADING,
  fullHeight: "h-full",
  block: "block",
  mono: "font-mono",
  noBorder: "border-0",
  plainLook: "appearance-none",
  growWide: "flex-grow",
  minZero: "min-w-0",
  lifted: "shadow-sm",
  check: CHECK,
  lineColor: LINE_COLOR,
  bordered: "border",
  focusRing: FOCUS_RING,
  focusLineDark: FOCUS_LINE_DARK,
  scaleSm: SCALE_SM,
  disabledTone: DISABLED_TONE,
  disabledOpacity: DISABLED_OPACITY,
  disabledCursor: DISABLED_CURSOR,
  p: P,
  noShrink: "shrink-0",
  italic: "italic",
  wSm: { auto: "sm:w-auto" },
  me: { "2": "me-2" },
  position: { relative: "relative" },
  minHeight: { "36px": "min-h-[36px]" },
  maxHeight: { "500px": "max-h-[500px]" },
  ring: { "2": "ring-2" },
  ringLine: { "blue-600": "ring-blue-600" },
  growToFill: "grow",
  spanCols: { "start-1": "col-start-1" },
  spanRows: { "start-1": "row-start-1" },
  placeholderOpacity: { "50": "placeholder:opacity-50" },
  minWidth: { "80px": "min-w-[80px]" },
  cursor: { pointer: "cursor-pointer" },
};
