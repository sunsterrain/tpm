// The looks scripts/looks.mjs gives a name to: which component an element becomes, and which classes each prop stands
// for. A flag is a string, a choice is an object. Entries are added to the tables the component already has.
const POPUP = "bg-white shadow-lg focus:outline-none ring-1 ring-slate-200 dark:ring-white/[15%]";
const HOVER = "hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25";
const FILL = (c, n = 600) => `bg-${c}-${n} text-white hover:bg-${c}-${n}/80 active:bg-${c}-${n}/75 focus-visible:outline-${c}-${n}`;
const GREY = "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50";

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
  accent: "text-blue-600",
  accentLight: "text-blue-500",
  positive: "text-green-600 dark:text-green-400",
  success: "text-green-600",
  successLight: "text-green-500",
  warning: "text-orange-500",
  amber: "text-amber-600 dark:text-amber-400",
  white: "text-white",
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
  transparent: "border-transparent",
};
const FILLS = {
  page: "bg-white dark:bg-zinc-900",
  raised: "bg-white dark:bg-zinc-800",
  glass: "bg-white dark:bg-white/5",
  glassStrong: "bg-white dark:bg-white/10",
  mist: "bg-slate-50 dark:bg-white/5",
  mistStrong: "bg-slate-50 dark:bg-white/10",
  slate: "bg-slate-100 dark:bg-white/10",
  slateSoft: "bg-slate-100 dark:bg-white/5",
  gray: "bg-gray-200 dark:bg-gray-700",
  grayLight: "bg-gray-100 dark:bg-gray-800",
  blue: "bg-blue-50 dark:bg-blue-500/10",
  red: "bg-red-50 dark:bg-red-500/10",
  dot: "bg-red-500",
  accent: "bg-blue-600",
  white: "bg-white",
};
const LAYER = { 10: "z-10", 20: "z-20", 30: "z-30", 40: "z-40", 50: "z-50", 60: "z-[60]", 70: "z-[70]", 80: "z-[80]", 100: "z-[100]" };
const EDGES = {
  all: "inset-0",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
  row: "inset-y-0",
  topEnd: "top-0 end-0",
  topStart: "top-0 start-0",
  bottomEnd: "bottom-0 end-0",
  bottomStart: "bottom-0 start-0",
  bottomBar: "bottom-0 start-0 end-0",
  topBar: "top-0 start-0 end-0",
  end: "end-0",
  start: "start-0",
};
const SHADOW = { sm: "shadow-sm", md: "shadow-md", lg: "shadow-lg", xl: "shadow-xl", "2xl": "shadow-2xl" };
const FADE = { all: "transition-all", colors: "transition-colors", opacity: "transition-opacity" };
const SIZE = Object.fromEntries([1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16].map((n) => [n, `h-${n} w-${n}`]));

