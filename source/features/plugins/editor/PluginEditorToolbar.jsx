import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { NeedHelpCreatingPluginsRow } from "../PluginEditorElements.jsx";
import { OpenBookIcon } from "../../../shared/icons/OpenBookIcon.jsx";
import { Trans } from "@lingui/react";
import { InlineLink } from "../../../shared/ui/InlineLink.jsx";
import { PluginEditorActions } from "../PluginEditorActions.jsx";
import { BuiltInPluginActions } from "../BuiltInPluginActions.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ERROR_NOTICE_CLASS } from "../../../shared/ui/AccountFormStyles.js";

export function PluginEditorToolbar({
  isAdmin,
  plugin,
  onCanceled,
  loading,
  readOnly,
  isSystemPlugin,
  onDuplicated,
  draft,
}) {
  const { links, error, saveBuiltPlugin } = draft;
  return (
    <WrappingRow align="center" justify="between" gap="3">
      <NeedHelpCreatingPluginsRow>
        <OpenBookIcon className="w-4 h-4 shrink-0" />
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
          loading={loading}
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
            <Stack fullWidth className={joinClassNames(ERROR_NOTICE_CLASS)}>
              {error}
            </Stack>
          ) : null}
        </>
      )}
    </WrappingRow>
  );
}
