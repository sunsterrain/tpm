import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Trans } from "@lingui/react";
import { PreviewOutdatedRow, ShowPluginPreviewSection } from "../PluginEditorElements.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";
import { PluginPreview } from "../PluginPreview.tsx";
import type { Plugin } from "../../../shared/types";
import type { Key, MouseEvent } from "react";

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
    <Stack fullWidth minHeight="calc(100vh-50px)" pb="2">
      <Column fullHeight gap="4">
        <Box tone="strong" textSize="base" weight="semibold">
          <Trans id="A7RLct" /* Test & preview */ />
        </Box>
        {previewPlugin ? (
          <Stack position="relative" grow minHeight="calc(100vh-50px)">
            {hasUnsavedChanges ? (
              <PreviewOutdatedRow>
                <Text tone="amber" weight="semibold">
                  <Trans id="ZSVW8C" /* Preview outdated */ />
                </Text>
                <ThemedButton
                  icon={<RefreshIcon size="4" />}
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
