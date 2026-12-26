import {
  CARD_BORDER_CLASS,
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "./AccountFormStyles.ts";
// What the props of Stack (and Row, Column, Box) stand for: a string for a flag, an object for a choice.
const SURFACE = {
  errorNotice: ERROR_NOTICE_CLASS,
  warningNotice: WARNING_NOTICE_CLASS,
  borderedCard: CARD_BORDER_CLASS,
  panel: "bg-slate-50 dark:bg-white/10 p-4 rounded-xl",
};

const LAYOUT = {
  column: "flex flex-col",
  grid: "grid",
  inline: "inline-flex",
  row: "flex",
  wrap: "flex flex-wrap",
  columnReverse: "flex flex-col-reverse",
  inlineBlock: "inline-block",
  block: "block",
};

const ALIGN = {
  center: "items-center",
  end: "items-end",
  start: "items-start",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

const JUSTIFY = {
  between: "justify-between",
  center: "justify-center",
  end: "justify-end",
  start: "justify-start",
};

const GAP = {
  0: "gap-0",
  0.5: "gap-0.5",
  1: "gap-1",
  1.5: "gap-1.5",
  10: "gap-10",
  2: "gap-2",
  2.5: "gap-2.5",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  px: "gap-px",
};

const SPACE = {
  0.5: "space-y-0.5",
  1: "space-y-1",
  1.5: "space-y-1.5",
  10: "space-y-10",
  12: "space-y-12",
  2: "space-y-2",
  3: "space-y-3",
  4: "space-y-4",
  5: "space-y-5",
  6: "space-y-6",
  8: "space-y-8",
};

const POSITION = {
  absolute: "absolute",
  relative: "relative",
  fixed: "fixed",
  sticky: "sticky",
};

const PADDING = {
  0: "p-0",
  0.5: "p-0.5",
  1: "p-1",
  1.5: "p-1.5",
  2: "p-2",
  2.5: "p-2.5",
  3: "p-3",
  4: "p-4",
  6: "p-6",
  8: "p-8",
  "7": "p-7",
};

const ROUNDED = {
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
  sm: "rounded-sm",
  xl: "rounded-xl",
  base: "rounded",
  tenPx: "rounded-[10px]",
  "9px": "rounded-[9px]",
  "13px": "rounded-[13px]",
  "23px": "rounded-[23px]",
};

const TEXT_SIZE = {
  base: "text-base",
  lg: "text-lg",
  sm: "text-sm",
  xl: "text-xl",
  xs: "text-xs",
  fine: "text-[11px]",
  "2xl": "text-2xl",
  field: "text-base sm:text-sm",
  "5xl": "text-5xl",
  "7xl": "text-7xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
};

const TEXT_ALIGN = {
  center: "text-center",
  end: "text-end",
  start: "text-start",
};

const WEIGHT = {
  bold: "font-bold",
  medium: "font-medium",
  normal: "font-normal",
  semibold: "font-semibold",
  extrabold: "font-extrabold",
};

const COLUMNS_AT = {
  2: "@[1000px]:grid-cols-2",
  3: "@[1000px]:grid-cols-3",
};

const COLUMNS_AT1500 = {
  4: "@[1500px]:grid-cols-4",
};

const COLUMNS_AT288 = {
  2: "@[288px]:grid-cols-2",
};

const GAP_AT = {
  4: "@[380px]:gap-4",
};

const GAP_AT400 = {
  2: "@[400px]:gap-2",
};

const COLUMNS_AT512 = {
  3: "@[512px]:grid-cols-3",
};

const COLUMNS_AT540 = {
  5: "@[540px]:grid-cols-5",
};

const COLUMNS_AT550 = {
  3: "@[550px]:grid-cols-3",
};

const GAP_AT600 = {
  4: "@[600px]:gap-4",
};

const COLUMNS_AT600 = {
  3: "@[600px]:grid-cols-3",
};

const PADDING_AT = {
  5: "@[600px]:p-5",
};

const SPACE_AT = {
  4: "@[600px]:space-y-4",
  8: "@[600px]:space-y-8",
};

const COLUMNS_AT700 = {
  2: "@[700px]:grid-cols-2",
};

const COLUMNS_AT750 = {
  2: "@[750px]:grid-cols-2",
};

const PX_AT = {
  2: "@[750px]:px-2",
};

const COLUMNS_AT860 = {
  2: "@[860px]:grid-cols-2",
};

const MT_AT = {
  16: "@[860px]:mt-16",
};

const GAP_X = {
  0: "gap-x-0",
  0.5: "gap-x-0.5",
  1: "gap-x-1",
  1.5: "gap-x-1.5",
  10: "gap-x-10",
  2: "gap-x-2",
  3: "gap-x-3",
  4: "gap-x-4",
  5: "gap-x-5",
  6: "gap-x-6",
};

const GAP_Y = {
  1: "gap-y-1",
  1.5: "gap-y-1.5",
  2: "gap-y-2",
  3: "gap-y-3",
  4: "gap-y-4",
  6: "gap-y-6",
};

const COLUMNS = {
  1: "grid-cols-1",
  12: "grid-cols-12",
  2: "grid-cols-2",
  3: "grid-cols-3",
  6: "grid-cols-6",
  "minmax(0,45fr) minmax(0,55fr)": "grid-cols-[minmax(0,45fr)_minmax(0,55fr)]",
};

const GAP_LG = {
  1: "lg:gap-1",
  4: "lg:gap-4",
  6: "lg:gap-6",
};

const COLUMNS_LG = {
  2: "lg:grid-cols-2",
  4: "lg:grid-cols-4",
};

const PX_LG = {
  8: "lg:px-8",
};

const PY_LG = {
  4: "lg:py-4",
};

const MARGIN_BOTTOM = {
  0.5: "mb-0.5",
  1: "mb-1",
  1.5: "mb-1.5",
  10: "mb-10",
  2: "mb-2",
  20: "mb-20",
  3: "mb-3",
  4: "mb-4",
  5: "mb-5",
  6: "mb-6",
  8: "mb-8",
};

const GAP_MD = {
  10: "md:gap-10",
  "2": "md:gap-2",
};

const GAP_X_MD = {
  2: "md:gap-x-2",
  4: "md:gap-x-4",
};

const COLUMNS_MD = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
};

const MT_MD = {
  0: "md:mt-0",
};

const PADDING_MD = {
  2.5: "md:p-2.5",
};

const PX_MD = {
  10: "md:px-10",
  8: "md:px-8",
  "20": "md:px-20",
  "1": "md:px-1",
};

const PY_MD = {
  10: "md:py-10",
};

const SPACE_MD = {
  12: "md:space-y-12",
};

const MARGIN_TOP = {
  0.5: "mt-0.5",
  1: "mt-1",
  1.5: "mt-1.5",
  10: "mt-10",
  12: "mt-12",
  14: "mt-14",
  2: "mt-2",
  20: "mt-20",
  24: "mt-24",
  3: "mt-3",
  4: "mt-4",
  5: "mt-5",
  6: "mt-6",
  8: "mt-8",
  "-4": "-mt-4",
  "-2": "-mt-2",
  "-6": "-mt-6",
  "-5": "-mt-5",
};

const MARGIN_X = {
  0: "mx-0",
  2: "mx-2",
  3: "mx-3",
  4: "mx-4",
  auto: "mx-auto",
  "-4": "-mx-4",
  "-2": "-mx-2",
};

const MARGIN_Y = {
  1: "my-1",
  10: "my-10",
  2: "my-2",
  3: "my-3",
  4: "my-4",
  5: "my-5",
  8: "my-8",
  "0": "my-0",
  "6": "my-6",
};

const PADDING_BOTTOM = {
  0.5: "pb-0.5",
  1: "pb-1",
  1.5: "pb-1.5",
  10: "pb-10",
  12: "pb-12",
  2: "pb-2",
  20: "pb-20",
  24: "pb-24",
  3: "pb-3",
  4: "pb-4",
  5: "pb-5",
  6: "pb-6",
  8: "pb-8",
  safe: "pb-safe",
  "--workspace-height": "pb-[--workspace-height]",
};

const PADDING_TOP = {
  0.5: "pt-0.5",
  1: "pt-1",
  10: "pt-10",
  16: "pt-16",
  2: "pt-2",
  2.5: "pt-2.5",
  28: "pt-28",
  3: "pt-3",
  3.5: "pt-3.5",
  4: "pt-4",
  5: "pt-5",
  6: "pt-6",
  8: "pt-8",
  "calc(50svh-200px)": "pt-[calc(50svh-200px)]",
  "24": "pt-24",
  "0": "pt-0",
  "12": "pt-12",
};

const PADDING_X = {
  0.5: "px-0.5",
  1: "px-1",
  1.5: "px-1.5",
  10: "px-10",
  2: "px-2",
  2.5: "px-2.5",
  3: "px-3",
  3.5: "px-3.5",
  4: "px-4",
  5: "px-5",
  6: "px-6",
};

const PADDING_Y = {
  0.5: "py-0.5",
  1: "py-1",
  1.5: "py-1.5",
  10: "py-10",
  14: "py-14",
  16: "py-16",
  2: "py-2",
  2.5: "py-2.5",
  3: "py-3",
  32: "py-32",
  4: "py-4",
  6: "py-6",
  8: "py-8",
  "20": "py-20",
  "28": "py-28",
  "3.5": "py-3.5",
};

const GAP_SM = {
  1: "sm:gap-1",
  16: "sm:gap-16",
  2: "sm:gap-2",
  3: "sm:gap-3",
  4: "sm:gap-4",
  5: "sm:gap-5",
  6: "sm:gap-6",
  8: "sm:gap-8",
};

const GAP_X_SM = {
  0.5: "sm:gap-x-0.5",
  2: "sm:gap-x-2",
  2.5: "sm:gap-x-2.5",
};

const GAP_Y_SM = {
  10: "sm:gap-y-10",
  3: "sm:gap-y-3",
  "2": "sm:gap-y-2",
};

const COLUMNS_SM = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  "minmax(0,1fr)": "sm:grid-cols-[minmax(0,1fr)]",
};

