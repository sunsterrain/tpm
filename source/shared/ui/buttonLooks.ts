import { joinClassNames } from "../utils/joinClassNames.ts";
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

/** The looks a button, menu button or popover button can have. */
export const BUTTON_VARIANTS = {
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

export const TAB_STATES = { active: TAB_BUTTON_ACTIVE_CLASS, idle: TAB_BUTTON_HOVER_CLASS };

export interface ButtonLooks {
  variant?: keyof typeof BUTTON_VARIANTS | false | null;
  tabState?: keyof typeof TAB_STATES;
  className?: string;
}

export function buttonClassNames({ variant, tabState, className }: ButtonLooks) {
  return joinClassNames(
    variant && BUTTON_VARIANTS[variant],
    tabState && TAB_STATES[tabState],
    className,
  );
}
