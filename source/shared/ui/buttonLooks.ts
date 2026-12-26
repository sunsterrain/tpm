import {
  DANGER_BUTTON_CLASS,
  DANGER_LINK_CLASS,
  LINK_BUTTON_CLASS,
  NEUTRAL_BUTTON_CLASS,
} from "./AccountFormStyles.ts";
import {
  BUTTON_BASE_CLASS,
  MENU_ITEM_CLASS,
  TAB_BUTTON_ACTIVE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
} from "./TabButtonStyles.ts";
const VARIANT = {
  dangerLink: DANGER_LINK_CLASS,
  dangerPlain: DANGER_BUTTON_CLASS,
  textLink: LINK_BUTTON_CLASS,
  neutral: NEUTRAL_BUTTON_CLASS,
  menuRow: MENU_ITEM_CLASS,
  tabBase: BUTTON_BASE_CLASS,
  card: "bg-white border border-gray-200 dark:bg-zinc-800 dark:border-zinc-600 dark:hover:text-white hover:shadow-md hover:text-black shadow-sm text-gray-500",
  danger:
    "bg-red-600 border border-transparent disabled:bg-gray-400 focus:ring-red-500 hover:bg-red-700 shadow-sm text-white",
  field:
    "dark:disabled:text-zinc-600 dark:text-zinc-100 disabled:text-gray-400 focus:ring-blue-500 text-gray-800",
  ghost:
    "active:bg-slate-900/20 dark:active:bg-white/20 dark:hover:bg-white/10 hover:bg-slate-900/10",
  glass: "bg-white/10 hover:bg-white/20 text-white/80",
  link: "hover:underline text-blue-500",
  linkAuto: "dark:text-blue-500 hover:underline text-blue-600",
  linkDanger: "dark:text-red-400 hover:underline text-red-600",
  linkHover: "dark:text-blue-400 hover:text-blue-700 text-blue-600",
  linkMuted:
    "dark:hover:text-white dark:text-slate-400 hover:text-slate-900 hover:underline text-slate-600",
  linkSoft: "dark:text-blue-400 hover:underline text-blue-600",
  menu: "active:bg-slate-900/25 dark:active:bg-white/25 dark:hover:bg-white/20 dark:text-white hover:bg-slate-900/20 text-slate-900",
  menuDanger:
    "active:bg-slate-900/25 dark:active:bg-white/25 dark:hover:bg-white/20 dark:text-red-400 hover:bg-slate-900/20 text-red-600",
  outline: "bg-white hover:bg-gray-50 ring-1 ring-gray-300 ring-inset shadow-sm text-gray-900",
  primary:
    "bg-blue-600 border border-transparent disabled:bg-gray-400 focus:ring-blue-500 hover:bg-blue-700 shadow-sm text-white",
  primaryFlat: "bg-blue-600 hover:bg-blue-700 text-white",
  solid:
    "active:bg-blue-600/75 bg-blue-600 dark:disabled:text-neutral-500 disabled:bg-gray-200 disabled:text-neutral-400 focus-visible:outline-blue-600 hover:bg-blue-600/80 text-white",
  success:
    "bg-green-600 border border-transparent disabled:bg-gray-400 focus:ring-green-500 hover:bg-green-700 shadow-sm text-white",
  toolbar:
    "hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25",
  toolbarLight:
    "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/20 dark:active:bg-white/25",
  soft: "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15",
  highlighted: "bg-slate-900/20 dark:bg-white/20",
  chip: "bg-slate-900/10 dark:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25",
  sidebar:
    "text-slate-900 dark:text-white sm:hover:bg-slate-900/15 active:bg-slate-900/25 sm:dark:hover:bg-white/20 dark:active:bg-white/25",
  sidebarStrong:
    "text-slate-900 dark:text-white sm:hover:bg-slate-900/20 active:bg-slate-900/25 sm:dark:hover:bg-white/20 dark:active:bg-white/25",
  sidebarDark: "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white",
  blue: "bg-blue-600 text-white hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600",
  red: "bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 focus-visible:outline-red-600",
  green:
    "bg-green-600 text-white hover:bg-green-600/80 active:bg-green-600/75 focus-visible:outline-green-600",
  ink: "bg-slate-900 text-white hover:bg-slate-900/80 active:bg-slate-900/75 dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75",
  tinted:
    "bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-200 hover:bg-blue-300 active:bg-blue-400 hover:bg-blue-300/80 active:bg-blue-400/80",
  faint:
    "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/20",
  editor: "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600",
  floating:
    "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-lg hover:shadow-xl",
  linkStrong: "font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
};

