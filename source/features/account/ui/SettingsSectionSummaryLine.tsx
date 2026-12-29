import type { ComponentProps } from "react";

export function SettingsSectionSummaryLine({ className, ...props }: ComponentProps<"summary">) {
  return (
    <summary
      className={`flex items-center gap-2 justify-between cursor-pointer -mb-4 flex-row ${className ?? ""}`}
      {...props}
    />
  );
}
