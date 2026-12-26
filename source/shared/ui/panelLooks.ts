const SURFACE = {
  popup:
    "bg-white shadow-lg focus:outline-none ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color]",
  popupPlain:
    "bg-white shadow-lg focus:outline-none ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-zinc-900 dark:text-gray-100",
  editor: "bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none",
  divided:
    "bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100",
  light: "bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none",
  card: "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 shadow-lg",
};

const ROUNDED = {
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  panel: "rounded-[16px]",
};

const PADDING = {
  1: "p-1",
  2: "p-2",
  4: "p-4",
  y1: "py-1",
};

const ANCHOR_GAP = {
  1: "[--anchor-gap:1px]",
  4: "[--anchor-gap:4px]",
  8: "[--anchor-gap:8px]",
};

const PLACEMENT = {
  below: "absolute top-full",
  end: "absolute end-0",
  start: "absolute start-0",
  belowStart: "absolute top-full start-0",
  floating: "absolute",
};

const OFFSET = {
  1: "mt-1",
  2: "mt-2",
  3: "mt-3",
  up2: "-mt-2",
};

const LAYER = {
  10: "z-10",
  20: "z-20",
  40: "z-40",
  50: "z-50",
  60: "z-[60]",
  70: "z-[70]",
  80: "z-[80]",
  100: "z-[100]",
  "301": "z-[301]",
  "210": "z-[210]",
};

const LAYOUT = {
  column: "flex flex-col",
  columnCenter: "flex flex-col justify-center",
  row: "flex",
};

const GAP = {
  1: "gap-1",
  2: "gap-2",
};

const WIDTH = {
  44: "w-44",
  48: "w-48",
  52: "w-52",
  56: "w-56",
  60: "w-60",
  64: "w-64",
  200: "w-[200px]",
  full: "w-full",
  screen: "w-[calc(100vw-2rem)]",
  dialog: "w-[calc(100vw-2rem)] sm:w-[380px]",
};

const GROW = {
  topEnd: "origin-top-right",
  topStart: "origin-top-left",
};

const TEXT_SIZE = {
  sm: "text-sm",
  fine: "text-base sm:text-sm",
};

const TONE = {
  strong: "text-slate-900 dark:text-white",
};

const SCROLL = {
  y: "overflow-y-auto",
  hidden: "overflow-hidden",
  auto: "overflow-auto",
};

const MAX_HEIGHT = {
  tall: "[--anchor-padding:1rem] [--anchor-max-height:450px] sm:[--anchor-max-height:600px]",
  list: "max-h-72",
  "calc(100svh-100px)": "max-h-[calc(100svh-100px)]",
};

const HEIGHT = {
  modelList: "h-[calc(100vh-250px)]",
};

const LINE = {
  slate: "border border-slate-200 dark:border-slate-700",
};

const FILL = {
  popup: "bg-white dark:bg-[--main-dark-popup-color]",
};

const RING = {
  glass: "ring-1 ring-black/5 dark:ring-white/[15%]",
  black: "ring-1 ring-black ring-opacity-5",
  "1": "ring-1",
};

const SHADOW = {
  md: "shadow-md",
  lg: "shadow-lg",
};

export const PANEL_LOOKS = {
  surface: SURFACE,
  rounded: ROUNDED,
  padding: PADDING,
  anchorGap: ANCHOR_GAP,
  placement: PLACEMENT,
  offset: OFFSET,
  layer: LAYER,
  layout: LAYOUT,
  gap: GAP,
  width: WIDTH,
  grow: GROW,
  textSize: TEXT_SIZE,
  tone: TONE,
  scroll: SCROLL,
  fade: "transition data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in",
  fullHeightAuto: "h-auto",
  flushSides: "mx-0",
  quiet: "focus:outline-none",
  maxHeight: MAX_HEIGHT,
  height: HEIGHT,
  startFromSmall: "sm:start-auto",
  line: LINE,
  fill: FILL,
  ring: RING,
  shadow: SHADOW,
  rowLines: "divide-y divide-gray-100",
  smooth: "antialiased",
  maxWidth: { "200px": "max-w-[200px]" },
  minWidthSm: { "200px": "sm:min-w-[200px]" },
  w: {
    "280px": "w-[280px]",
    "500px": "w-[500px]",
    "300px": "w-[300px]",
    "320px": "w-[320px]",
    "min(360px,calc(100vw-2rem))": "w-[min(360px,calc(100vw-2rem))]",
    "160px": "w-[160px]",
    "calc(100vw-16px)": "w-[calc(100vw-16px)]",
  },
  start: { "4": "start-4" },
  end: { "4": "end-4", "0": "end-0" },
  endSm: { auto: "sm:end-auto" },
  startSm: { "0": "sm:start-0" },
  wSm: { "360px": "sm:w-[360px]", "320px": "sm:w-[320px]", "380px": "sm:w-[380px]" },
  pb: { "4": "pb-4" },
  top: { "-1/2": "-top-1/2" },
  mxSm: { "0": "sm:mx-0" },
};
