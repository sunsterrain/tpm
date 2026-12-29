import { OutlinedPanelSection } from "./ui/OutlinedPanelSection.tsx";
import { PreviewSectionButton } from "./ui/PreviewSectionButton.tsx";
import { ExpandedChevron } from "./ui/ExpandedChevron.tsx";
import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "./ui/IndentedFormSection.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { CodeOutput } from "./ui/CodeOutput.tsx";
import { PluginErrorDetails, PreviewSettingsHint } from "./PluginPreviewElements.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginCallDebugInfoProps {
  setIsDebugInfoOpen: Dispatch<SetStateAction<boolean>>;
  isDebugInfoOpen: boolean;
  calledFunction: {
    functionArguments: any;
    toolResponse: string | Record<string, any> | null | undefined;
    error: any;
  };
}

export function PluginCallDebugInfo({
  setIsDebugInfoOpen,
  isDebugInfoOpen,
  calledFunction,
}: PluginCallDebugInfoProps) {
  return (
    <OutlinedPanelSection>
      <PreviewSectionButton
        icon={isDebugInfoOpen ? <ExpandedChevron /> : <CollapsedChevron />}
        data-element-id="plugins-preview-debug-button"
        onClick={() => setIsDebugInfoOpen((previousFlag) => !previousFlag)}
        fullWidth
      >
        <Trans id="a5Zg1q" /* Debug info */ />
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
