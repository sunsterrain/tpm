import { SupportedParametersSection } from "./SupportedParametersSection.jsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";

import { providerToolDefinitions } from "../../providers/providerTools.js";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";

import { ModelSectionHeading } from "../ui/ModelSectionHeading.jsx";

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
}) {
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