export const TABLES = {
  Stack: {
    tone: TONE,
    line: LINE,
    fill: FILLS,
    layer: LAYER,
    edges: EDGES,
    position: { fixed: "fixed", sticky: "sticky" },
    shadow: SHADOW,
    transition: FADE,
    box: SIZE,
    clickThrough: "pointer-events-none",
    tabular: "tabular-nums",
    breakWords: "break-words",
    centered: "mx-auto",
    textSize: { xs: "text-xs", sm: "text-sm", base: "text-base", lg: "text-lg" },
    textAlign: { center: "text-center", start: "text-start" },
    weight: { medium: "font-medium", normal: "font-normal", semibold: "font-semibold", bold: "font-bold" },
    leading: { none: "leading-none", tight: "leading-tight", 5: "leading-5", 6: "leading-6" },
    caps: "uppercase tracking-wide",
  },
  Text: {
    tone: TONE,
    fill: FILLS,
    line: LINE,
    border: "border",
    layer: LAYER,
    edges: EDGES,
    transition: FADE,
    box: SIZE,
    weight: { medium: "font-medium", normal: "font-normal", semibold: "font-semibold", bold: "font-bold" },
    leading: { none: "leading-none", tight: "leading-tight", 5: "leading-5", 6: "leading-6", relaxed: "leading-relaxed" },
    align: { center: "text-center", start: "text-start", end: "text-end" },
    clickThrough: "pointer-events-none",
    tabular: "tabular-nums",
    breakWords: "break-words",
    overflowHidden: "overflow-hidden",
    caps: "uppercase tracking-wide",
    skeleton: "animate-pulse duration-500 transition-all",
    preLine: "whitespace-pre-line",
  },
  Button: {
    variant: {
      toolbar: HOVER,
      toolbarLight: "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/20 dark:active:bg-white/25",
      soft: "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15",
      highlighted: "bg-slate-900/20 dark:bg-white/20",
      chip: `bg-slate-900/10 dark:bg-white/10 ${HOVER}`,
      sidebar:
        "text-slate-900 dark:text-white sm:hover:bg-slate-900/15 active:bg-slate-900/25 sm:dark:hover:bg-white/20 dark:active:bg-white/25",
      sidebarStrong:
        "text-slate-900 dark:text-white sm:hover:bg-slate-900/20 active:bg-slate-900/25 sm:dark:hover:bg-white/20 dark:active:bg-white/25",
      sidebarDark: "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white",
      blue: FILL("blue"),
      red: FILL("red"),
      green: FILL("green"),
      ink: "bg-slate-900 text-white hover:bg-slate-900/80 active:bg-slate-900/75 dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75",
      tinted:
        "bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-200 hover:bg-blue-300 active:bg-blue-400 hover:bg-blue-300/80 active:bg-blue-400/80",
      faint: "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/20",
      editor: "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600",
      floating:
        "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-lg hover:shadow-xl",
      linkStrong: "font-semibold hover:underline disabled:pointer-events-none disabled:text-gray-400",
    },
    tone: TONE,
    greyWhenDisabled: { light: `${GREY} dark:disabled:text-neutral-200`, dark: `${GREY} dark:disabled:text-neutral-500` },
    fadedWhenDisabled: "disabled:opacity-50",
    blockedWhenDisabled: "disabled:cursor-not-allowed",
    mutedText: { light: "disabled:text-neutral-400", sidebar: "disabled:text-neutral-50 dark:disabled:text-neutral-400", sidebarStrong: "disabled:text-neutral-500 dark:disabled:text-neutral-400" },
    revealOnHover:
      "pointer-fine:opacity-0 pointer-fine:w-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
    focusOutline: { blue: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500", blueStrong: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600", none: "focus:outline-none" },
    insetRing: "ring-1 ring-inset focus:z-10",
    gapX: { 1.5: "gap-x-1.5", 1: "gap-x-1", 2: "gap-x-2" },
    layer: LAYER,
    edges: EDGES,
    line: LINE,
    fill: FILLS,
    box: SIZE,
    shadow: SHADOW,
    layout: { column: "flex flex-col", inlineStart: "inline-flex items-center justify-start" },
    padding: { square2: "p-0.5", y1: "py-1", y2: "py-2", roomy: "px-4 py-3", panel: "p-3", card: "p-4", row: "px-3 py-2.5", listRow: "px-2 py-1.5", pill: "px-3 py-1", dialog: "px-6 py-3", action: "px-4 py-2.5", tag: "px-2 py-0.5" },
    scale: { lg: "text-lg", iconSm: "text-xs leading-none" },
    rounded: { "2xl": "rounded-2xl" },
    group: "group",
    hidden: "hidden",
    touch: "touch-manipulation",
    clickable: "pointer-events-auto",
  },
  Field: {
    variant: {
      soft10: "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400",
      soft15: "bg-slate-100 dark:bg-white/15 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400",
      ringed: "ring-1 ring-inset ring-gray-300 focus:ring-blue-600 text-gray-900 dark:text-white",
    },
    layout: { filled: "border-none focus:ring-2 focus:ring-blue-600", filledInset: "border-none focus:ring-2 focus:ring-inset focus:ring-blue-600", checkbox: "appearance-none absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" },
    padding: { row: "px-3 py-2", rowTight: "px-3 py-1.5", roomy: "px-4 py-3" },
    text: { fine: "text-base sm:text-sm", fineLeading: "text-base sm:text-sm sm:leading-6" },
    grow: "flex-1",
    weight: { medium: "font-medium", semibold: "font-semibold" },
    fixedSize: "resize-none",
    slowFade: "transition duration-150 ease-in-out",
    greyWhenDisabled: "disabled:bg-gray-200 disabled:text-neutral-400",
    borderless: "border-none",
    quiet: "focus:outline-none",
  },
  // Every floating panel shares one table.
  MenuPanel: {
    surface: {
      popup: `${POPUP} dark:bg-[--main-dark-popup-color]`,
      popupPlain: `${POPUP} dark:bg-zinc-900 dark:text-gray-100`,
      popupZinc: `${POPUP} dark:bg-zinc-900`,
      editor: "bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none",
      bulk: "bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black/5 focus:outline-none",
      divided: "bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100",
      light: "bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none",
      card: "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 shadow-lg",
    },
    rounded: { md: "rounded-md", lg: "rounded-lg", xl: "rounded-xl", "2xl": "rounded-2xl", panel: "rounded-[16px]" },
    padding: { 1: "p-1", 2: "p-2", 3: "p-3", 4: "p-4", y1: "py-1", row: "px-3 py-2" },
    anchorGap: { 1: "[--anchor-gap:1px]", 4: "[--anchor-gap:4px]", 8: "[--anchor-gap:8px]" },
    placement: {
      below: "absolute top-full",
      end: "absolute end-0",
      start: "absolute start-0",
      belowStart: "absolute top-full start-0",
      belowEnd: "absolute top-full end-0",
      aboveStart: "absolute bottom-full start-0",
      aboveEnd: "absolute bottom-full end-0",
      floating: "absolute",
    },
    offset: { 1: "mt-1", 2: "mt-2", 3: "mt-3", up2: "-mt-2" },
    layer: LAYER,
    layout: { column: "flex flex-col", columnCenter: "flex flex-col justify-center", row: "flex" },
    gap: { 1: "gap-1", 2: "gap-2", 0.5: "gap-0.5", 3: "gap-3", 4: "gap-4" },
    width: { 44: "w-44", 48: "w-48", 52: "w-52", 56: "w-56", 60: "w-60", 64: "w-64", 72: "w-72", 200: "w-[200px]", full: "w-full", screen: "w-[calc(100vw-2rem)]", dialog: "w-[calc(100vw-2rem)] sm:w-[380px]" },
    grow: { topEnd: "origin-top-right", topStart: "origin-top-left", bottomEnd: "origin-bottom-right" },
    textSize: { sm: "text-sm", fine: "text-base sm:text-sm", base: "text-base" },
    textAlign: { start: "text-start" },
    tone: TONE,
    scroll: { y: "overflow-y-auto", hidden: "overflow-hidden", auto: "overflow-auto" },
    fade: "transition data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in",
    fullHeightAuto: "h-auto",
    flushSides: "mx-0",
    quiet: "focus:outline-none",
  },
  // A row of a menu or a suggestion list.
  OptionRow: {
    highlight: {
      popup:
        "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 hover:bg-slate-900/10 active:bg-slate-900/[15%] dark:hover:bg-white/20 dark:active:bg-white/25",
      focus: "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20",
    },
    rounded: { tenPx: "rounded-[10px]", lg: "rounded-lg", md: "rounded-md" },
    layout: { between: "flex items-center justify-between", start: "flex items-center justify-start", row: "flex items-center", column: "flex flex-col" },
    text: { menu: "text-base sm:text-sm font-normal", fine: "text-base sm:text-sm", sm: "text-sm" },
    padding: { menu: "px-2 py-2.5", compact: "px-2 py-1.5", slim: "px-2 py-2", 2: "p-2", row: "px-3 py-2" },
    gap: { 1: "gap-1", 1.5: "gap-1.5", 2: "gap-2", 3: "gap-3" },
    fullWidth: "w-full",
    cursor: { pointer: "cursor-pointer", default: "cursor-default" },
    group: "group",
    transition: FADE,
    tone: TONE,
    noSelect: "select-none",
    position: { relative: "relative" },
    align: { start: "text-start" },
    truncate: "truncate",
  },
  // What a call adds to ThemedButton. Its own size and colour classes come later in the stylesheet, hence the "!".
  ThemedButton: {
    fullWidth: "w-full",
    text: { sm: "!text-sm", xs: "!text-xs", smFromSmall: "!text-base sm:!text-sm" },
    height: { 7: "!h-7", 8: "!h-8", 9: "!h-9", 10: "!h-10", 11: "!h-11", 12: "!h-12", auto: "!h-auto" },
    corners: { md: "!rounded-md", lg: "!rounded-lg", xl: "!rounded-xl", full: "!rounded-full" },
    px: { 1: "!px-1", 2: "!px-2", 2.5: "!px-2.5", 3: "!px-3", 4: "!px-4" },
    nowrap: "whitespace-nowrap",
    group: "group",
    fitWidth: "w-fit",
    grow: { fill: "grow", equal: "flex-1" },
    noShrink: "shrink-0",
    truncate: "truncate",
    joined: { start: "rounded-e-none", end: "rounded-s-none" },
    mx: { auto: "mx-auto" },
    mt: { 1: "mt-1", 2: "mt-2", 3: "mt-3", 4: "mt-4", 5: "mt-5", 6: "mt-6" },
  },
  Dropdown: {
    position: { relative: "relative", fromSmall: "sm:relative" },
    layout: { inline: "inline-block", row: "flex", block: "block" },
    align: { start: "text-start" },
    pushEnd: "ms-auto",
    layer: LAYER,
    grow: { fill: "grow", fillMinZero: "min-w-0 grow" },
    fullWidth: "w-full",
    noShrink: "shrink-0",
    joined: "-ms-px",
  },
};

