import { SupportedParametersSection } from "./SupportedParametersSection.tsx";
import { CapabilityCheckbox } from "./CapabilityCheckbox.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";

import { providerToolDefinitions } from "../../providers/providerTools.ts";
import { Trans, useLingui } from "@lingui/react";

import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";
import type { CustomModelTestResponse } from "./customModelTestResponse.ts";
import type { useCustomModelForm } from "./useCustomModelForm.ts";
import type { ProviderTool } from "../../../shared/types";

interface CustomModelCapabilitiesSectionProps {
  form: ReturnType<typeof useCustomModelForm>;
  locked: boolean;
  parameterDefinitions: { id: string; title: string; description: string }[];
}

export function CustomModelCapabilitiesSection({
  form,
  locked,
  parameterDefinitions,
}: CustomModelCapabilitiesSectionProps) {
  const { _: translate } = useLingui();
  const { capabilitiesAutoCheck, setCapabilitiesAutoCheck, providerTools, setProviderTools } = form;
  const testResult = (form.testResponse as CustomModelTestResponse).result;
  const features = [
    {
      id: "systemMessageSupported",
      enabled: form.systemMessageSupported,
      setEnabled: form.setSystemMessageSupported,
      label: translate("Support System Role"),
      description: translate('Enable if the model supports the "system" role.'),
    },
    {
      id: "streamOutputSupported",
      enabled: form.streamOutputSupported,
      setEnabled: form.setStreamOutputSupported,
      label: translate("Support Streaming Output"),
      description: translate('Enable if the model supports streaming output ("stream": true).'),
    },
    {
      id: "pluginSupported",
      enabled: form.pluginSupported,
      setEnabled: form.setPluginSupported,
      label: translate("Support Plugins"),
      description: translate("Enable if the model supports the functions or tools call."),
    },
    {
      id: "visionSupported",
      enabled: form.visionSupported,
      setEnabled: form.setVisionSupported,
      label: translate("Support Image Input"),
      description: translate("Enable if the model supports image input."),
    },
    {
      id: "pdfSupported",
      enabled: form.pdfSupported,
      setEnabled: form.setPdfSupported,
      label: translate("Support PDF Input"),
      description: translate("Enable if the model accepts PDF files as native input."),
    },
    {
      id: "externalImageURLSupported",
      enabled: form.externalImageURLSupported,
      setEnabled: form.setExternalImageURLSupported,
      label: translate("Support External Image URLs"),
      description: translate("Enable if the model accepts images provided as URLs."),
    },
    {
      id: "thinkingSupported",
      enabled: form.thinkingSupported,
      setEnabled: form.setThinkingSupported,
      label: translate("Support Thinking"),
      description: translate("Enable if the model supports extended thinking/reasoning mode."),
    },
    {
      id: "promptCachingSupported",
      enabled: form.promptCachingSupported,
      setEnabled: form.setPromptCachingSupported,
      label: translate("Support Prompt Caching"),
      description: translate(
        "Enable if the model supports prompt caching to reduce latency and cost.",
      ),
    },
  ];
  const toggleProviderTool = (toolID: ProviderTool) =>
    setProviderTools((previousProviderTools) =>
      previousProviderTools.includes(toolID)
        ? previousProviderTools.filter((item) => item !== toolID)
        : [...previousProviderTools, toolID],
    );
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
            {features.map((feature) => (
              <CapabilityCheckbox
                form={form}
                locked={locked}
                {...feature}
                checkValue={testResult?.features?.[feature.id]}
                key={feature.id}
              />
            ))}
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
            {providerToolDefinitions.map((providerTool) => (
              <CapabilityCheckbox
                form={form}
                locked={locked}
                id={providerTool.id}
                enabled={providerTools.includes(providerTool.id)}
                setEnabled={() => toggleProviderTool(providerTool.id)}
                label={providerTool.name}
                description={providerTool.shortDescription}
                checkValue={testResult?.providerTools?.[providerTool.id]}
                key={providerTool.id}
              />
            ))}
          </div>
        </div>
        <SupportedParametersSection
          form={form}
          locked={locked}
          parameterDefinitions={parameterDefinitions}
        />
      </div>
    </div>
  );
}
