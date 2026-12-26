const TONE = {
  body: "text-slate-600 dark:text-slate-400",
  captionGray: "text-gray-500",
  danger: "text-red-600 dark:text-red-400",
  error: "text-red-500",
  faint: "text-slate-400 dark:text-slate-500",
  faintGray: "text-gray-400 dark:text-gray-500",
  grayMuted: "text-gray-500 dark:text-gray-400",
  highlight: "bg-yellow-100",
  soft: "text-slate-500 dark:text-slate-400",
  strong: "text-slate-900 dark:text-white",
  success: "text-green-600",
  heading: "text-slate-700 dark:text-slate-200",
  label: "text-slate-700 dark:text-slate-300",
  bodyLight: "text-slate-600 dark:text-slate-300",
  gray: "text-gray-600 dark:text-gray-400",
  grayLight: "text-gray-600 dark:text-gray-300",
  grayStrong: "text-gray-900 dark:text-white",
  grayLabel: "text-gray-700 dark:text-gray-300",
  captionSlate: "text-slate-600",
  link: "text-blue-600 dark:text-blue-400",
  accent: "text-blue-600",
  accentLight: "text-blue-500",
  positive: "text-green-600 dark:text-green-400",
  successLight: "text-green-500",
  warning: "text-orange-500",
  amber: "text-amber-600 dark:text-amber-400",
  white: "text-white",
  ink: "text-slate-800 dark:text-slate-200",
  grayBody: "text-gray-700 dark:text-gray-200",
  grayInk: "text-gray-800 dark:text-gray-200",
  grayStrongSoft: "text-gray-900 dark:text-gray-100",
  grayQuiet: "text-gray-600 dark:text-gray-200",
  slateStrong: "text-slate-900",
  slateBody: "text-slate-700",
  slateMuted: "text-slate-500",
  grayFaint: "text-gray-400",
  grayPale: "text-gray-300",
  red: "text-red-600",
  blackPlain: "text-black",
  dangerInk: "text-red-700 dark:text-red-400",
  dangerStrong: "text-red-800 dark:text-red-300",
  dangerSoft: "text-red-700 dark:text-red-300",
  warningInk: "text-yellow-800 dark:text-yellow-200",
  amberInk: "text-amber-800 dark:text-amber-200",
  whiteStrong: "text-white/85",
  whiteSoft: "text-white/80",
  whiteFaint: "text-white/50",
};

const SCALE = {
  base: "text-base",
  lg: "text-lg",
  sm: "text-sm",
  xl: "text-xl",
  xl2: "text-2xl",
  xl3: "text-3xl",
  xs: "text-xs",
  fine: "text-[11px]",
  tiny: "text-[10px]",
};

const WEIGHT = {
  bold: "font-bold",
  medium: "font-medium",
  semibold: "font-semibold",
  normal: "font-normal",
};

const LAYOUT = {
  center: "text-center",
  inlineFlex: "inline-flex",
  row: "flex items-center",
  rowStart: "flex items-center justify-start",
  start: "text-start",
  column: "flex flex-col",
  inlineRow: "inline-flex items-center",
  inlineCenter: "inline-flex items-center justify-center",
};

const GAP = {
  0.5: "gap-0.5",
  1: "gap-1",
  1.5: "gap-1.5",
  2: "gap-2",
  3: "gap-3",
};

const ROUNDED = {
  full: "rounded-full",
  md: "rounded-md",
  base: "rounded",
  lg: "rounded-lg",
  xl: "rounded-xl",
};

const MARGIN_BOTTOM_CLASSES = {
  1: "mb-1",
  10: "mb-10",
  2: "mb-2",
  2.5: "mb-2.5",
  3: "mb-3",
  4: "mb-4",
  6: "mb-6",
};

const MARGIN_TOP = {
  0.5: "mt-0.5",
  1: "mt-1",
  1.5: "mt-1.5",
  2: "mt-2",
  3: "mt-3",
  4: "mt-4",
  5: "mt-5",
  6: "mt-6",
};

const MARGIN_Y = {
  10: "my-10",
  2: "my-2",
  4: "my-4",
  6: "my-6",
};

const PADDING = {
  0.5: "p-0.5",
  1: "p-1",
  1.5: "p-1.5",
  3: "p-3",
  4: "p-4",
};

const PADDING_X = {
  1: "px-1",
  1.5: "px-1.5",
  2: "px-2",
  2.5: "px-2.5",
  3: "px-3",
  4: "px-4",
};

const PADDING_Y = {
  0.5: "py-0.5",
  1: "py-1",
  1.5: "py-1.5",
  10: "py-10",
  2: "py-2",
  2.5: "py-2.5",
  3: "py-3",
  4: "py-4",
  6: "py-6",
};

const POSITION = {
  absolute: "absolute",
  relative: "relative",
};

