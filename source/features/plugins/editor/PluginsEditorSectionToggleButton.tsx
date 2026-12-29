import type { ComponentProps } from "react";

export function PluginsEditorSectionToggleButton(props: ComponentProps<"summary">) {
  return (
    <summary
      data-element-id="plugins-editor-section-toggle-button"
      className="cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"
      {...props}
    />
  );
}
