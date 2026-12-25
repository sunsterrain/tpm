import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import "../../Models.jsx";
import { HelpCircleIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { providerToolDefinitions } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { ModelSectionHeading } from "../../components/blocks/ModelSectionHeading.jsx";
export function CustomModelCapabilitiesAutoCheckCheckbox({
  capabilitiesAutoCheck,
  setCapabilitiesAutoCheck,
  locked,
  _,
  tD: renderCapabilityCheckbox,
  enabled,
  setState,
  response,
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
  Q10: parameterDefinitions,
  getParameterGroup,
  apiType,
  to,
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
              enabled,
              setEnabled: setState,
              label: _({
                id: "0PIl7J" /* Support System Role */,
              }),
              description: _({
                id: "gLOEtC" /* Enable if the model supports the "system" role. */,
              }),
              checkValue: response.result?.features?.systemMessageSupported,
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
              checkValue: response.result?.features?.streamOutputSupported,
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
              checkValue: response.result?.features?.pluginSupported,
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
              checkValue: response.result?.features?.visionSupported,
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
              checkValue: response.result?.features?.pdfSupported,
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
              checkValue: response.result?.features?.externalImageURLSupported,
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
              checkValue: response.result?.features?.thinkingSupported,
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
              checkValue: response.result?.features?.promptCachingSupported,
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
            <Trans
              id="Gb8AS4" /* Select provider-native tools that this model supports. */
            />
          </Paragraph>
          <Stack mt="3" space="3">
            {providerToolDefinitions.map((providerToolDefinition) =>
              renderCapabilityCheckbox({
                key: providerToolDefinition.id,
                enabled: providerTools.includes(providerToolDefinition.id),
                setEnabled: () => {
                  setProviderTools((previousProviderTools) =>
                    previousProviderTools.includes(providerToolDefinition.id)
                      ? previousProviderTools.filter(
                          (item) => item !== providerToolDefinition.id,
                        )
                      : [...previousProviderTools, providerToolDefinition.id],
                  );
                },
                label: providerToolDefinition.name,
                description: providerToolDefinition.shortDescription,
                checkValue:
                  response.result?.providerTools?.[providerToolDefinition.id],
              }),
            )}
          </Stack>
        </Stack>
        <Stack pt="2">
          <Row gap="2">
            <ModelSectionHeading>
              <Trans id="sl-bjT" /* Supported Parameters */ />
            </ModelSectionHeading>
          </Row>
          <ResponsiveGrid
            columns={{
              base: 1,
              md: 2,
              xl: 3,
            }}
            gap={3}
            mt="3"
          >
            {parameterDefinitions
              .filter((parameterDefinition) =>
                getParameterGroup(apiType).includes(parameterDefinition.id),
              )
              .map((parameterDefinition) => (
                <Row gap="1" key={parameterDefinition.id}>
                  {renderCapabilityCheckbox({
                    key: parameterDefinition.id,
                    enabled: to.includes(parameterDefinition.id),
                    setEnabled: () => {
                      setSupportedParameters((previousSupportedParameters) =>
                        previousSupportedParameters.includes(
                          parameterDefinition.id,
                        )
                          ? previousSupportedParameters.filter(
                              (id) => id !== parameterDefinition.id,
                            )
                          : [
                              ...previousSupportedParameters,
                              parameterDefinition.id,
                            ],
                      );
                    },
                    label: parameterDefinition.title,
                    checkValue:
                      response.result?.supportedParameters?.[
                        parameterDefinition.id
                      ],
                  })}
                  <span
                    data-tooltip-id="global"
                    data-tooltip-content={parameterDefinition.description}
                    data-tooltip-place="top"
                  >
                    <HelpCircleIcon className="text-gray-400" />
                  </span>
                </Row>
              ))}
          </ResponsiveGrid>
        </Stack>
      </Stack>
    </Stack>
  );
}
