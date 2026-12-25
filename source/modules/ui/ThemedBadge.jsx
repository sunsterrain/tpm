import { joinClassNames } from "./joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export function ThemedBadge({ children, className, theme = "default-dark" }) {
  return (
    <InlineRow
      scale="xs"
      weight="semibold"
      rounded="full"
      px="2"
      py="1"
      antialiased
      transition="colors"
      w="fit"
      className={joinClassNames(
        {
          "default-dark": "bg-slate-800 text-white",
          "default-light":
            "text-slate-900 bg-slate-900/10 dark:text-white dark:bg-white/10",
          blue: "bg-blue-100 text-blue-600",
        }[theme],
        className,
      )}
    >
      {children}
    </InlineRow>
  );
}
