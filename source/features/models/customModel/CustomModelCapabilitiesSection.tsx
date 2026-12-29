import { SupportedParametersSection } from "./SupportedParametersSection.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";

import { providerToolDefinitions } from "../../providers/providerTools.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";

import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";

import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";
import type { ProviderTool, Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

/** What the test of a custom model found out. `true` means the model supports the feature. */
interface CapabilityTestResponse {
  result?: {
    features?: {
      systemMessageSupported?: boolean;
      streamOutputSupported?: boolean;
      pluginSupported?: boolean;
      visionSupported?: boolean;
      pdfSupported?: boolean;
      externalImageURLSupported?: boolean;
      thinkingSupported?: boolean;
      promptCachingSupported?: boolean;
    };
    providerTools?: Record<string, boolean | undefined>;
    [key: string]: any;
  } | null;
  [key: string]: any;
}

interface CustomModelCapabilitiesSectionProps {
  capabilitiesAutoCheck: boolean;
  setCapabilitiesAutoCheck: (enabled: SetStateAction<boolean>) => void;
  locked: boolean;
  _: Translate;
  renderCapabilityCheckbox: (args: Record<string, any> | any[]) => any;
  systemMessageSupported: boolean;
  setSystemMessageSupported: Dispatch<SetStateAction<boolean>>;
  testResponse: CapabilityTestResponse;
  streamOutputSupported: boolean;
  setStreamOutputSupported: Dispatch<SetStateAction<boolean>>;
  pluginSupported: boolean;
  setPluginSupported: Dispatch<SetStateAction<boolean>>;
  visionSupported: boolean;
  setVisionSupported: Dispatch<SetStateAction<boolean>>;
  pdfSupported: boolean;
  setPdfSupported: Dispatch<SetStateAction<boolean>>;
  externalImageURLSupported: boolean;
  setExternalImageURLSupported: Dispatch<SetStateAction<boolean>>;
  thinkingSupported: boolean;
  setThinkingSupported: Dispatch<SetStateAction<boolean>>;
  promptCachingSupported: boolean;
  setPromptCachingSupported: Dispatch<SetStateAction<boolean>>;
  providerTools: ProviderTool[];
  setProviderTools: Dispatch<SetStateAction<ProviderTool[]>>;
  parameterDefinitions: { id: string; title: string; description: string }[];
  getParameterGroup: (apiType: string) => void;
  apiType: string;
  supportedParameters: any[];
  setSupportedParameters: (value: (previousSupportedParameters: any[]) => any[]) => void;
}

export function CustomModelCapabilitiesSection({
  capabilitiesAutoCheck,
  setCapabilitiesAutoCheck,
  locked,
  _,
  renderCapabilityCheckbox,
  systemMessageSupported,
  setSystemMessageSupported,
  testResponse,
  streamOutputSupported,
  setStreamOutputSupported,
  pluginSupported,
  setPluginSupported,
  visionSupported,
  setVisionSupported,
  pdfSupported,
  setPdfSupported,
  externalImageURLSupported,
  setExternalImageURLSupported,
  thinkingSupported,
  setThinkingSupported,
  promptCachingSupported,
  setPromptCachingSupported,
  providerTools,
  setProviderTools,
  parameterDefinitions,
  getParameterGroup,
  apiType,
  supportedParameters,
  setSupportedParameters,
}: CustomModelCapabilitiesSectionProps) {
  return (
    <Stack space="6">
      <LabeledToggleSwitch
        data-element-id="custom-model-capabilities-auto-check-checkbox"
        enabled={capabilitiesAutoCheck}
        setEnabled={(enabled) => setCapabilitiesAutoCheck(enabled)}
        locked={locked}
        label={_({
          id: "h4bebP" /* Auto check capabilities on save */,
        })}
        description={_({
          id: "QNEYi_" /* A few test requests will be sent when saving to detect supported features. This may use a... */,
        })}
      />
      <Stack space="6">
        <div>
          <ModelSectionHeading>
            <Trans id="PpZkda" /* Features */ />
          </ModelSectionHeading>
          <Stack mt="3" space="3">
            {renderCapabilityCheckbox({
              key: "systemMessageSupported",
              enabled: systemMessageSupported,
              setEnabled: setSystemMessageSupported,
              label: _({
                id: "0PIl7J" /* Support System Role */,
              }),
              description: _({
                id: "gLOEtC" /* Enable if the model supports the "system" role. */,
              }),
              checkValue: testResponse.result?.features?.systemMessageSupported,
            })}
            {renderCapabilityCheckbox({
              key: "streamOutputSupported",
              enabled: streamOutputSupported,
              setEnabled: setStreamOutputSupported,
              label: _({
                id: "BxntUw" /* Support Streaming Output */,
              }),
              description: _({
                id: "jdrKSV" /* Enable if the model supports streaming output ("stream": true). */,
              }),
              checkValue: testResponse.result?.features?.streamOutputSupported,
            })}
            {renderCapabilityCheckbox({
              key: "pluginSupported",
              enabled: pluginSupported,
              setEnabled: setPluginSupported,
              label: _({
                id: "tPXGEg" /* Support Plugins */,
              }),
              description: _({
                id: "JU7IcQ" /* Enable if the model supports the functions or tools call. */,
              }),
              checkValue: testResponse.result?.features?.pluginSupported,
            })}
            {renderCapabilityCheckbox({
              key: "visionSupported",
              enabled: visionSupported,
              setEnabled: setVisionSupported,
              label: _({
                id: "UfnV0Z" /* Support Image Input */,
              }),
              description: _({
                id: "oOoBur" /* Enable if the model supports image input. */,
              }),
              checkValue: testResponse.result?.features?.visionSupported,
            })}
            {renderCapabilityCheckbox({
              key: "pdfSupported",
              enabled: pdfSupported,
              setEnabled: setPdfSupported,
              label: _({
                id: "dFwe1M" /* Support PDF Input */,
              }),
              description: _({
                id: "n3Q6KL" /* Enable if the model accepts PDF files as native input. */,
              }),
              checkValue: testResponse.result?.features?.pdfSupported,
            })}
            {renderCapabilityCheckbox({
              key: "externalImageURLSupported",
              enabled: externalImageURLSupported,
              setEnabled: setExternalImageURLSupported,
              label: _({
                id: "-CTlT4" /* Support External Image URLs */,
              }),
              description: _({
                id: "uNbXuf" /* Enable if the model accepts images provided as URLs. */,
              }),
              checkValue: testResponse.result?.features?.externalImageURLSupported,
            })}
            {renderCapabilityCheckbox({
              key: "thinkingSupported",
              enabled: thinkingSupported,
              setEnabled: setThinkingSupported,
              label: _({
                id: "UNtDNS" /* Support Thinking */,
              }),
              description: _({
                id: "RmQpTX" /* Enable if the model supports extended thinking/reasoning mode. */,
              }),
              checkValue: testResponse.result?.features?.thinkingSupported,
            })}
            {renderCapabilityCheckbox({
              key: "promptCachingSupported",
              enabled: promptCachingSupported,
              setEnabled: setPromptCachingSupported,
              label: _({
                id: "VRXmOS" /* Support Prompt Caching */,
              }),
              description: _({
                id: "7r867J" /* Enable if the model supports prompt caching to reduce latency and cost. */,
              }),
              checkValue: testResponse.result?.features?.promptCachingSupported,
            })}
          </Stack>
        </div>
        <Stack pt="2">
          <SplitRow>
            <ModelSectionHeading>
              <Trans id="auvYlS" /* Provider Tools */ />
            </ModelSectionHeading>
          </SplitRow>
          <Paragraph mt="1" scale="xs" tone="gray">
            <Trans id="Gb8AS4" /* Select provider-native tools that this model supports. */ />
          </Paragraph>
          <Stack mt="3" space="3">
            {providerToolDefinitions.map((providerToolDefinition) =>
              renderCapabilityCheckbox({
                key: providerToolDefinition.id,
                enabled: providerTools.includes(providerToolDefinition.id),
                setEnabled: () => {
                  setProviderTools((previousProviderTools) =>
                    previousProviderTools.includes(providerToolDefinition.id)
                      ? previousProviderTools.filter((item) => item !== providerToolDefinition.id)
                      : [...previousProviderTools, providerToolDefinition.id],
                  );
                },
                label: providerToolDefinition.name,
                description: providerToolDefinition.shortDescription,
                checkValue: testResponse.result?.providerTools?.[providerToolDefinition.id],
              }),
            )}
          </Stack>
        </Stack>
        <SupportedParametersSection
          parameterDefinitions={parameterDefinitions}
          getParameterGroup={getParameterGroup}
          apiType={apiType}
          renderCapabilityCheckbox={renderCapabilityCheckbox}
          supportedParameters={supportedParameters}
          setSupportedParameters={setSupportedParameters}
          testResponse={testResponse}
        />
      </Stack>
    </Stack>
  );
}
