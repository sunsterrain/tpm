import { SupportedParametersSection } from "./SupportedParametersSection.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";

import { providerToolDefinitions } from "../../providers/providerTools.ts";
import { Trans } from "@lingui/react";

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
  translate: Translate;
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
  translate,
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
    <div className="space-y-6">
      <LabeledToggleSwitch
        data-element-id="custom-model-capabilities-auto-check-checkbox"
        enabled={capabilitiesAutoCheck}
        setEnabled={(enabled) => setCapabilitiesAutoCheck(enabled)}
        locked={locked}
        label={translate("Auto check capabilities on save")}
        description={translate(
          "A few test requests will be sent when saving to detect supported features. This may use a small amount of API credit.",
        )}
      />
      <div className="space-y-6">
        <div>
          <ModelSectionHeading>
            <Trans id="Features" />
          </ModelSectionHeading>
          <div className="mt-3 space-y-3">
            {renderCapabilityCheckbox({
              key: "systemMessageSupported",
              enabled: systemMessageSupported,
              setEnabled: setSystemMessageSupported,
              label: translate("Support System Role"),
              description: translate('Enable if the model supports the "system" role.'),
              checkValue: testResponse.result?.features?.systemMessageSupported,
            })}
            {renderCapabilityCheckbox({
              key: "streamOutputSupported",
              enabled: streamOutputSupported,
              setEnabled: setStreamOutputSupported,
              label: translate("Support Streaming Output"),
              description: translate(
                'Enable if the model supports streaming output ("stream": true).',
              ),
              checkValue: testResponse.result?.features?.streamOutputSupported,
            })}
            {renderCapabilityCheckbox({
              key: "pluginSupported",
              enabled: pluginSupported,
              setEnabled: setPluginSupported,
              label: translate("Support Plugins"),
              description: translate("Enable if the model supports the functions or tools call."),
              checkValue: testResponse.result?.features?.pluginSupported,
            })}
            {renderCapabilityCheckbox({
              key: "visionSupported",
              enabled: visionSupported,
              setEnabled: setVisionSupported,
              label: translate("Support Image Input"),
              description: translate("Enable if the model supports image input."),
              checkValue: testResponse.result?.features?.visionSupported,
            })}
            {renderCapabilityCheckbox({
              key: "pdfSupported",
              enabled: pdfSupported,
              setEnabled: setPdfSupported,
              label: translate("Support PDF Input"),
              description: translate("Enable if the model accepts PDF files as native input."),
              checkValue: testResponse.result?.features?.pdfSupported,
            })}
            {renderCapabilityCheckbox({
              key: "externalImageURLSupported",
              enabled: externalImageURLSupported,
              setEnabled: setExternalImageURLSupported,
              label: translate("Support External Image URLs"),
              description: translate("Enable if the model accepts images provided as URLs."),
              checkValue: testResponse.result?.features?.externalImageURLSupported,
            })}
            {renderCapabilityCheckbox({
              key: "thinkingSupported",
              enabled: thinkingSupported,
              setEnabled: setThinkingSupported,
              label: translate("Support Thinking"),
              description: translate(
                "Enable if the model supports extended thinking/reasoning mode.",
              ),
              checkValue: testResponse.result?.features?.thinkingSupported,
            })}
            {renderCapabilityCheckbox({
              key: "promptCachingSupported",
              enabled: promptCachingSupported,
              setEnabled: setPromptCachingSupported,
              label: translate("Support Prompt Caching"),
              description: translate(
                "Enable if the model supports prompt caching to reduce latency and cost.",
              ),
              checkValue: testResponse.result?.features?.promptCachingSupported,
            })}
          </div>
        </div>
        <div className="pt-2">
          <div className="flex justify-between items-center">
            <ModelSectionHeading>
              <Trans id="Provider Tools" />
            </ModelSectionHeading>
          </div>
          <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
            <Trans id="Select provider-native tools that this model supports." />
          </p>
          <div className="mt-3 space-y-3">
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
          </div>
        </div>
        <SupportedParametersSection
          parameterDefinitions={parameterDefinitions}
          getParameterGroup={getParameterGroup}
          apiType={apiType}
          renderCapabilityCheckbox={renderCapabilityCheckbox}
          supportedParameters={supportedParameters}
          setSupportedParameters={setSupportedParameters}
          testResponse={testResponse}
        />
      </div>
    </div>
  );
}