const ROUNDED = {
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
  sm: "rounded",
  tenPx: "rounded-[10px]",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "15px": "rounded-[15px]",
};

const WEIGHT = {
  medium: "font-medium",
  normal: "font-normal",
  semibold: "font-semibold",
  bold: "font-bold",
};

const LAYOUT = {
  inlineCenter: "inline-flex items-center justify-center",
  inlineRow: "inline-flex items-center",
  row: "flex items-center",
  rowBetween: "flex items-center justify-between",
  rowCenter: "flex items-center justify-center",
  rowStart: "flex items-center justify-start",
  column: "flex flex-col",
  plainRow: "flex",
  inline: "inline-flex",
  block: "block",
};

const GAP = {
  1: "gap-1",
  1.5: "gap-1.5",
  2: "gap-2",
  space1: "space-x-1",
  3: "gap-3",
  "2.5": "gap-2.5",
};

const TRANSITION = {
  all: "transition-all",
  colors: "transition-colors",
};

const SCALE = {
  base: "text-base",
  sm: "text-sm",
  xs: "text-xs",
};

const PADDING = {
  chip: "px-2",
  compact: "px-3 py-1.5",
  cozy: "px-3 py-2",
  icon: "p-1",
  iconLg: "p-1.5",
  iconMd: "p-2",
  md: "px-4 py-2",
  mini: "px-2 py-1",
  narrow: "px-3",
  slim: "px-2 py-2",
  tight: "px-2.5 py-1",
  wide: "px-4",
  square2: "p-0.5",
  y1: "py-1",
  y2: "py-2",
  card: "p-4",
  listRow: "px-2 py-1.5",
  action: "px-4 py-2.5",
  "2.5": "p-2.5",
};

const BOX = {
  10: "h-10 w-10",
  8: "h-8 w-8",
  9: "h-9 w-9",
  square: "aspect-square",
  7: "h-7 w-7",
  12: "h-12 w-12",
  "4": "w-4 h-4",
};

const ALIGN = {
  center: "text-center",
  start: "text-start",
  end: "items-end",
};

const CURSOR = {
  default: "cursor-default",
  pointer: "cursor-pointer",
  notAllowed: "cursor-not-allowed",
};

const WRAP = {
  nowrap: "whitespace-nowrap",
};

const POSITION = {
  absolute: "absolute",
  relative: "relative",
};

const TONE = {
  strong: "text-slate-900 dark:text-white",
  heading: "text-slate-700 dark:text-slate-200",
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
  accent: "text-blue-600",
  accentLight: "text-blue-500",
  positive: "text-green-600 dark:text-green-400",
  white: "text-white",
  black: "text-black dark:text-white",
  grayInk: "text-gray-800 dark:text-gray-200",
  grayStrongSoft: "text-gray-900 dark:text-gray-100",
  grayQuiet: "text-gray-600 dark:text-gray-200",
  slateStrong: "text-slate-900",
  slateBody: "text-slate-700",
  slateMuted: "text-slate-500",
  grayFaint: "text-gray-400",
  red: "text-red-600",
  whiteSoft: "text-white/80",
  whiteMuted: "text-white/70",
  whiteFaint: "text-white/50",
  "white/90": "text-white/90",
  "slate-900/70 | white/70": "text-slate-900/70 dark:text-white/70",
};

const GREY_WHEN_DISABLED = {
  light:
    "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200",
  dark: "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500",
};

const MUTED_TEXT = {
  light: "disabled:text-neutral-400",
  sidebar: "disabled:text-neutral-50 dark:disabled:text-neutral-400",
  sidebarStrong: "disabled:text-neutral-500 dark:disabled:text-neutral-400",
  white: "disabled:text-white",
};

const FOCUS_OUTLINE = {
  blue: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
  blueStrong: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
  none: "focus:outline-none",
};

const GAP_X = {
  2: "gap-x-2",
  1.5: "gap-x-1.5",
};

const LAYER = {
  10: "z-10",
  20: "z-20",
  40: "z-40",
};

const EDGES = {
  all: "inset-0",
  row: "inset-y-0",
  topEnd: "top-0 end-0",
  bottomEnd: "bottom-0 end-0",
};

