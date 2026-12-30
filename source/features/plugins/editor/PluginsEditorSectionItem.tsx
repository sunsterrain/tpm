import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PluginsEditorSectionItem({ className, ...props }: ComponentProps<"details">) {
  return (
    <details
      data-element-id="plugins-editor-section-item"
      className={joinClassNames("group no-marker", className)}
      {...props}
    />
  );
}
