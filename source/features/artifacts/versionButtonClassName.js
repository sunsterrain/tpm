import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { BUTTON_BASE_CLASS } from "../../shared/ui/TabButtonStyles.js";

export const versionButtonClassName = joinClassNames(
  BUTTON_BASE_CLASS,
  "w-9 text-slate-900 dark:text-white aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent",
);
