import { OpenBookIcon } from "../../../shared/icons/OpenBookIcon.tsx";
import { Trans } from "@lingui/react";
import { InlineLink } from "../../../shared/ui/InlineLink.tsx";
import { PluginEditorActions } from "../PluginEditorActions.tsx";
import { BuiltInPluginActions } from "../BuiltInPluginActions.tsx";

import type { Plugin } from "../../../shared/types";
import type { usePluginDraft } from "../usePluginDraft.ts";
import type { MouseEvent } from "react";

interface PluginEditorToolbarProps {
  isAdmin: boolean | undefined;
  plugin: Plugin;
  onCanceled: (event: MouseEvent<any>) => void;
  loading: boolean | undefined;
  readOnly: boolean | undefined;
  isSystemPlugin: boolean;
  onDuplicated?: (() => void) | undefined;
  draft: ReturnType<typeof usePluginDraft>;
}

export function PluginEditorToolbar({
  isAdmin,
  plugin,
  onCanceled,
  loading,
  readOnly,
  isSystemPlugin,
  onDuplicated,
  draft,
}: PluginEditorToolbarProps) {
  const { links, error, saveBuiltPlugin } = draft;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
        <OpenBookIcon className="w-4 h-4 shrink-0" />
        <span>
          <Trans id="Need help creating plugins?" />
        </span>
        <InlineLink
          data-element-id="plugins-editor-docs-link"
          href={links?.pluginsDocs || "/plugins-docs"}
          target="_blank"
          rel="noreferrer"
        >
          <Trans id="Read Developer Documentation" />
        </InlineLink>
      </div>
      {isAdmin ? (
        <PluginEditorActions
          error={error}
          plugin={plugin}
          onCanceled={onCanceled}
          onSave={saveBuiltPlugin}
          loading={loading!}
          readOnly={readOnly}
          isAdmin={isAdmin}
        />
      ) : (
        <>
          <BuiltInPluginActions
            isSystemPlugin={isSystemPlugin}
            plugin={plugin}
            onDuplicated={onDuplicated}
            onCanceled={onCanceled}
            onSave={saveBuiltPlugin}
          />
          {error ? (
            <div className="w-full rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400">
              {error}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