const LINE = {
  slate: "border-slate-200 dark:border-slate-700",
  slateGlass: "border-slate-200 dark:border-white/10",
  grayMid: "border-gray-200 dark:border-gray-600",
  zinc: "border-gray-200 dark:border-zinc-700",
  medium: "border-gray-300",
  slateLight: "border-slate-200",
  transparent: "border-transparent",
  blueStrong: "border-blue-600",
  slateDeep: "border-slate-400 dark:border-slate-600",
  gray500: "border-gray-500",
};

const FILL = {
  glass: "bg-white dark:bg-white/5",
  slate: "bg-slate-100 dark:bg-white/10",
  grayLight: "bg-gray-100 dark:bg-gray-800",
  white: "bg-white",
  slateMist: "bg-slate-100",
  grayFaint: "bg-gray-50",
  slateFaint: "bg-slate-50",
  slatePlain: "bg-slate-200",
  grayDim: "bg-gray-100 dark:bg-gray-700",
  grayZincStrong: "bg-gray-200 dark:bg-zinc-700",
  grayDeep: "bg-gray-200 dark:bg-gray-600",
  whiteGrayDeep: "bg-white dark:bg-gray-800",
  ink: "bg-slate-900 dark:bg-white",
  greenStrong: "bg-green-600",
  redStrong: "bg-red-600",
  slateGlassStrong: "bg-slate-900/20 dark:bg-white/20",
  slateGlassRow: "bg-slate-900/10 dark:bg-white/20",
  whiteGlass: "bg-white/10",
  whiteGlassStrong: "bg-white/20",
  transparent: "bg-transparent",
};

const SHADOW = {
  sm: "shadow-sm",
  lg: "shadow-lg",
};

const PS = {
  1: "ps-1",
  2: "ps-2",
  1.5: "ps-1.5",
  2.5: "ps-2.5",
  "3.5": "ps-3.5",
};

const PE = {
  9: "pe-9",
  2.5: "pe-2.5",
  "2": "pe-2",
};

const MS = {
  1: "ms-1",
  2: "ms-2",
  auto: "ms-auto",
};

const ME = {
  1: "me-1",
  "2": "me-2",
};

const MAX_WIDTH = {
  full: "max-w-full",
  "180px": "max-w-[180px]",
};

const OPACITY = {
  none: "opacity-0",
  half: "opacity-50",
};

const INSET_TO = {
  middle: "top-1/2 -translate-y-1/2",
};

const RING_LINE = {
  slate: "ring-1 ring-slate-400 dark:ring-slate-600",
  blue: "ring-1 ring-blue-600",
  gray: "ring-1 ring-inset ring-gray-300",
  transparent: "ring-transparent",
};

const H = {
  7: "h-7",
  9: "h-9",
  10: "h-10",
  11: "h-11",
};

const W = {
  9: "w-9",
  11: "w-11",
  24: "w-24",
  fit: "w-fit",
  auto: "w-auto",
  "8": "w-8",
  "6": "w-6",
};

const OUTLINE_COLOR = {
  blue: "focus-visible:outline-blue-600",
  blueBright: "focus-visible:outline-blue-500",
  slate: "focus-visible:outline-slate-900",
  white: "focus-visible:outline-white",
  slateMid: "focus-visible:outline-slate-600",
  red: "focus-visible:outline-red-500",
};

const OUTLINE_WIDTH = {
  2: "focus-visible:outline-2",
};

const COMPACT_FROM = {
  medium: "md:p-1 md:rounded-md",
};

const PY = {
  3: "py-3",
  1.5: "py-1.5",
  2.5: "py-2.5",
  "4": "py-4",
  "0.5": "py-0.5",
};

const PX = {
  1: "px-1",
  1.5: "px-1.5",
  2.5: "px-2.5",
};

const SPACE_X = {
  2: "space-x-2",
};

const JUSTIFY = {
  start: "justify-start",
  center: "justify-center",
  between: "justify-between",
};

const SCALE_SM = {
  sm: "sm:text-sm",
  base: "sm:text-base",
};

const LEADING = {
  5: "leading-5",
  normal: "leading-normal",
  none: "leading-none",
  tight: "leading-tight",
};

