import { joinClassNames } from "../shared/utils/joinClassNames.ts";
import { LOCALE_FLAG_WIDTHS } from "./LOCALE_FLAG_WIDTHS.ts";
import { getLocaleFlag } from "./localeFlags.tsx";

interface LocaleFlagProps {
  locale: string;
  size?: "small" | "medium";
  className?: string;
}

export function LocaleFlag({ locale, size = "medium", className }: LocaleFlagProps) {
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