const MB_SM = {
  12: "sm:mb-12",
  6: "sm:mb-6",
};

const MT_SM = {
  0: "sm:mt-0",
  10: "sm:mt-10",
  16: "sm:mt-16",
  2: "sm:mt-2",
  24: "sm:mt-24",
  6: "sm:mt-6",
  "-6": "sm:-mt-6",
};

const PADDING_SM = {
  0: "sm:p-0",
  10: "sm:p-10",
  16: "sm:p-16",
  2: "sm:p-2",
  4: "sm:p-4",
  5: "sm:p-5",
  6: "sm:p-6",
  8: "sm:p-8",
};

const PX_SM = {
  4: "sm:px-4",
  6: "sm:px-6",
  8: "sm:px-8",
};

const PY_SM = {
  10: "sm:py-10",
  16: "sm:py-16",
  20: "sm:py-20",
  "4": "sm:py-4",
};

const SPACE_SM = {
  16: "sm:space-y-16",
  2: "sm:space-y-2",
  6: "sm:space-y-6",
  7: "sm:space-y-7",
};

const SPACE_X = {
  1: "space-x-1",
  2: "space-x-2",
  3: "space-x-3",
  4: "space-x-4",
};

const COLUMNS_XL = {
  3: "xl:grid-cols-3",
  5: "xl:grid-cols-5",
};