const FILL = {
  page: "bg-white dark:bg-zinc-900",
  raised: "bg-white dark:bg-zinc-800",
  glassStrong: "bg-white dark:bg-white/10",
  mist: "bg-slate-50 dark:bg-white/5",
  slate: "bg-slate-100 dark:bg-white/10",
  gray: "bg-gray-200 dark:bg-gray-700",
  grayLight: "bg-gray-100 dark:bg-gray-800",
  red: "bg-red-50 dark:bg-red-500/10",
  dot: "bg-red-500",
  accent: "bg-blue-600",
  white: "bg-white",
  slateMist: "bg-slate-100",
  grayMist: "bg-gray-100",
  grayFaint: "bg-gray-50",
  slateGlass: "bg-slate-900/10 dark:bg-white/10",
  slateGlassFaint: "bg-slate-900/5 dark:bg-white/10",
  slateFaint: "bg-slate-50",
  grayDim: "bg-gray-100 dark:bg-gray-700",
  grayZinc: "bg-gray-100 dark:bg-zinc-800",
  whiteGray: "bg-white dark:bg-gray-700",
  whiteGrayDeep: "bg-white dark:bg-gray-800",
  codeGray: "bg-gray-50 dark:bg-gray-900",
  clear: "bg-transparent",
  green: "bg-green-500",
  greenStrong: "bg-green-600",
  orange: "bg-orange-500",
  yellow: "bg-yellow-500",
  redStrong: "bg-red-600",
  slateGlassStrong: "bg-slate-900/20 dark:bg-white/20",
  inkFaint: "bg-slate-900/5",
  inkSoft: "bg-slate-900/10",
  inkMid: "bg-slate-900/20",
  whiteGlass: "bg-white/10",
  redSoft: "bg-red-50 dark:bg-red-900/20",
  amberSoft: "bg-amber-50 dark:bg-amber-900/20",
};

const LINE = {
  slate: "border-slate-200 dark:border-slate-700",
  slateGlass: "border-slate-200 dark:border-white/10",
  gray: "border-gray-200 dark:border-gray-700",
  zinc: "border-gray-200 dark:border-zinc-700",
  medium: "border-gray-300",
  slateLight: "border-slate-200",
  transparent: "border-transparent",
  danger: "border-red-200",
  blueStrong: "border-blue-600",
  redSoft: "border-red-200 dark:border-red-800",
  slateDeep: "border-slate-400 dark:border-slate-600",
};

const LAYER = {
  10: "z-10",
  20: "z-20",
};

const EDGES = {
  all: "inset-0",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
  row: "inset-y-0",
  topStart: "top-0 start-0",
  bottomEnd: "bottom-0 end-0",
  end: "end-0",
};

const TRANSITION = {
  all: "transition-all",
  colors: "transition-colors",
  opacity: "transition-opacity",
  some: "transition",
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
  1.5: "h-1.5 w-1.5",
  2.5: "h-2.5 w-2.5",
};

const LEADING = {
  5: "leading-5",
  6: "leading-6",
  none: "leading-none",
  tight: "leading-tight",
  relaxed: "leading-relaxed",
};

const ALIGN = {
  center: "text-center",
  start: "text-start",
  end: "text-end",
};

const PS = {
  2: "ps-2",
  3: "ps-3",
  4: "ps-4",
  6: "ps-6",
  7: "ps-7",
  1.5: "ps-1.5",
  2.5: "ps-2.5",
};

const PE = {
  2: "pe-2",
  10: "pe-10",
};

const MS = {
  1: "ms-1",
  2: "ms-2",
  7: "ms-7",
  1.5: "ms-1.5",
  auto: "ms-auto",
};

const ME = {
  2: "me-2",
};

const MAX_WIDTH = {
  full: "max-w-full",
  xs: "max-w-xs",
  sm: "max-w-sm",
  lg: "max-w-lg",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
};

const OPACITY = {
  none: "opacity-0",
  half: "opacity-50",
  dim: "opacity-75",
  full: "opacity-100",
};

const INSET_TO = {
  top: "top-0",
  start: "start-0",
  end: "end-0",
};

const LINE_CLAMP = {
  1: "line-clamp-1",
  2: "line-clamp-2",
};

const H = {
  8: "h-8",
  11: "h-11",
};

const W = {
  5: "w-5",
  8: "w-8",
  9: "w-9",
  10: "w-10",
  11: "w-11",
  12: "w-12",
  20: "w-20",
  24: "w-24",
  48: "w-48",
  fit: "w-fit",
  auto: "w-auto",
  "2/3": "w-2/3",
  "1/2": "w-1/2",
};

const JUSTIFY = {
  center: "justify-center",
  between: "justify-between",
  end: "justify-end",
  start: "justify-start",
};

const ALIGN_ITEMS = {
  center: "items-center",
  start: "items-start",
};

const CURSOR = {
  default: "cursor-default",
  pointer: "cursor-pointer",
};

const FROM = {
  small: "sm:block",
  smallInline: "sm:inline",
  onlyPhone: "sm:hidden",
};

