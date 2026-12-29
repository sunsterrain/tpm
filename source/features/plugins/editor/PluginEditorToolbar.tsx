import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import { NeedHelpCreatingPluginsRow } from "../PluginEditorElements.tsx";
import { OpenBookIcon } from "../../../shared/icons/OpenBookIcon.tsx";
import { Trans } from "@lingui/react";
import { InlineLink } from "../../../shared/ui/InlineLink.tsx";
import { PluginEditorActions } from "../PluginEditorActions.tsx";
import { BuiltInPluginActions } from "../BuiltInPluginActions.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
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
    <WrappingRow align="center" justify="between" gap="3">
      <NeedHelpCreatingPluginsRow>
        <OpenBookIcon size="4" noShrink />
        <span>
          <Trans id="KwhrYp" /* Need help creating plugins? */ />
        </span>
        <InlineLink
          data-element-id="plugins-editor-docs-link"
          href={links?.pluginsDocs || "/plugins-docs"}
          target="_blank"
          rel="noreferrer"
        >
          <Trans id="MWCRtg" /* Read Developer Documentation */ />
        </InlineLink>
      </NeedHelpCreatingPluginsRow>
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
            <Stack fullWidth surface="errorNotice">
              {error}
            </Stack>
          ) : null}
        </>
      )}
    </WrappingRow>
  );
}