const COLUMNS_XS = {
  2: "xs:grid-cols-2",
};

const OVERFLOW = {
  auto: "overflow-auto",
  hidden: "overflow-hidden",
  xAuto: "overflow-x-auto",
  yAuto: "overflow-y-auto",
  visible: "overflow-visible",
};

const CURSOR = {
  default: "cursor-default",
  pointer: "cursor-pointer",
  resize: "cursor-col-resize",
  grab: "cursor-grab",
};

const TONE = {
  strong: "text-slate-900 dark:text-white",
  heading: "text-slate-700 dark:text-slate-200",
  label: "text-slate-700 dark:text-slate-300",
  body: "text-slate-600 dark:text-slate-400",
  bodyLight: "text-slate-600 dark:text-slate-300",
  soft: "text-slate-500 dark:text-slate-400",
  faint: "text-slate-400 dark:text-slate-500",
  gray: "text-gray-600 dark:text-gray-400",
  grayLight: "text-gray-600 dark:text-gray-300",
  grayMuted: "text-gray-500 dark:text-gray-400",
  grayStrong: "text-gray-900 dark:text-white",
  grayLabel: "text-gray-700 dark:text-gray-300",
  captionGray: "text-gray-500",
  captionSlate: "text-slate-600",
  danger: "text-red-600 dark:text-red-400",
  error: "text-red-500",
  link: "text-blue-600 dark:text-blue-400",
  accentLight: "text-blue-500",
  positive: "text-green-600 dark:text-green-400",
  successLight: "text-green-500",
  warning: "text-orange-500",
  white: "text-white",
  black: "text-black dark:text-white",
  grayBody: "text-gray-700 dark:text-gray-200",
  slateStrong: "text-slate-900",
  slateBody: "text-slate-700",
  slateMuted: "text-slate-500",
  grayFaint: "text-gray-400",
  grayPlain: "text-gray-700",
  grayPale: "text-gray-300",
  red: "text-red-600",
  blackPlain: "text-black",
  dangerInk: "text-red-700 dark:text-red-400",
  dangerStrong: "text-red-800 dark:text-red-300",
  dangerSoft: "text-red-700 dark:text-red-300",
  warningInk: "text-yellow-800 dark:text-yellow-200",
  amberInk: "text-amber-800 dark:text-amber-200",
  whiteSoft: "text-white/80",
  whiteFaint: "text-white/50",
  "gray-800": "text-gray-800",
  "slate-400": "text-slate-400",
};

const LINE = {
  slate: "border-slate-200 dark:border-slate-700",
  slateGlass: "border-slate-200 dark:border-white/10",
  slateGlassStrong: "border-slate-200 dark:border-white/20",
  gray: "border-gray-200 dark:border-gray-700",
  grayMid: "border-gray-200 dark:border-gray-600",
  grayStrong: "border-gray-300 dark:border-gray-600",
  zinc: "border-gray-200 dark:border-zinc-700",
  light: "border-gray-200",
  medium: "border-gray-300",
  slateLight: "border-slate-200",
  glass: "border-slate-900/10 dark:border-white/10",
  danger: "border-red-200",
  grayFaint: "border-gray-100",
  blue: "border-blue-500",
  blueStrong: "border-blue-600",
  yellow: "border-yellow-400 dark:border-yellow-400/60",
  yellowSoft: "border-yellow-200 dark:border-yellow-800",
  blueSoft: "border-blue-200 dark:border-blue-800",
  redSoft: "border-red-200 dark:border-red-800",
  greenSoft: "border-green-200 dark:border-green-800",
  grayZincStrong: "border-gray-300 dark:border-zinc-600",
  "dark zinc-600": "dark:border-zinc-600",
  "dark zinc-700": "dark:border-zinc-700",
};

