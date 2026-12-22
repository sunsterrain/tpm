import { joinClassNames } from "../../ChatUtilities.jsx";
import { LOCALE_FLAG_WIDTHS } from "../data/options4.jsx";
import { getLocaleFlag } from "../../ChatPage.jsx";
export function LocaleView({ locale, size = "medium", className }) {
  let _Viewa4 = getLocaleFlag(locale);
  return _Viewa4 ? (
    <_Viewa4
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      className={joinClassNames(
        "block aspect-[3/2] h-auto shrink-0 rounded-sm outline outline-1 -outline-offset-1 outline-black/15",
        LOCALE_FLAG_WIDTHS[size],
        className,
      )}
    />
  ) : null;
}
