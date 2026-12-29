import { joinClassNames } from "../utils/joinClassNames.ts";

/** Background, border and shadow of a menu or popover. */
export const PANEL_SURFACES = {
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

export interface PanelLooks {
  surface?: keyof typeof PANEL_SURFACES;
  className?: string;
}

export function panelClassNames({ surface, className }: PanelLooks) {
  return joinClassNames(surface && PANEL_SURFACES[surface], className);
}