const HOVER_FILL = {
  glass: "hover:bg-slate-900/10 dark:hover:bg-white/20",
  glassSoft: "hover:bg-slate-900/10 dark:hover:bg-white/10",
  glassFaint: "hover:bg-slate-900/5 dark:hover:bg-white/10",
  gray: "hover:bg-gray-100 dark:hover:bg-gray-700",
  grayStrong: "hover:bg-gray-200 dark:hover:bg-gray-600",
  danger: "hover:bg-red-50 dark:hover:bg-red-900/20",
  white: "hover:bg-white/20",
  blackGlass: "hover:bg-black/5 dark:hover:bg-white/20",
  suffix: "hover:bg-slate-200 active:bg-slate-300 dark:hover:bg-white/10 dark:active:bg-white/15",
  redPressed: "hover:bg-red-600/80 active:bg-red-600/75",
  whitePlain: "hover:bg-white",
  grayDeep: "hover:bg-gray-700",
  toolbar: "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700",
  "white/15": "hover:bg-white/15",
  "slate-900/15 | white/20": "hover:bg-slate-900/15 dark:hover:bg-white/20",
};

const HOVER_TONE = {
  strong: "hover:text-slate-900 dark:hover:text-white",
  black: "hover:text-black dark:hover:text-white",
  danger: "hover:text-red-600",
  white: "hover:text-white",
  body: "hover:text-slate-700 dark:hover:text-slate-200",
  dangerSoft: "hover:text-red-700 dark:hover:text-red-300",
  blackPlain: "hover:text-black",
  accentLight: "hover:text-blue-500 dark:hover:text-blue-400",
  accentStrong: "hover:text-blue-700",
  "dark blue-300": "dark:hover:text-blue-300",
};

const JOINED = {
  start: "rounded-e-none",
  end: "rounded-s-none",
};

const REVEAL_IN = {
  modelRow:
    "peer opacity-0 pointer-events-none [@media(hover:none)]:static [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto pointer-fine:group-hover:static pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:pointer-events-auto focus:static focus:opacity-100 focus:pointer-events-auto",
};

const FOCUS_RING_COLOR = {
  blue: "focus:ring-blue-500",
  gray: "focus:ring-gray-500",
};

const DISABLED_FILL = {
  gray: "disabled:bg-gray-400",
  clear: "disabled:bg-transparent",
  hoverClear: "disabled:hover:bg-transparent",
  grayLight: "disabled:bg-gray-200",
};

const DISABLED_TONE = {
  gray: "disabled:text-gray-500",
  pale: "disabled:text-gray-200",
};

const DISABLED_OPACITY = {
  30: "disabled:opacity-30",
  "40": "disabled:opacity-40",
};

const FOCUS_ROW = {
  glass: "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20",
  gray: "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700",
  "gray-100 | zinc-700": "data-[focus]:bg-gray-100 dark:data-[focus]:bg-zinc-700",
  "red-500/10 | red-500/20": "data-[focus]:bg-red-500/10 dark:data-[focus]:bg-red-500/20",
};

const EDGE = {
  top2: "top-2",
  end2: "end-2",
  start2: "start-2",
};

const SIDE_LINE = {
  start: "border-s",
};

const PULL = {
  2: "-m-2",
  "-1": "-m-1",
};

const TAB_STATE = { active: TAB_BUTTON_ACTIVE_CLASS, idle: TAB_BUTTON_HOVER_CLASS };

