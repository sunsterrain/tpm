import { OutlinedPanelSection } from "./ui/OutlinedPanelSection.jsx";
import { PreviewSectionButton } from "./ui/PreviewSectionButton.jsx";
import { ExpandedChevron } from "./ui/ExpandedChevron.jsx";
import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.jsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "./ui/IndentedFormSection.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { CodeOutput } from "./ui/CodeOutput.jsx";
import { PluginErrorDetails, PreviewSettingsHint } from "./PluginPreviewElements.jsx";

export function PluginCallDebugInfo({ setIsDebugInfoOpen, isDebugInfoOpen, calledFunction }) {
  return (
    <OutlinedPanelSection>
      <PreviewSectionButton
        data-element-id="plugins-preview-debug-button"
        onClick={() => setIsDebugInfoOpen((previousFlag) => !previousFlag)}
        fullWidth
      >
        {isDebugInfoOpen ? <ExpandedChevron /> : <CollapsedChevron />}
        <span>
          <Trans id="a5Zg1q" /* Debug info */ />
        </span>
      </PreviewSectionButton>
      {isDebugInfoOpen ? (
        calledFunction ? (
          <IndentedFormSection>
            {calledFunction.functionArguments ? (
              <Stack space="2">
                <Text as="div" scale="sm" tone="strong" weight="semibold">
                  <Trans id="lw9tGO" /* Input: */ />
                </Text>
                <CodeOutput>
                  <code>{JSON.stringify(calledFunction.functionArguments, null, 2)}</code>
                </CodeOutput>
              </Stack>
            ) : null}
            {calledFunction.error ? (
              <Stack space="2">
                <Text as="div" scale="sm" tone="danger" weight="semibold">
                  <Trans id="4BITzH" /* Error: */ />
                </Text>
                <PluginErrorDetails>
                  <code>
                    {typeof calledFunction.error == "string"
                      ? calledFunction.error
                      : JSON.stringify(calledFunction.error, null, 2)}
                  </code>
                </PluginErrorDetails>
              </Stack>
            ) : null}
            {calledFunction.toolResponse ? (
              <Stack space="2">
                <Text as="div" scale="sm" tone="strong" weight="semibold">
                  <Trans id="xmmt-l" /* Output: */ />
                </Text>
                <CodeOutput>
                  <code>
                    {typeof calledFunction.toolResponse == "string"
                      ? calledFunction.toolResponse
                      : JSON.stringify(calledFunction.toolResponse, null, 2)}
                  </code>
                </CodeOutput>
              </Stack>
            ) : null}
          </IndentedFormSection>
        ) : (
          <PreviewSettingsHint>
            <Trans
              id="PLLAHC" /* Click on a plugin call in the chat message to see debug info. */
            />
          </PreviewSettingsHint>
        )
      ) : null}
    </OutlinedPanelSection>
  );
}
