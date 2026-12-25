import { joinClassNames } from "../shared/utils/joinClassNames.js";
import { LOCALE_FLAG_WIDTHS } from "./LOCALE_FLAG_WIDTHS.js";
import { getLocaleFlag } from "../features/chat/ChatPage.jsx";

export function LocaleFlag({ locale, size = "medium", className }) {
  const Icon = getLocaleFlag(locale);
  if (Icon) {
    return (
      <Icon
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMidYMid slice"
        className={joinClassNames(
          "block aspect-[3/2] h-auto shrink-0 rounded-sm outline outline-1 -outline-offset-1 outline-black/15",
          LOCALE_FLAG_WIDTHS[size],
          className,
        )}
      />
    );
  }
  return null;
}
