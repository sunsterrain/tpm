import "react/jsx-runtime";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
export function ThemedBadge({ children, className, theme = "default-dark" }) {
  return (
    <Text
      scale="xs"
      weight="semibold"
      layout="row"
      rounded="full"
      px="2"
      py="1"
      antialiased
      className={joinClassNames(
        "transition-colors w-fit",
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
    </Text>
  );
}