const FILL = {
  page: "bg-white dark:bg-zinc-900",
  raised: "bg-white dark:bg-zinc-800",
  glass: "bg-white dark:bg-white/5",
  glassStrong: "bg-white dark:bg-white/10",
  mist: "bg-slate-50 dark:bg-white/5",
  slate: "bg-slate-100 dark:bg-white/10",
  slateSoft: "bg-slate-100 dark:bg-white/5",
  gray: "bg-gray-200 dark:bg-gray-700",
  grayLight: "bg-gray-100 dark:bg-gray-800",
  blue: "bg-blue-50 dark:bg-blue-500/10",
  red: "bg-red-50 dark:bg-red-500/10",
  dot: "bg-red-500",
  accent: "bg-blue-600",
  white: "bg-white",
  popup: "bg-white dark:bg-[--main-dark-popup-color]",
  main: "bg-white dark:bg-[--main-dark-color]",
  slateMist: "bg-slate-100",
  grayMist: "bg-gray-100",
  grayFaint: "bg-gray-50",
  warning: "bg-yellow-50",
  danger: "bg-red-50",
  slateGlass: "bg-slate-900/10 dark:bg-white/10",
  slateGlassStrong: "bg-slate-900/20 dark:bg-white/20",
  slateGlassRow: "bg-slate-900/10 dark:bg-white/20",
  slateFaint: "bg-slate-50",
  slatePlain: "bg-slate-200",
  grayDim: "bg-gray-100 dark:bg-gray-700",
  grayZinc: "bg-gray-100 dark:bg-zinc-800",
  grayDeep: "bg-gray-200 dark:bg-gray-600",
  whiteGray: "bg-white dark:bg-gray-700",
  codeGray: "bg-gray-50 dark:bg-gray-900",
  black: "bg-black",
  green: "bg-green-500",
  greenStrong: "bg-green-600",
  orange: "bg-orange-500",
  inkFaint: "bg-slate-900/5",
  whiteGlass: "bg-white/10",
  whiteGlassStrong: "bg-white/20",
  blueSoft: "bg-blue-50 dark:bg-blue-900/20",
  blueGlassStrong: "bg-blue-50 dark:bg-blue-500/20",
  redSoft: "bg-red-50 dark:bg-red-900/20",
  yellowSoft: "bg-yellow-50 dark:bg-yellow-900/20",
  greenSoft: "bg-green-50 dark:bg-green-900/20",
  "gray-500": "bg-gray-500",
  "blue-500": "bg-blue-500",
  "blue-500/30": "bg-blue-500/30",
  "blue-50 | blue-400/20": "bg-blue-50 dark:bg-blue-400/20",
  "slate-200/70 | white/10": "bg-slate-200/70 dark:bg-white/10",
};

const LAYER = {
  10: "z-10",
  20: "z-20",
  30: "z-30",
  40: "z-40",
  50: "z-50",
  60: "z-[60]",
  70: "z-[70]",
  100: "z-[100]",
  "9999": "z-[9999]",
  "5": "z-[5]",
  "-10": "-z-10",
};

const EDGES = {
  all: "inset-0",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
  row: "inset-y-0",
  topEnd: "top-0 end-0",
  topStart: "top-0 start-0",
  bottomEnd: "bottom-0 end-0",
  bottomStart: "bottom-0 start-0",
  end: "end-0",
  start: "start-0",
};

const SHADOW = {
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl",
  "2xl": "shadow-2xl",
  base: "shadow",
};

const TRANSITION = {
  all: "transition-all",
  colors: "transition-colors",
  opacity: "transition-opacity",
  some: "transition",
  width: "transition-[width]",
  "width,flex-basis,opacity,transform": "transition-[width,flex-basis,opacity,transform]",
};

const BOX = {
  2: "h-2 w-2",
  3: "h-3 w-3",
  4: "h-4 w-4",
  5: "h-5 w-5",
  6: "h-6 w-6",
  7: "h-7 w-7",
  8: "h-8 w-8",
  9: "h-9 w-9",
  10: "h-10 w-10",
  12: "h-12 w-12",
  14: "h-14 w-14",
  16: "h-16 w-16",
  1.5: "h-1.5 w-1.5",
  "48": "w-48 h-48",
  "1px": "w-[1px] h-[1px]",
  "3.5": "w-3.5 h-3.5",
};

const LEADING = {
  5: "leading-5",
  6: "leading-6",
  none: "leading-none",
  tight: "leading-tight",
  "4": "leading-4",
  normal: "leading-normal",
};

const PADDING_START = {
  0: "ps-0",
  1: "ps-1",
  2: "ps-2",
  3: "ps-3",
  4: "ps-4",
  5: "ps-5",
  6: "ps-6",
  7: "ps-7",
  10: "ps-10",
  12: "ps-12",
  0.5: "ps-0.5",
  1.5: "ps-1.5",
  2.5: "ps-2.5",
  "14": "ps-14",
  "12px": "ps-[12px]",
  "52px": "ps-[52px]",
};

