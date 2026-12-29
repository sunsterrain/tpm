import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

/** Heading of a sidebar section; white when the sidebar is `alwaysDark`. */
export function SidebarSectionTitle({
  alwaysDark,
  ...props
}: Omit<TextProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Text
      weight="semibold"
      px="2"
      className={alwaysDark ? "text-white" : "dark:text-slate-300 text-slate-900"}
      {...props}
    />
  );
}