const COMPOSER_WIDTH = {
  label:
    "@[430px]/chat-composer:block @[430px]/chat-composer:max-w-[110px] @[500px]/chat-composer:max-w-[150px] @[1500px]/chat-composer:max-w-[200px]",
};

const TRACKING = {
  tight: "tracking-tight",
  wide: "tracking-wide",
};

const HOVER_FILL = {
  grayStrongDim: "hover:bg-gray-200 dark:hover:bg-gray-800",
  whiteGlassPlain: "hover:bg-white/20",
  glassPressed:
    "hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25",
};

const HOVER_TONE = {
  body: "hover:text-slate-700 dark:hover:text-slate-200",
  accent: "hover:text-blue-600 dark:hover:text-blue-400",
  accentLight: "hover:text-blue-500 dark:hover:text-blue-400",
  accentPlain: "hover:text-blue-500",
  accentStrong: "hover:text-blue-700",
};

const SCROLL = {
  auto: "overflow-auto",
  x: "overflow-x-auto",
};

const WRAP_TEXT = {
  keep: "whitespace-pre",
  keepAndWrap: "whitespace-pre-wrap break-words",
  keepLoose: "whitespace-pre-wrap",
};

const PULL = {
  1.5: "-m-1.5",
};

const UNDERNEATH = {
  hover:
    "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25",
};

const MARKER = {
  none: "list-none",
  hidden: "list-none [&::-webkit-details-marker]:hidden",
};

const VERTICAL = {
  top: "align-top",
  middle: "align-middle",
};

const MAX_HEIGHT = {
  96: "max-h-96",
  200: "max-h-[200px]",
  400: "max-h-[400px]",
};

const SHADOW = {
  sm: "shadow-sm",
  md: "shadow-md",
};

const OUTLINE = {
  off: "focus-visible:outline-offset-2 focus-visible:outline-blue-500",
  blue: "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500",
};

const SIDE_LINE = {
  bottom: "border-b",
  startThick: "border-s-2",
};

export const TEXT_LOOKS = {
  tone: TONE,
  scale: SCALE,
  weight: WEIGHT,
  layout: LAYOUT,
  gap: GAP,
  truncate: "truncate",
  srOnly: "sr-only",
  noShrink: "shrink-0",
  block: "block",
  nowrap: "whitespace-nowrap",
  rounded: ROUNDED,
  italic: "italic",
  mb: MARGIN_BOTTOM_CLASSES,
  mt: MARGIN_TOP,
  my: MARGIN_Y,
  padding: PADDING,
  px: PADDING_X,
  py: PADDING_Y,
  flex: "flex",
  position: POSITION,
  hidden: "hidden",
  minZero: "min-w-0",
  fullWidth: "w-full",
  grow: "flex-1",
  inlineBlock: "inline-block",
  antialiased: "antialiased",
  fill: FILL,
  line: LINE,
  border: "border",
  layer: LAYER,
  edges: EDGES,
  transition: TRANSITION,
  box: BOX,
  leading: LEADING,
  align: ALIGN,
  clickThrough: "pointer-events-none",
  tabular: "tabular-nums",
  breakWords: "break-words",
  overflowHidden: "overflow-hidden",
  caps: "uppercase tracking-wide",
  skeleton: "animate-pulse duration-500 transition-all",
  preLine: "whitespace-pre-line",
  ps: PS,
  pe: PE,
  ms: MS,
  me: ME,
  maxWidth: MAX_WIDTH,
  opacity: OPACITY,
  insetTo: INSET_TO,
  lineClamp: LINE_CLAMP,
  h: H,
  w: W,
  justify: JUSTIFY,
  alignItems: ALIGN_ITEMS,
  column: "flex-col",
  cursor: CURSOR,
  from: FROM,
  composerWidth: COMPOSER_WIDTH,
  tracking: TRACKING,
  fixedSize: "flex-none",
  underlineOnHover: "hover:underline",
  breakAll: "break-all",
  mono: "font-mono",
  pulse: "animate-pulse",
  ping: "animate-ping",
  squareAspect: "aspect-square",
  fullHeight: "h-full",
  gradient: "bg-clip-text text-transparent",
  shrinkNone: "flex-shrink-0",
  hoverFill: HOVER_FILL,
  hoverTone: HOVER_TONE,
  scroll: SCROLL,
  wrapText: WRAP_TEXT,
  pull: PULL,
  underneath: UNDERNEATH,
  marker: MARKER,
  turnsIcon: "[&[data-state=open]>svg]:rotate-90",
  vertical: VERTICAL,
  maxHeight: MAX_HEIGHT,
  uppercase: "uppercase",
  underline: "underline",
  noUnderline: "no-underline",
  flushMargin: "m-0",
  growToFill: "grow",
  group: "group",
  behind: "-z-0",
  shadow: SHADOW,
  outline: OUTLINE,
  sideLine: SIDE_LINE,
};
