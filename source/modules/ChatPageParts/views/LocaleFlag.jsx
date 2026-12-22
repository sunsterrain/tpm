import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { LOCALE_FLAG_WIDTHS } from "../data/LOCALE_FLAG_WIDTHS.jsx";
import { getLocaleFlag } from "../../ChatPage.jsx";
export function LocaleFlag({ locale, size = "medium", className }) {
  const _Viewa = getLocaleFlag(locale);
  if (_Viewa) {
    return (
      <_Viewa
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
