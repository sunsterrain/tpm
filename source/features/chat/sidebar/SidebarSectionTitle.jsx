import { Text } from "../../../shared/ui/Text.jsx";

/** Heading of a sidebar section; white when the sidebar is `alwaysDark`. */
export function SidebarSectionTitle({ alwaysDark, ...props }) {
  return (
    <Text
      weight="semibold"
      px="2"
      className={alwaysDark ? "text-white" : "dark:text-slate-300 text-slate-900"}
      {...props}
    />
  );
}