const PADDING_END = {
  2: "pe-2",
  3: "pe-3",
  4: "pe-4",
  5: "pe-5",
  6: "pe-6",
  "1": "pe-1",
  "40": "pe-40",
  "0.5": "pe-0.5",
};

const MARGIN_START = {
  1: "ms-1",
  2: "ms-2",
  4: "ms-4",
  5: "ms-5",
  7: "ms-7",
  8: "ms-8",
  12: "ms-12",
  0.5: "ms-0.5",
  1.5: "ms-1.5",
  auto: "ms-auto",
  "-2": "-ms-2",
  "-4": "-ms-4",
};

const MARGIN_END = {
  1: "me-1",
  1.5: "me-1.5",
  auto: "me-auto",
  "2": "me-2",
};

const MAX_WIDTH = {
  none: "max-w-none",
  full: "max-w-full",
  xs: "max-w-xs",
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-7xl",
  "800px": "max-w-[800px]",
  "screen-xl": "max-w-screen-xl",
  "450px": "max-w-[450px]",
  "300px": "max-w-[300px]",
  "467px": "max-w-[467px]",
  "120px": "max-w-[120px]",
  "58rem": "max-w-[58rem]",
  "600px": "max-w-[600px]",
  "350px": "max-w-[350px]",
  "calc(100vw)": "max-w-[calc(100vw)]",
  "48": "max-w-48",
};

const OPACITY = {
  none: "opacity-0",
  half: "opacity-50",
  muted: "opacity-70",
  full: "opacity-100",
  "1": "opacity-1",
  "60": "opacity-60",
  "30": "opacity-30",
  "dark 80": "dark:opacity-80",
};

const INSET_TO = {
  top: "top-0",
  bottom: "bottom-0",
  start: "start-0",
  end: "end-0",
  sides: "inset-x-0",
  middle: "top-1/2 -translate-y-1/2",
};

const LINE_CLAMP = {
  1: "line-clamp-1",
  2: "line-clamp-2",
  3: "line-clamp-3",
};

const RING_LINE = {
  slate: "ring-1 ring-slate-400 dark:ring-slate-600",
  slateInset: "ring-1 ring-inset ring-slate-200",
  white: "ring-1 ring-white dark:ring-white/10",
  glass: "ring-1 ring-slate-200 dark:ring-white/[15%]",
  blue: "ring-1 ring-blue-600",
};

const HEIGHT = {
  9: "h-9",
  11: "h-11",
  "100px": "h-[100px]",
  "24": "h-24",
  "48": "h-48",
  "calc(100svh-var(--workspace-height))": "h-[calc(100svh-var(--workspace-height))]",
  "6": "h-6",
  "2": "h-2",
  "36px": "h-[36px]",
  "56": "h-56",
  screen: "h-screen",
  "7": "h-7",
  auto: "h-auto",
  "5": "h-5",
  "18px": "h-[18px]",
  "80vh": "h-[80vh]",
  "300px": "h-[300px]",
  "20": "h-20",
  "calc(100dvh)": "h-[calc(100dvh)]",
  "10": "h-10",
  "0.5": "h-0.5",
  "8": "h-8",
  "600px": "h-[600px]",
  "4": "h-4",
  "950px": "h-[950px]",
  "70vh": "h-[70vh]",
  "36": "h-36",
  "0": "h-0",
  "var(--workspace-height)": "h-[var(--workspace-height)]",
  "100svh": "h-[100svh]",
  "3": "h-3",
  "2.5": "h-2.5",
};

const WIDTHS = {
  9: "w-9",
  10: "w-10",
  11: "w-11",
  20: "w-20",
  24: "w-24",
  40: "w-40",
  "2/3": "w-2/3",
  "calc(100vw-2rem)": "w-[calc(100vw-2rem)]",
  "28": "w-28",
  "36": "w-36",
  "1px": "w-[1px]",
  "72": "w-72",
  "60px": "w-[60px]",
  "1/3": "w-1/3",
  "min(100%,var(--panel-max-width))": "w-[min(100%,var(--panel-max-width))]",
  "320px": "w-[320px]",
  px: "w-px",
  auto: "w-auto",
  "calc(100%-80px)": "w-[calc(100%-80px)]",
  "46px": "w-[46px]",
  "180px": "w-[180px]",
  "2px": "w-[2px]",
  "200px": "w-[200px]",
  "400px": "w-[400px]",
  "250px": "w-[250px]",
  "106px": "w-[106px]",
  "550px": "w-[550px]",
  "220px": "w-[220px]",
  screen: "w-screen",
  "3/4": "w-3/4",
};

const HIGHLIGHT = {
  menuRow:
    "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10",
  glass: "hover:bg-slate-900/10 dark:hover:bg-white/20",
  glassSoft: "hover:bg-slate-900/10 dark:hover:bg-white/10",
};

