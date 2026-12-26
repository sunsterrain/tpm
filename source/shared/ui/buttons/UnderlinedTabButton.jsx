import { Button } from "../Button.jsx";

const TAB_THEMES = {
  blue: {
    selected:
      "border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500",
    idle: "border-transparent text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
  },
  slate: {
    selected:
      "border-slate-900 text-slate-900 disabled:border-neutral-400 dark:border-white dark:text-white",
    idle: "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white",
  },
};

/** Tab with a line under it that is coloured while `selected`. */
export function UnderlinedTabButton({ selected, theme = "blue", ...props }) {
  const colors = TAB_THEMES[theme] || TAB_THEMES.blue;
  return (
    <Button
      layout="rowStart"
      gap="1"
      padding="wide"
      cursor="pointer"
      disabledCursor
      mutedText="light"
      className={selected ? colors.selected : colors.idle}
      {...props}
    />
  );
}