// `table`: whose looks it takes. `of`: what it renders, when it is new. `min`: how many classes must get a name before
// a plain element is worth turning into the component.
const headless = (component, of, table, doc) => ({ component, of, table, from: "@headlessui/react", doc });
// `base`: the component that renders the element and has the looks.
const host = (component, base, doc) => ({ component, base, table: base, min: 2, doc });
export const ELEMENTS = {
  MenuButton: headless("MenuTrigger", "MenuButton", "Button", "The button that opens a menu, with the looks of Button."),
  PopoverButton: headless("PopoverTrigger", "PopoverButton", "Button", "The button that opens a popover, with the looks of Button."),
  MenuItems: headless("MenuPanel", "MenuItems", "MenuPanel", "The panel of a menu."),
  PopoverPanel: headless("PopoverCard", "PopoverPanel", "MenuPanel", "The panel of a popover, with the looks of MenuPanel."),
  ComboboxOptions: headless("OptionList", "ComboboxOptions", "MenuPanel", "The suggestions under a search field, with the looks of MenuPanel."),
  ComboboxOption: headless("OptionRow", "ComboboxOption", "OptionRow", "One suggestion in an OptionList."),
  ComboboxInput: headless("ComboboxField", "ComboboxInput", "Field", "The text field of a suggestion list, with the looks of Field."),
  Menu: { ...headless("Dropdown", "Menu", "Dropdown", "A menu: its button and its panel, positioned together."), fixed: { as: "div" } },
  TextareaAutosize: { component: "GrowingTextArea", of: "TextareaAutosize", table: "Field", from: "react-textarea-autosize", default: true, doc: "A text area that grows with its text, with the looks of Field." },
  button: { component: "Button", table: "Button", min: 3 },
  input: { component: "Field", table: "Field", min: 3 },
  textarea: { component: "TextAreaField", table: "Field", min: 3 },
  div: { component: "Stack", table: "Stack", min: 2 },
  p: { component: "Paragraph", table: "Text", min: 2 },
  span: { component: "Text", table: "Text", min: 2 },
  a: host("Anchor", "Text", "A link, with the looks of Text."),
  td: host("TableCell", "Text", "A cell of a table, with the looks of Text."),
  th: host("TableHeader", "Text", "The heading of a table column, with the looks of Text."),
  summary: host("SummaryLine", "Text", "The line of a <details> block that opens it, with the looks of Text."),
  pre: host("Preformatted", "Text", "Text that keeps its line breaks, with the looks of Text."),
  code: host("CodeText", "Text", "A piece of code, with the looks of Text."),
  label: host("Label", "Stack", "The label around or beside a form field, with the looks of Stack."),
  ul: host("List", "Stack", "A list, with the looks of Stack."),
  DialogTitle: headless("DialogTitleText", "DialogTitle", "Text", "The title of a dialog, with the looks of Text."),
};
// Components that already hand their props to one of the tables, and the props they set themselves.
export const EXISTING = {
  Button: { table: "Button", sets: [] },
  IconButton: { table: "Button", sets: ["padding"] },
  MenuItemButton: { table: "Button", sets: ["variant", "fullWidth"] },
  ConfirmationButton: { table: "Button", sets: [], file: "ui/ConfirmationButton.jsx" },
  Field: { table: "Field", sets: [] },
  TextAreaField: { table: "Field", sets: [] },
  SelectField: { table: "Field", sets: [] },
  Text: { table: "Text", sets: [] },
  Paragraph: { table: "Text", sets: [] },
  Heading: { table: "Text", sets: [] },
  Stack: { table: "Stack", sets: [] },
  Row: { table: "Stack", sets: ["layout", "align"] },
  Column: { table: "Stack", sets: ["layout"] },
  CenteredRow: { table: "Stack", sets: ["layout", "align", "justify"] },
  SplitRow: { table: "Stack", sets: ["layout", "align", "justify"] },
  Panel: { table: "Stack", sets: ["surface"] },
  WrappingRow: { table: "Stack", sets: ["layout"] },
  InlineRow: { table: "Text", sets: ["layout"] },
  ThemedButton: { table: "ThemedButton", sets: [], file: "ui/ThemedButton.jsx" },
};