const DURATION = {
  200: "duration-200",
  300: "duration-300",
  "500": "duration-500",
};

const ALIGN_SM = {
  center: "sm:items-center",
  end: "sm:items-end",
  start: "sm:items-start",
};

const JUSTIFY_SM = {
  between: "sm:justify-between",
  end: "sm:justify-end",
  center: "sm:justify-center",
  start: "sm:justify-start",
};

const HOVER_FILL = {
  mist: "hover:bg-slate-50 dark:hover:bg-white/5",
  grayZinc: "hover:bg-gray-100 dark:hover:bg-zinc-700",
  glassPressed:
    "hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25",
  "blue-100 | blue-900": "hover:bg-blue-100 dark:hover:bg-blue-900",
  "gray-50 | gray-900": "hover:bg-gray-50 dark:hover:bg-gray-900",
};

const SCROLL = {
  y: "overflow-y-auto",
};

const WRAP_TEXT = {
  keepAndWrap: "whitespace-pre-wrap break-words",
  keepLoose: "whitespace-pre-wrap",
  balance: "text-balance",
};

const PROSE = {
  full: "prose dark:prose-invert",
  small: "prose prose-sm dark:prose-invert",
};

const DIVIDE = {
  glass: "divide-y divide-slate-200 dark:divide-white/10",
};

const MARKER = {
  disc: "list-disc",
  decimal: "list-decimal",
};

const SIDE_LINE = {
  start: "border-s",
  startThick: "border-s-2",
  thick: "border-2",
};

const FROM = {
  small: "hidden sm:block",
  smallFlex: "hidden sm:flex",
  medium: "hidden md:flex",
  onlyPhone: "sm:hidden",
};

const EDGE = {
  top2: "top-2",
  start2: "start-2",
  end2: "end-2",
};

const TOAST = {
  slideUp:
    "transition data-[closed]:opacity-0 data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]",
};

