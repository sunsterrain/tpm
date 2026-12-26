import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { Trans } from "@lingui/react";
import { PreviewOutdatedRow, ShowPluginPreviewSection } from "../PluginEditorElements.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { RefreshIcon } from "../../../shared/icons/RefreshIcon.jsx";
import { PluginPreview } from "../PluginPreview.jsx";

export function PluginPreviewColumn({ previewPlugin, hasUnsavedChanges, savePlugin, previewKey }) {
  return (
    <Stack fullWidth className="min-h-[calc(100vh-50px)]" pb="2">
      <Column fullHeight gap="4">
        <Box tone="strong" textSize="base" weight="semibold">
          <Trans id="A7RLct" /* Test & preview */ />
        </Box>
        {previewPlugin ? (
          <Stack position="relative" grow className="min-h-[calc(100vh-50px)]">
            {hasUnsavedChanges ? (
              <PreviewOutdatedRow>
                <Text tone="amber" weight="semibold">
                  <Trans id="ZSVW8C" /* Preview outdated */ />
                </Text>
                <ThemedButton
                  icon={<RefreshIcon className="w-4 h-4" />}
                  data-element-id="plugins-editor-refresh-preview-button"
                  theme="light-slate"
                  onClick={savePlugin}
                >
                  <Trans id="HpK_8d" /* Reload */ />
                </ThemedButton>
              </PreviewOutdatedRow>
            ) : null}
            <PluginPreview plugin={previewPlugin} key={previewKey} />
          </Stack>
        ) : (
          <ShowPluginPreviewSection>
            <ThemedButton
              data-element-id="plugins-editor-show-preview-button"
              theme="slate"
              onClick={savePlugin}
            >
              <Trans id="Ytze2W" /* Show plugin preview */ />
            </ThemedButton>
          </ShowPluginPreviewSection>
        )}
      </Column>
    </Stack>
  );
}
