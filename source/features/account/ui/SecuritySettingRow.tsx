import type { ComponentProps, ElementType } from "react";

export function SecuritySettingRow({
  as: Tag = "div",
  className,
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className={`flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${className ?? ""}`}
      {...props}
    />
  );
}