export const STACK_LOOKS = {
  surface: SURFACE,
  layout: LAYOUT,
  align: ALIGN,
  justify: JUSTIFY,
  gap: GAP,
  space: SPACE,
  fullWidth: "w-full",
  grow: "flex-1",
  noShrink: "shrink-0",
  minZero: "min-w-0",
  position: POSITION,
  padding: PADDING,
  rounded: ROUNDED,
  textSize: TEXT_SIZE,
  textAlign: TEXT_ALIGN,
  weight: WEIGHT,
  columnsAt1000: COLUMNS_AT,
  columnsAt1500: COLUMNS_AT1500,
  columnsAt288: COLUMNS_AT288,
  gapAt380: GAP_AT,
  gapAt400: GAP_AT400,
  columnsAt512: COLUMNS_AT512,
  columnsAt540: COLUMNS_AT540,
  columnsAt550: COLUMNS_AT550,
  gapAt600: GAP_AT600,
  columnsAt600: COLUMNS_AT600,
  paddingAt600: PADDING_AT,
  spaceAt600: SPACE_AT,
  columnsAt700: COLUMNS_AT700,
  columnsAt750: COLUMNS_AT750,
  pxAt750: PX_AT,
  columnsAt860: COLUMNS_AT860,
  mtAt860: MT_AT,
  gapX: GAP_X,
  gapY: GAP_Y,
  columns: COLUMNS,
  gapLg: GAP_LG,
  columnsLg: COLUMNS_LG,
  pxLg: PX_LG,
  pyLg: PY_LG,
  mb: MARGIN_BOTTOM,
  gapMd: GAP_MD,
  gapXMd: GAP_X_MD,
  columnsMd: COLUMNS_MD,
  mtMd: MT_MD,
  paddingMd: PADDING_MD,
  pxMd: PX_MD,
  pyMd: PY_MD,
  spaceMd: SPACE_MD,
  mt: MARGIN_TOP,
  mx: MARGIN_X,
  my: MARGIN_Y,
  pb: PADDING_BOTTOM,
  pt: PADDING_TOP,
  px: PADDING_X,
  py: PADDING_Y,
  gapSm: GAP_SM,
  gapXSm: GAP_X_SM,
  gapYSm: GAP_Y_SM,
  columnsSm: COLUMNS_SM,
  mbSm: MB_SM,
  mtSm: MT_SM,
  paddingSm: PADDING_SM,
  pxSm: PX_SM,
  pySm: PY_SM,
  spaceSm: SPACE_SM,
  spaceX: SPACE_X,
  columnsXl: COLUMNS_XL,
  columnsXs: COLUMNS_XS,
  container: "@container",
  overflow: OVERFLOW,
  bordered: "border",
  borderTop: "border-t",
  borderBottom: "border-b",
  fullHeight: "h-full",
  minHeightZero: "min-h-0",
  shrinkNone: "flex-shrink-0",
  wrapItems: "flex-wrap",
  truncate: "truncate",
  antialiased: "antialiased",
  squareAspect: "aspect-square",
  fitWidth: "w-fit",
  hidden: "hidden",
  group: "group",
  scrollbar: "custom-scrollbar",
  cursor: CURSOR,
  responsiveRow: "sm:flex-row",
  tone: TONE,
  line: LINE,
  fill: FILL,
  layer: LAYER,
  edges: EDGES,
  shadow: SHADOW,
  transition: TRANSITION,
  box: BOX,
  clickThrough: "pointer-events-none",
  tabular: "tabular-nums",
  breakWords: "break-words",
  leading: LEADING,
  caps: "uppercase tracking-wide",
  ps: PADDING_START,
  pe: PADDING_END,
  ms: MARGIN_START,
  me: MARGIN_END,
  maxWidth: MAX_WIDTH,
  opacity: OPACITY,
  insetTo: INSET_TO,
  lineClamp: LINE_CLAMP,
  ringLine: RING_LINE,
  h: HEIGHT,
  w: WIDTHS,
  highlight: HIGHLIGHT,
  duration: DURATION,
  nowrap: "whitespace-nowrap",
  preLine: "whitespace-pre-line",
  italic: "italic",
  dashed: "border-dashed",
  minScreen: "min-h-screen",
  isolate: "isolate",
  unselectable: "select-none",
  fitHeight: "h-fit",
  fixedSize: "flex-none",
  growWide: "flex-grow",
  alignSm: ALIGN_SM,
  justifySm: JUSTIFY_SM,
  hoverFill: HOVER_FILL,
  scroll: SCROLL,
  wrapText: WRAP_TEXT,
  prose: PROSE,
  divide: DIVIDE,
  marker: MARKER,
  sideLine: SIDE_LINE,
  mono: "font-mono",
  breakAll: "break-all",
  growToFill: "grow",
  noPrint: "hide-when-print",
  grayscale: "grayscale",
  from: FROM,
  edge: EDGE,
  toast: TOAST,
  fit: { contain: "object-contain", cover: "object-cover" },
  minHeight: {
    "450px": "min-h-[450px]",
    "600px": "min-h-[600px]",
    "76px": "min-h-[76px]",
    "70vh": "min-h-[70vh]",
    "9rem": "min-h-[9rem]",
    "100svh": "min-h-[100svh]",
    "8rem": "min-h-[8rem]",
    full: "min-h-full",
    "30px": "min-h-[30px]",
    "32": "min-h-32",
    "8": "min-h-8",
    "300px": "min-h-[300px]",
    "calc(100vh-50px)": "min-h-[calc(100vh-50px)]",
  },
  direction: { row: "flex-row", "row-reverse": "flex-row-reverse" },
  minWidth: { "12rem": "min-w-[12rem]", full: "min-w-full", max: "min-w-max" },
  column: "flex-col",
  bottom: {
    "10": "bottom-10",
    "4": "bottom-4",
    "-6": "-bottom-6",
    "0": "bottom-0",
    "1": "bottom-1",
  },
  end: { "10": "end-10", "4": "end-4", "1": "end-1" },
  bottomSm: { "6": "sm:bottom-6" },
  endSm: { "6": "sm:end-6" },
  spanColsXs: { "2": "xs:col-span-2" },
  textSizeSm: { sm: "sm:text-sm", base: "sm:text-base" },
  hSm: {
    "100svh": "sm:h-[100svh]",
    "250px": "sm:h-[250px]",
    "9": "sm:h-9",
    "32": "sm:h-32",
    full: "sm:h-full",
  },
  start: { "1": "start-1", "1.5": "start-1.5", "2": "start-2" },
  top: { "1.5": "top-1.5", "0": "top-0", "-6": "-top-6" },
  alignSelf: { stretch: "self-stretch", center: "self-center", end: "self-end" },
  psLg: { "48": "lg:ps-48" },
  msLg: { "5": "lg:ms-5" },
  columnsAt640: { "2": "@[640px]:grid-cols-2" },
  columnsAt1400: { "4": "@[1400px]:grid-cols-4" },
  fadedWhenDisabled: "disabled:opacity-50",
  positionSm: { sticky: "sm:sticky" },
  maxHeight: {
    "200px": "max-h-[200px]",
    full: "max-h-full",
    "148px": "max-h-[148px]",
    "60vh": "max-h-[60vh]",
    "calc(100vh-200px)": "max-h-[calc(100vh-200px)]",
    "calc(100vh-400px)": "max-h-[calc(100vh-400px)]",
    "7.5rem": "max-h-[7.5rem]",
    "260px": "max-h-[260px]",
    "40": "max-h-40",
    "0": "max-h-0",
    "300px": "max-h-[300px]",
  },
  margin: { "3": "m-3", "-2": "-m-2" },
  flushMargin: "m-0",
  borderWidth: { "0": "border-0" },
  aspect: {
    "895/467": "aspect-[895/467]",
    "1623/690": "aspect-[1623/690]",
    "653/1037": "aspect-[653/1037]",
    "1420/1080": "aspect-[1420/1080]",
    "628/143": "aspect-[628/143]",
    "1158/280": "aspect-[1158/280]",
    "572/506": "aspect-[572/506]",
  },
  mxSm: { "-6": "sm:-mx-6", auto: "sm:mx-auto" },
  fillSm: {
    "neutral-100 | neutral-900": "sm:bg-neutral-100 sm:dark:bg-neutral-900",
    "gray-50 | gray-900": "sm:bg-gray-50 sm:dark:bg-gray-900",
  },
  ease: { out: "ease-out", "in-out": "ease-in-out" },
  animate: { spin: "animate-spin", listening: "animate-listening" },
  display: {
    hidden: "hidden",
    "dark hidden": "dark:hidden",
    "dark block": "dark:block",
    contents: "contents",
  },
  positionLg: { relative: "lg:relative", static: "lg:static" },
  layerLg: { "20": "lg:z-20", auto: "lg:z-auto" },
  displayLg: { block: "lg:block" },
  wLg: {
    "0": "lg:w-0",
    "var(--panel-width)": "lg:w-[var(--panel-width)]",
    "58px": "lg:w-[58px]",
    "290px": "lg:w-[290px]",
  },
  basisLg: { "var(--panel-width)": "lg:basis-[var(--panel-width)]" },
  peSm: { "52": "sm:pe-52", "6": "sm:pe-6", "0": "sm:pe-0" },
  hoverOpacity: { "100": "hover:opacity-100" },
  shadowSm: { lg: "sm:shadow-lg" },
  borderWidthSm: { base: "sm:border" },
  wSm: {
    "800px": "sm:w-[800px]",
    "600px": "sm:w-[600px]",
    "32": "sm:w-32",
    "3/4": "sm:w-3/4",
    auto: "sm:w-auto",
    fit: "sm:w-fit",
    "1/2": "sm:w-1/2",
  },
  lineSm: {
    "green-500": "sm:border-green-500",
    "gray-200 | gray-600": "sm:border-gray-200 sm:dark:border-gray-600",
  },
  overflowX: { clip: "overflow-x-clip", hidden: "overflow-x-hidden" },
  hMd: { svh: "md:h-svh" },
  psMd: { "--workspace-width": "md:ps-[--workspace-width]", "198px": "md:ps-[198px]" },
  pbMd: { "0": "md:pb-0" },
  selectLg: { auto: "lg:select-auto" },
  textSizeMd: { "5xl": "md:text-5xl", xl: "md:text-xl" },
  invert: { "dark base": "dark:invert" },
  scaleTo: { "x-[-1]": "scale-x-[-1]" },
  scaleToSm: { "x-100": "sm:scale-x-100" },
  hoverShadow: { lg: "hover:shadow-lg" },
  spanCols: {
    "1": "col-span-1",
    "5": "col-span-5",
    "3": "col-span-3",
    "4": "col-span-4",
    "start-1": "col-start-1",
    "2": "col-span-2",
  },
  spanColsMd: { "3": "md:col-span-3", "2": "md:col-span-2" },
  justifyMd: { start: "md:justify-start", end: "md:justify-end", between: "md:justify-between" },
  orderSm: { "2": "sm:order-2", "1": "sm:order-1" },
  roundedTop: { "2xl": "rounded-t-2xl" },
  roundedTopSm: { "45px": "sm:rounded-t-[45px]" },
  marginMd: { "-4": "md:-m-4" },
  maxWidthSm: { none: "sm:max-w-none", "250px": "sm:max-w-[250px]" },
  displaySm: { block: "sm:block", flex: "sm:flex", hidden: "sm:hidden" },
  delaySm: { "150": "sm:delay-150" },
  positionMd: { static: "md:static" },
  wMd: {
    auto: "md:w-auto",
    fit: "md:w-fit",
    "190px": "md:w-[190px]",
    "--workspace-width": "md:w-[--workspace-width]",
  },
  spanRowsSm: { "3": "sm:row-span-3", auto: "sm:row-auto" },
  spanRows: { "start-1": "row-start-1" },
  spanColsSm: { auto: "sm:col-auto", "1": "sm:col-span-1", "2": "sm:col-span-2" },
  pbSm: { "6": "sm:pb-6" },
  minHeightSm: { screen: "sm:min-h-screen" },
  wrapItemsSm: { nowrap: "sm:flex-nowrap" },
  displayAt780: { flex: "@[780px]:flex" },
  fillLg: { "transparent | transparent": "lg:bg-transparent dark:lg:bg-transparent" },
  order: { last: "order-last" },
  directionLg: { row: "lg:flex-row" },
  alignLg: { center: "lg:items-center" },
  wrapItemsMd: { nowrap: "md:flex-nowrap" },
  shrinkBySm: { "0": "sm:flex-shrink-0" },
  directionMd: { row: "md:flex-row", col: "md:flex-col" },
  alignMd: { center: "md:items-center" },
  displayMd: { hidden: "md:hidden" },
  maxWidthMd: {
    "calc(var(--sidebar-width)-var(--workspace-width))":
      "md:max-w-[calc(var(--sidebar-width)-var(--workspace-width))]",
  },
  topMd: { "0": "md:top-0" },
};
