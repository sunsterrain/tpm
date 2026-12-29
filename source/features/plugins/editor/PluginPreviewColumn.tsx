import type { ComponentProps, Key, MouseEvent } from "react";

import { Trans } from "@lingui/react";

import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";
import { PluginPreview } from "../PluginPreview.tsx";
import type { Plugin } from "../../../shared/types";

interface PluginPreviewColumnProps {
  previewPlugin: Plugin;
  hasUnsavedChanges: boolean;
  savePlugin: (event: MouseEvent<any>) => void;
  previewKey: Key;
}

export function PluginPreviewColumn({
  previewPlugin,
  hasUnsavedChanges,
  savePlugin,
  previewKey,
}: PluginPreviewColumnProps) {
  return (
    <div className="w-full min-h-[calc(100vh-50px)] pb-2">
      <div className="flex flex-col h-full gap-4">
        <div className="text-slate-900 dark:text-white text-base font-semibold">
          <Trans id={"Test & preview"} />
        </div>
        {previewPlugin ? (
          <div className="relative flex-1 min-h-[calc(100vh-50px)]">
            {hasUnsavedChanges ? (
              <PreviewOutdatedRow>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  <Trans id="Preview outdated" />
                </span>
                <ThemedButton
                  icon={<RefreshIcon className="w-4 h-4" />}
                  data-element-id="plugins-editor-refresh-preview-button"
                  theme="light-slate"
                  onClick={savePlugin}
                >
                  <Trans id="Reload" />
                </ThemedButton>
              </PreviewOutdatedRow>
            ) : null}
            <PluginPreview plugin={previewPlugin} key={previewKey} />
          </div>
        ) : (
          <ShowPluginPreviewSection>
            <ThemedButton
              data-element-id="plugins-editor-show-preview-button"
              theme="slate"
              onClick={savePlugin}
            >
              <Trans id="Show plugin preview" />
            </ThemedButton>
          </ShowPluginPreviewSection>
        )}
      </div>
    </div>
  );
}

function PreviewOutdatedRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-wrap absolute z-10 inset-0 items-center justify-center gap-3 rounded-xl bg-white/60 dark:bg-black/60 backdrop-blur-sm text-sm"
      {...props}
    />
  );
}

function ShowPluginPreviewSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex-1 min-h-[calc(100vh-50px)] flex flex-col items-center justify-center gap-3 rounded-xl bg-slate-100 dark:bg-white/10 p-6"
      {...props}
    />
  );
}
