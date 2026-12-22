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
  enabled2,
  setEnabled2: setEnabled,
  locked,
  Z10,
  tD: tD2,
  enabled,
  setState,
  response,
  enabled3,
  setState2,
  enabled4,
  setState3,
  enabled5,
  setState4,
  enabled6,
  setState5,
  enabled7,
  setState6: e_2,
  enabled8,
  setState7: setState6,
  enabled9,
  setState8: setState7,
  providerTools,
  setState9: setState8,
  Q10,
  getParameterGroup,
  apiType,
  to,
  setState10: setState9,
}) {
  return (
    <Stack space="6">
      <LabeledToggleSwitch
        data-element-id="custom-model-capabilities-auto-check-checkbox"
        enabled={enabled2}
        setEnabled={(enabled) => setEnabled(enabled)}
        locked={locked}
        label={Z10({
          id: "h4bebP" /* Auto check capabilities on save */,
        })}
        description={Z10({
          id: "QNEYi_" /* A few test requests will be sent when saving to detect supported features. This may use a... */,
        })}
      />
      <Stack space="6">
        <div>
          <ModelSectionHeading>
            <Trans id="PpZkda" /* Features */ />
          </ModelSectionHeading>
          <Stack mt="3" space="3">
            {tD2({
              key: "systemMessageSupported",
              enabled,
              setEnabled: setState,
              label: Z10({
                id: "0PIl7J" /* Support System Role */,
              }),
              description: Z10({
                id: "gLOEtC" /* Enable if the model supports the "system" role. */,
              }),
              checkValue: response.result?.features?.systemMessageSupported,
            })}
            {tD2({
              key: "streamOutputSupported",
              enabled: enabled3,
              setEnabled: setState2,
              label: Z10({
                id: "BxntUw" /* Support Streaming Output */,
              }),
              description: Z10({
                id: "jdrKSV" /* Enable if the model supports streaming output ("stream": true). */,
              }),
              checkValue: response.result?.features?.streamOutputSupported,
            })}
            {tD2({
              key: "pluginSupported",
              enabled: enabled4,
              setEnabled: setState3,
              label: Z10({
                id: "tPXGEg" /* Support Plugins */,
              }),
              description: Z10({
                id: "JU7IcQ" /* Enable if the model supports the functions or tools call. */,
              }),
              checkValue: response.result?.features?.pluginSupported,
            })}
            {tD2({
              key: "visionSupported",
              enabled: enabled5,
              setEnabled: setState4,
              label: Z10({
                id: "UfnV0Z" /* Support Image Input */,
              }),
              description: Z10({
                id: "oOoBur" /* Enable if the model supports image input. */,
              }),
              checkValue: response.result?.features?.visionSupported,
            })}
            {tD2({
              key: "pdfSupported",
              enabled: enabled6,
              setEnabled: setState5,
              label: Z10({
                id: "dFwe1M" /* Support PDF Input */,
              }),
              description: Z10({
                id: "n3Q6KL" /* Enable if the model accepts PDF files as native input. */,
              }),
              checkValue: response.result?.features?.pdfSupported,
            })}
            {tD2({
              key: "externalImageURLSupported",
              enabled: enabled7,
              setEnabled: e_2,
              label: Z10({
                id: "-CTlT4" /* Support External Image URLs */,
              }),
              description: Z10({
                id: "uNbXuf" /* Enable if the model accepts images provided as URLs. */,
              }),
              checkValue: response.result?.features?.externalImageURLSupported,
            })}
            {tD2({
              key: "thinkingSupported",
              enabled: enabled8,
              setEnabled: setState6,
              label: Z10({
                id: "UNtDNS" /* Support Thinking */,
              }),
              description: Z10({
                id: "RmQpTX" /* Enable if the model supports extended thinking/reasoning mode. */,
              }),
              checkValue: response.result?.features?.thinkingSupported,
            })}
            {tD2({
              key: "promptCachingSupported",
              enabled: enabled9,
              setEnabled: setState7,
              label: Z10({
                id: "VRXmOS" /* Support Prompt Caching */,
              }),
              description: Z10({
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
          <Paragraph
            mt="1"
            scale="xs"
            className="text-gray-600 dark:text-gray-400"
          >
            <Trans
              id="Gb8AS4" /* Select provider-native tools that this model supports. */
            />
          </Paragraph>
          <Stack mt="3" space="3">
            {providerToolDefinitions.map((providerToolDefinition) =>
              tD2({
                key: providerToolDefinition.id,
                enabled: providerTools.includes(providerToolDefinition.id),
                setEnabled: () => {
                  setState8((items) =>
                    items.includes(providerToolDefinition.id)
                      ? items.filter(
                          (item) => item !== providerToolDefinition.id,
                        )
                      : [...items, providerToolDefinition.id],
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
            {Q10.filter((item) =>
              getParameterGroup(apiType).includes(item.id),
            ).map((item) => (
              <Row gap="1" key={item.id}>
                {tD2({
                  key: item.id,
                  enabled: to.includes(item.id),
                  setEnabled: () => {
                    setState9((items) =>
                      items.includes(item.id)
                        ? items.filter((id) => id !== item.id)
                        : [...items, item.id],
                    );
                  },
                  label: item.title,
                  checkValue: response.result?.supportedParameters?.[item.id],
                })}
                <span
                  data-tooltip-id="global"
                  data-tooltip-content={item.description}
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