const pop = { enter: "transition ease-out duration-100", enterFrom: "transform opacity-0 scale-95", enterTo: "transform opacity-100 scale-100", leave: "transition ease-in duration-75", leaveFrom: "transform opacity-100 scale-100", leaveTo: "transform opacity-0 scale-95" };
export const TRANSITIONS = [{ name: "PopTransition", of: "Transition", sets: pop, doc: "Lets a menu or a small panel pop in and out." }];

// Names shared by several tables, for what the first groups leave over.
const MORE_PULL = (side) => Object.fromEntries(["0", "0.5", "1", "1.5", "2", "2.5", "3", "4", "5", "6", "7", "8", "9", "10", "12"].map((n) => [n, `${side}-${n}`]));
const MORE_SIDES = { ps: MORE_PULL("ps"), pe: MORE_PULL("pe"), ms: { ...MORE_PULL("ms"), auto: "ms-auto" }, me: { ...MORE_PULL("me"), auto: "me-auto" } };
const MORE_MAX_WIDTH = Object.fromEntries(["none", "full", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl"].map((n) => [n, `max-w-${n}`]));
const MORE_OPACITY = { none: "opacity-0", half: "opacity-50", muted: "opacity-70", dim: "opacity-75", full: "opacity-100" };
const MORE_EDGES = { top: "top-0", bottom: "bottom-0", start: "start-0", end: "end-0", sides: "inset-x-0", middle: "top-1/2 -translate-y-1/2" };
const MORE_CLAMP = { 1: "line-clamp-1", 2: "line-clamp-2", 3: "line-clamp-3" };
const MORE_RING = { slate: "ring-1 ring-slate-400 dark:ring-slate-600", slateInset: "ring-1 ring-inset ring-slate-200", white: "ring-1 ring-white dark:ring-white/10" };
const MORE_HEIGHT = Object.fromEntries(["7", "8", "9", "10", "11", "12"].map((n) => [n, `h-${n}`]));
const MORE_WIDTH = Object.fromEntries(["5", "7", "8", "9", "10", "11", "12", "16", "20", "24", "32", "40", "48", "64", "fit", "auto", "2/3", "1/2"].map((n) => [n, `w-${n}`]));
const more = {
  Stack: {
    ...MORE_SIDES, maxWidth: MORE_MAX_WIDTH, opacity: MORE_OPACITY, insetTo: MORE_EDGES, lineClamp: MORE_CLAMP, ringLine: MORE_RING, h: MORE_HEIGHT, w: MORE_WIDTH,
    rounded: { base: "rounded", tenPx: "rounded-[10px]" },
    textSize: { fine: "text-[11px]", "2xl": "text-2xl", field: "text-base sm:text-sm" },
    align: { baseline: "items-baseline" },
    layout: { columnReverse: "flex flex-col-reverse", columnThenRow: "flex flex-col sm:flex-row", inlineBlock: "inline-block", block: "block" },
    highlight: {
      menuRow: "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10",
      glass: "hover:bg-slate-900/10 dark:hover:bg-white/20",
      glassSoft: "hover:bg-slate-900/10 dark:hover:bg-white/10",
    },
    fill: { popup: "bg-white dark:bg-[--main-dark-popup-color]", main: "bg-white dark:bg-[--main-dark-color]", slateMist: "bg-slate-100", grayMist: "bg-gray-100", grayFaint: "bg-gray-50", warning: "bg-yellow-50", danger: "bg-red-50" },
    line: { glass: "border-slate-900/10 dark:border-white/10", danger: "border-red-200", grayFaint: "border-gray-100" },
    duration: { 200: "duration-200", 300: "duration-300" },
    nowrap: "whitespace-nowrap", preLine: "whitespace-pre-line", italic: "italic", dashed: "border-dashed", minScreen: "min-h-screen", isolate: "isolate", unselectable: "select-none", fitHeight: "h-fit", fixedSize: "flex-none", growWide: "flex-grow", fadeAll: "transition",
    alignSm: { center: "sm:items-center", end: "sm:items-end" }, justifySm: { between: "sm:justify-between", end: "sm:justify-end", center: "sm:justify-center" },
  },
  Text: {
    ...MORE_SIDES, maxWidth: MORE_MAX_WIDTH, opacity: MORE_OPACITY, insetTo: MORE_EDGES, lineClamp: MORE_CLAMP, ringLine: MORE_RING, h: MORE_HEIGHT, w: MORE_WIDTH,
    rounded: { base: "rounded", sm: "rounded-sm", lg: "rounded-lg", xl: "rounded-xl" },
    layout: { column: "flex flex-col", inlineRow: "inline-flex items-center", inlineCenter: "inline-flex items-center justify-center" },
    justify: { center: "justify-center", between: "justify-between", end: "justify-end", start: "justify-start" },
    alignItems: { center: "items-center", start: "items-start", end: "items-end" },
    column: "flex-col",
    scale: { fine: "text-[11px]", tiny: "text-[10px]", smFromSmall: "text-base sm:text-sm" },
    fill: { slateGlass: "bg-slate-900/10 dark:bg-white/10", slateGlassFaint: "bg-slate-900/5 dark:bg-white/10" },
    cursor: { default: "cursor-default", pointer: "cursor-pointer" },
    from: { small: "sm:block", smallInline: "sm:inline", onlyPhone: "sm:hidden" },
    composerWidth: { label: "@[430px]/chat-composer:block @[430px]/chat-composer:max-w-[110px] @[500px]/chat-composer:max-w-[150px] @[1500px]/chat-composer:max-w-[200px]" },
    tracking: { tight: "tracking-tight", wide: "tracking-wide" },
    fixedSize: "flex-none", underlineOnHover: "hover:underline", breakAll: "break-all", mono: "font-mono", pulse: "animate-pulse", ping: "animate-ping", squareAspect: "aspect-square", fullHeight: "h-full", gradient: "bg-clip-text text-transparent", shrinkNone: "flex-shrink-0",
  },
  Button: {
    ...MORE_SIDES, maxWidth: MORE_MAX_WIDTH, opacity: MORE_OPACITY, insetTo: MORE_EDGES, ringLine: MORE_RING, h: MORE_HEIGHT, w: MORE_WIDTH,
    outlineColor: { blue: "focus-visible:outline-blue-600", blueBright: "focus-visible:outline-blue-500", slate: "focus-visible:outline-slate-900", white: "focus-visible:outline-white" },
    outlineWidth: { 2: "focus-visible:outline-2" },
    compactFrom: { medium: "md:p-1 md:rounded-md" },
    py: { "1": "py-1", "1.5": "py-1.5", "2": "py-2", "2.5": "py-2.5", "3": "py-3" },
    px: { "1": "px-1", "1.5": "px-1.5", "2": "px-2", "2.5": "px-2.5", "3": "px-3", "4": "px-4" },
    spaceX: { 1: "space-x-1", 2: "space-x-2", 3: "space-x-3" },
    gap: { 3: "gap-3" },
    justify: { start: "justify-start", center: "justify-center", between: "justify-between" },
    scaleSm: { sm: "sm:text-sm", base: "sm:text-base" },
    leading: { 5: "leading-5", 6: "leading-6", normal: "leading-normal", none: "leading-none" },
    hoverFill: { glass: "hover:bg-slate-900/10 dark:hover:bg-white/20", glassSoft: "hover:bg-slate-900/10 dark:hover:bg-white/10", glassFaint: "hover:bg-slate-900/5 dark:hover:bg-white/10", gray: "hover:bg-gray-100 dark:hover:bg-gray-700", grayStrong: "hover:bg-gray-200 dark:hover:bg-gray-600", danger: "hover:bg-red-50 dark:hover:bg-red-900/20", white: "hover:bg-white/20" },
    hoverTone: { strong: "hover:text-slate-900 dark:hover:text-white", black: "hover:text-black dark:hover:text-white", danger: "hover:text-red-600", white: "hover:text-white" },
    joined: { start: "rounded-e-none", end: "rounded-s-none" },
    revealIn: { modelRow: "peer opacity-0 pointer-events-none [@media(hover:none)]:static [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto pointer-fine:group-hover:static pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:pointer-events-auto focus:static focus:opacity-100 focus:pointer-events-auto" },
    fixedSize: "flex-none", underlineOnHover: "hover:underline", underline: "underline", fullHeight: "h-full",
  },
  Field: {
    ...MORE_SIDES, maxWidth: MORE_MAX_WIDTH, h: MORE_HEIGHT, w: MORE_WIDTH,
    line: { gray: "border border-gray-300 dark:border-gray-500", grayZinc: "border border-gray-300 dark:border-zinc-600" },
    focusLine: { blue: "focus:ring-blue-500 focus:border-blue-500 dark:focus:border-blue-500 dark:focus:ring-blue-500", blueRing: "focus:ring-blue-500 focus:border-blue-500", none: "focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:outline-none" },
    fill: { zinc: "bg-white dark:bg-zinc-700", zincDark: "dark:bg-zinc-700", slate: "bg-slate-100 dark:bg-white/10", clear: "bg-transparent" },
    tone: { strong: "text-slate-900 dark:text-white", gray: "text-gray-900 dark:text-white" },
    hint: { slate: "placeholder:text-slate-600 dark:placeholder:text-slate-400", slateLight: "placeholder:text-slate-400" },
    dimmedWhenDisabled: { dark: "dark:disabled:bg-gray-700 dark:disabled:text-neutral-500 dark:disabled:opacity-50", all: "disabled:text-gray-500 disabled:opacity-50 dark:disabled:bg-gray-700 dark:disabled:text-neutral-500 dark:disabled:opacity-50" },
    centered: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    py: { 1: "py-1", "1.5": "py-1.5", 2: "py-2", "2.5": "py-2.5", 3: "py-3" }, px: { 2: "px-2", 3: "px-3", 4: "px-4" }, mt: { 1: "mt-1", 2: "mt-2", 4: "mt-4" },
    leading: { normal: "leading-normal", 6: "leading-6", sm6: "sm:leading-6" },
    fullHeight: "h-full", block: "block", mono: "font-mono", noBorder: "border-0", plainLook: "appearance-none", growWide: "flex-grow", minZero: "min-w-0", lifted: "shadow-sm",
  },
  MenuPanel: {
    maxHeight: { tall: "[--anchor-padding:1rem] [--anchor-max-height:450px] sm:[--anchor-max-height:600px]", list: "max-h-72" },
    height: { modelList: "h-[calc(100vh-250px)]", auto: "h-auto" },
    startFromSmall: "sm:start-auto",
    line: { slate: "border border-slate-200 dark:border-slate-700" },
    fill: { popup: "bg-white dark:bg-[--main-dark-popup-color]" },
    ring: { glass: "ring-1 ring-black/5 dark:ring-white/[15%]", black: "ring-1 ring-black ring-opacity-5" },
    shadow: { md: "shadow-md", lg: "shadow-lg" },
    rowLines: "divide-y divide-gray-100",
    smooth: "antialiased",
  },
};
// Named after the first two rounds, for what stood out in what they left.
const AGAIN_TONE = {
  ink: "text-slate-800 dark:text-slate-200", black: "text-black dark:text-white", grayBody: "text-gray-700 dark:text-gray-200", grayInk: "text-gray-800 dark:text-gray-200", grayStrongSoft: "text-gray-900 dark:text-gray-100", grayQuiet: "text-gray-600 dark:text-gray-200",
  slateStrong: "text-slate-900", slateBody: "text-slate-700", slateMuted: "text-slate-500", grayFaint: "text-gray-400", grayPlain: "text-gray-700", grayPale: "text-gray-300", red: "text-red-600", blackPlain: "text-black",
  dangerInk: "text-red-700 dark:text-red-400", dangerStrong: "text-red-800 dark:text-red-300", dangerSoft: "text-red-700 dark:text-red-300", warningInk: "text-yellow-800 dark:text-yellow-200", amberInk: "text-amber-800 dark:text-amber-200",
  whiteStrong: "text-white/85", whiteSoft: "text-white/80", whiteMuted: "text-white/70", whiteFaint: "text-white/50",
};
const AGAIN_FILL = {
  slateFaint: "bg-slate-50", slatePlain: "bg-slate-200", grayDim: "bg-gray-100 dark:bg-gray-700", grayZinc: "bg-gray-100 dark:bg-zinc-800", grayZincStrong: "bg-gray-200 dark:bg-zinc-700", grayDeep: "bg-gray-200 dark:bg-gray-600", whiteGray: "bg-white dark:bg-gray-700", whiteGrayDeep: "bg-white dark:bg-gray-800", codeGray: "bg-gray-50 dark:bg-gray-900", whitePlain: "bg-white",
  ink: "bg-slate-900 dark:bg-white", black: "bg-black", clear: "bg-transparent", green: "bg-green-500", greenStrong: "bg-green-600", orange: "bg-orange-500", yellow: "bg-yellow-500", redStrong: "bg-red-600", slateGlassStrong: "bg-slate-900/20 dark:bg-white/20", inkFaint: "bg-slate-900/5", inkSoft: "bg-slate-900/10", inkMid: "bg-slate-900/20",
  whiteGlass: "bg-white/10", whiteGlassStrong: "bg-white/20", blueSoft: "bg-blue-50 dark:bg-blue-900/20", blueGlass: "bg-blue-50 dark:bg-blue-500/10", blueGlassStrong: "bg-blue-50 dark:bg-blue-500/20", redSoft: "bg-red-50 dark:bg-red-900/20", redGlass: "bg-red-50 dark:bg-red-500/10", yellowSoft: "bg-yellow-50 dark:bg-yellow-900/20", amberSoft: "bg-amber-50 dark:bg-amber-900/20", greenSoft: "bg-green-50 dark:bg-green-900/20",
};
const AGAIN_LINE = {
  whiteGlass: "border-slate-200 dark:border-white/10", blue: "border-blue-500", blueStrong: "border-blue-600", yellow: "border-yellow-400 dark:border-yellow-400/60", yellowSoft: "border-yellow-200 dark:border-yellow-800", amberSoft: "border-amber-200 dark:border-amber-800", blueSoft: "border-blue-200 dark:border-blue-800", redSoft: "border-red-200 dark:border-red-800", greenSoft: "border-green-200 dark:border-green-800",
  slateDeep: "border-slate-400 dark:border-slate-600", gray300: "border-gray-300", gray500: "border-gray-500", grayZinc: "border-gray-200 dark:border-zinc-700", grayZincStrong: "border-gray-300 dark:border-zinc-600", clear: "border-transparent",
};
const AGAIN_HOVER_FILL = {
  mist: "hover:bg-slate-50 dark:hover:bg-white/5", grayZinc: "hover:bg-gray-100 dark:hover:bg-zinc-700", grayStrongDim: "hover:bg-gray-200 dark:hover:bg-gray-800", blackGlass: "hover:bg-black/5 dark:hover:bg-white/20", pressed: "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15", suffix: "hover:bg-slate-200 active:bg-slate-300 dark:hover:bg-white/10 dark:active:bg-white/15",
  whiteGlass: "hover:bg-white/10 active:bg-white/15", whiteGlassPlain: "hover:bg-white/20", redPressed: "hover:bg-red-600/80 active:bg-red-600/75", whitePlain: "hover:bg-white", grayDeep: "hover:bg-gray-700", none: "hover:bg-transparent",
  glassPressed: "hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25", glassPressedSoft: "hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/20 dark:active:bg-white/25", toolbar: "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700",
};
const AGAIN_HOVER_TONE = {
  strong: "hover:text-slate-900 dark:hover:text-white", body: "hover:text-slate-700 dark:hover:text-slate-200", dangerSoft: "hover:text-red-700 dark:hover:text-red-300", blackPlain: "hover:text-black", accent: "hover:text-blue-600 dark:hover:text-blue-400", accentLight: "hover:text-blue-500 dark:hover:text-blue-400", accentPlain: "hover:text-blue-500", accentStrong: "hover:text-blue-700",
};
const AGAIN_WRAP = { keep: "whitespace-pre", keepAndWrap: "whitespace-pre-wrap break-words", keepLoose: "whitespace-pre-wrap", lines: "whitespace-pre-line" };
const AGAIN_OVERFLOW = { hidden: "overflow-hidden", auto: "overflow-auto", x: "overflow-x-auto", y: "overflow-y-auto" };
const AGAIN_PULL = { 1: "-m-1", 1.5: "-m-1.5", 2: "-m-2" };
const again = {
  Stack: {
    tone: AGAIN_TONE, fill: AGAIN_FILL, line: AGAIN_LINE, hoverFill: AGAIN_HOVER_FILL, hoverTone: AGAIN_HOVER_TONE, scroll: AGAIN_OVERFLOW, wrapText: AGAIN_WRAP,
    prose: { full: "prose dark:prose-invert", small: "prose prose-sm dark:prose-invert" },
    ringLine: { glass: "ring-1 ring-slate-200 dark:ring-white/[15%]", blue: "ring-1 ring-blue-600", blueLight: "ring-1 ring-blue-500" },
    divide: { glass: "divide-y divide-slate-200 dark:divide-white/10" },
    marker: { disc: "list-disc", none: "list-none" },
    sideLine: { start: "border-s", startThick: "border-s-2", thick: "border-2" },
    borderless: "border-0", mono: "font-mono", breakAll: "break-all", breakWords: "break-words", growToFill: "grow", noPrint: "hide-when-print", grayscale: "grayscale",
    from: { small: "hidden sm:block", smallFlex: "hidden sm:flex", medium: "hidden md:flex", mediumBlock: "hidden md:block", onlyPhone: "sm:hidden" },
    edge: { top2: "top-2", start2: "start-2", end2: "end-2" },
    toast: { slideUp: "transition data-[closed]:opacity-0 data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]" },
    minWidthNone: "min-w-0", cursor: { default: "cursor-default", pointer: "cursor-pointer", resize: "cursor-col-resize" },
  },
  Text: {
    tone: AGAIN_TONE, fill: AGAIN_FILL, line: AGAIN_LINE, hoverFill: AGAIN_HOVER_FILL, hoverTone: AGAIN_HOVER_TONE, scroll: AGAIN_OVERFLOW, wrapText: AGAIN_WRAP, pull: AGAIN_PULL,
    underneath: { hover: "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25" },
    marker: { none: "list-none", hidden: "list-none [&::-webkit-details-marker]:hidden" },
    turnsIcon: "[&[data-state=open]>svg]:rotate-90",
    vertical: { top: "align-top", middle: "align-middle" },
    maxHeight: { 200: "max-h-[200px]", 400: "max-h-[400px]", 60: "max-h-60", 96: "max-h-96" },
    uppercase: "uppercase", underline: "underline", noUnderline: "no-underline", breakWords: "break-words", flushMargin: "m-0", growToFill: "grow", group: "group", fullWidth: "w-full", noShrink: "shrink-0", behind: "-z-0",
    transition: { colors: "transition-colors", all: "transition-all", some: "transition" }, bordered: "border", shadow: { sm: "shadow-sm", md: "shadow-md", lg: "shadow-lg" },
    outline: { off: "focus-visible:outline-offset-2 focus-visible:outline-blue-500", blue: "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500" },
    ringLine: { glass: "ring-1 ring-slate-200 dark:ring-white/[15%]" }, sideLine: { bottom: "border-b", startThick: "border-s-2" },
  },
  Button: {
    tone: AGAIN_TONE, fill: AGAIN_FILL, line: AGAIN_LINE, hoverFill: AGAIN_HOVER_FILL, hoverTone: AGAIN_HOVER_TONE,
    focusRingColor: { blue: "focus:ring-blue-500", gray: "focus:ring-gray-500", red: "focus:ring-red-500" },
    disabledFill: { gray: "disabled:bg-gray-400", clear: "disabled:bg-transparent", hoverClear: "disabled:hover:bg-transparent", grayLight: "disabled:bg-gray-200" },
    disabledTone: { gray: "disabled:text-gray-500", pale: "disabled:text-gray-200" },
    disabledOpacity: { 30: "disabled:opacity-30", 50: "disabled:opacity-50" },
    focusRow: { glass: "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20", gray: "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700" },
    outlineColor: { slateMid: "focus-visible:outline-slate-600", red: "focus-visible:outline-red-500" },
    layout: { plainRow: "flex", inline: "inline-flex", block: "block" }, noOutline: "focus:outline-0", minWidthNone: "min-w-0", squareAspect: "aspect-square",
    edge: { top2: "top-2", end2: "end-2", start2: "start-2" }, sideLine: { start: "border-s", bottom: "border-b" }, cursor: { notAllowed: "cursor-not-allowed", pointer: "cursor-pointer", default: "cursor-default" }, pull: AGAIN_PULL, wrapText: AGAIN_WRAP,
    ringLine: { gray: "ring-1 ring-inset ring-gray-300" },
  },
  Field: {
    check: { blue: "h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600" },
    lineColor: { gray: "border-gray-300 dark:border-gray-500", gray300: "border-gray-300", slate: "border-slate-300" }, bordered: "border",
    focusRing: { blueStrong: "focus:ring-blue-600", blue: "focus:ring-blue-500" }, focusLineDark: { blue: "dark:focus:border-blue-500", blueStrong: "focus:border-blue-600 dark:focus:border-blue-600" },
    fill: { zincDeepDark: "dark:bg-zinc-800", slatePlain: "bg-slate-100" }, scaleSm: { sm: "sm:text-sm" }, disabledTone: { gray: "disabled:text-gray-500" }, disabledOpacity: { 50: "disabled:opacity-50" }, disabledCursor: { default: "disabled:cursor-default" }, p: { 2: "p-2", 3: "p-3" },
  },
};
for (const round of [more, again])
  for (const [owner, axes] of Object.entries(round))
    for (const [axis, v] of Object.entries(axes)) {
      const own = TABLES[owner];
      if (!Object.hasOwn(own, axis)) own[axis] = v;
      else if (typeof own[axis] !== typeof v) throw new Error(`looks: ${owner}.${axis} is both a flag and a choice`);
      else if (typeof v !== "string")
        for (const [name, classes] of Object.entries(v))
          if ((own[axis][name] ??= classes) !== classes) throw new Error(`looks: ${owner}.${axis}.${name} is named twice`);
    }
