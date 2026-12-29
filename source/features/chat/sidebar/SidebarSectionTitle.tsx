import type { ComponentProps, ElementType } from "react";

/** Heading of a sidebar section; white when the sidebar is `alwaysDark`. */
export function SidebarSectionTitle({
  alwaysDark,
  as: Tag = "span",
  className,
  ...props
}: Omit<ComponentProps<"span"> & { as?: ElementType }, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Tag
      className={`font-semibold px-2 ${alwaysDark ? "text-white" : "dark:text-slate-300 text-slate-900"} ${className ?? ""}`}
      {...props}
    />
  );
}