export const BUTTON_LOOKS = {
  tabState: TAB_STATE,
  variant: VARIANT,
  mutedWhenDisabled: "dark:disabled:text-neutral-500 disabled:text-neutral-400",
  slateOutline: "focus-visible:outline-slate-500",
  menuFocus: "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20",
  rounded: ROUNDED,
  weight: WEIGHT,
  layout: LAYOUT,
  gap: GAP,
  fullWidth: "w-full",
  focusRing: "focus:outline-none focus:ring-2 focus:ring-offset-2",
  transition: TRANSITION,
  scale: SCALE,
  padding: PADDING,
  box: BOX,
  align: ALIGN,
  cursor: CURSOR,
  wrap: WRAP,
  truncate: "truncate",
  noShrink: "shrink-0",
  position: POSITION,
  antialiased: "antialiased",
  border: "border",
  overflowHidden: "overflow-hidden",
  outlineOffset: "focus-visible:outline-offset-2",
  disabledCursor: "disabled:cursor-default",
  grow: "flex-1",
  ring: "focus-visible:outline",
  tone: TONE,
  greyWhenDisabled: GREY_WHEN_DISABLED,
  fadedWhenDisabled: "disabled:opacity-50",
  blockedWhenDisabled: "disabled:cursor-not-allowed",
  mutedText: MUTED_TEXT,
  revealOnHover:
    "pointer-fine:opacity-0 pointer-fine:w-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
  focusOutline: FOCUS_OUTLINE,
  insetRing: "ring-1 ring-inset focus:z-10",
  gapX: GAP_X,
  layer: LAYER,
  edges: EDGES,
  line: LINE,
  fill: FILL,
  shadow: SHADOW,
  group: "group",
  hidden: "hidden",
  touch: "touch-manipulation",
  clickable: "pointer-events-auto",
  ps: PS,
  pe: PE,
  ms: MS,
  me: ME,
  maxWidth: MAX_WIDTH,
  opacity: OPACITY,
  insetTo: INSET_TO,
  ringLine: RING_LINE,
  h: H,
  w: W,
  outlineColor: OUTLINE_COLOR,
  outlineWidth: OUTLINE_WIDTH,
  compactFrom: COMPACT_FROM,
  py: PY,
  px: PX,
  spaceX: SPACE_X,
  justify: JUSTIFY,
  scaleSm: SCALE_SM,
  leading: LEADING,
  hoverFill: HOVER_FILL,
  hoverTone: HOVER_TONE,
  joined: JOINED,
  revealIn: REVEAL_IN,
  fixedSize: "flex-none",
  underlineOnHover: "hover:underline",
  underline: "underline",
  fullHeight: "h-full",
  focusRingColor: FOCUS_RING_COLOR,
  disabledFill: DISABLED_FILL,
  disabledTone: DISABLED_TONE,
  disabledOpacity: DISABLED_OPACITY,
  focusRow: FOCUS_ROW,
  noOutline: "focus:outline-0",
  minWidthNone: "min-w-0",
  squareAspect: "aspect-square",
  edge: EDGE,
  sideLine: SIDE_LINE,
  pull: PULL,
  inlineBlock: "inline-block",
  my: { "-2.5": "-my-2.5", "-0.5": "-my-0.5", "1": "my-1" },
  mt: { "2": "mt-2" },
  mb: { "-2.5": "-mb-2.5", "2": "mb-2", "4": "mb-4" },
  borderBottom: { "2": "border-b-2" },
  alignSelf: { start: "self-start", stretch: "self-stretch", center: "self-center" },
  alignSelfSm: { center: "sm:self-center", auto: "sm:self-auto" },
  mx: { "-1.5": "-mx-1.5" },
  flex: "flex",
  display: { "inline-flex": "inline-flex" },
  start: { "-0.5": "-start-0.5" },
  end: { "-0.5": "-end-0.5", "2": "end-2", "4": "end-4" },
  fitHeight: "h-fit",
  roundedStart: { md: "rounded-s-md" },
  focusLayer: { "10": "focus:z-10" },
  focusVisibleRing: { "2": "focus-visible:ring-2" },
  roundedEnd: { md: "rounded-e-md" },
  growWide: "flex-grow",
  shrinkNone: "flex-shrink-0",
  focusVisibleLayer: { "10": "focus-visible:z-10" },
  minHeight: { "10": "min-h-10", "8": "min-h-8", "14": "min-h-14" },
  displayMd: { hidden: "md:hidden" },
  ringBy: { inset: "ring-inset" },
  isolate: "isolate",
  hSm: { "12": "sm:h-12" },
  psSm: { "2": "sm:ps-2" },
  peSm: { "3": "sm:pe-3" },
  hoverShiftY: { "-0.5": "hover:-translate-y-0.5" },
  activeShiftY: { "0": "active:translate-y-0" },
  activeFill: { "white/25": "active:bg-white/25" },
  minWidth: { "90px": "min-w-[90px]" },
  disabledPointerEvents: { none: "disabled:pointer-events-none" },
  duration: { "300": "duration-300", "200": "duration-200" },
  column: "flex-col",
  focusRingBy: { "0": "focus:ring-0" },
  focusFill: {
    "white/20": "focus:bg-white/20",
    "slate-900/15 | white/20": "focus:bg-slate-900/15 dark:focus:bg-white/20",
  },
  insetX: { "0": "inset-x-0" },
  justifySelf: { end: "justify-self-end" },
  borderWidth: { "2": "border-2" },
  disabledDecoration: { "no-underline": "disabled:no-underline" },
};
