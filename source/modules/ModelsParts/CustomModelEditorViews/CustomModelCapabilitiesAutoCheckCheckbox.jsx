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
  setEnabled2,
  locked,
  Z: Z10,
  tD: tD2,
  eR: eR2,
  ez: ez2,
  tu: tu2,
  eB: eB2,
  eW: eW2,
  eT: eT2,
  eD: eD2,
  eP: eP2,
  eE: eE2,
  eL: eL2,
  eU: eU2,
  eK: eK2,
  e_: e_2,
  eY: eY2,
  eF: eF2,
  eH: eH2,
  eV: eV2,
  eJ: eJ2,
  eZ: eZ2,
  Q: Q10,
  ti: ti2,
  eg: eg2,
  to: to2,
  tc: tc2,
}) {
  return (
    <Stack space="6">
      <LabeledToggleSwitch
        data-element-id="custom-model-capabilities-auto-check-checkbox"
        enabled={enabled2}
        setEnabled={(enabled22) => setEnabled2(enabled22)}
        locked={locked}
        label={Z10({
          id: "h4bebP",
        })}
        description={Z10({
          id: "QNEYi_",
        })}
      />
      <Stack space="6">
        <div>
          <ModelSectionHeading>
            <Trans id="PpZkda" />
          </ModelSectionHeading>
          <Stack mt="3" space="3">
            {tD2({
              key: "systemMessageSupported",
              enabled: eR2,
              setEnabled: ez2,
              label: Z10({
                id: "0PIl7J",
              }),
              description: Z10({
                id: "gLOEtC",
              }),
              checkValue: tu2.result?.features?.systemMessageSupported,
            })}
            {tD2({
              key: "streamOutputSupported",
              enabled: eB2,
              setEnabled: eW2,
              label: Z10({
                id: "BxntUw",
              }),
              description: Z10({
                id: "jdrKSV",
              }),
              checkValue: tu2.result?.features?.streamOutputSupported,
            })}
            {tD2({
              key: "pluginSupported",
              enabled: eT2,
              setEnabled: eD2,
              label: Z10({
                id: "tPXGEg",
              }),
              description: Z10({
                id: "JU7IcQ",
              }),
              checkValue: tu2.result?.features?.pluginSupported,
            })}
            {tD2({
              key: "visionSupported",
              enabled: eP2,
              setEnabled: eE2,
              label: Z10({
                id: "UfnV0Z",
              }),
              description: Z10({
                id: "oOoBur",
              }),
              checkValue: tu2.result?.features?.visionSupported,
            })}
            {tD2({
              key: "pdfSupported",
              enabled: eL2,
              setEnabled: eU2,
              label: Z10({
                id: "dFwe1M",
              }),
              description: Z10({
                id: "n3Q6KL",
              }),
              checkValue: tu2.result?.features?.pdfSupported,
            })}
            {tD2({
              key: "externalImageURLSupported",
              enabled: eK2,
              setEnabled: e_2,
              label: Z10({
                id: "-CTlT4",
              }),
              description: Z10({
                id: "uNbXuf",
              }),
              checkValue: tu2.result?.features?.externalImageURLSupported,
            })}
            {tD2({
              key: "thinkingSupported",
              enabled: eY2,
              setEnabled: eF2,
              label: Z10({
                id: "UNtDNS",
              }),
              description: Z10({
                id: "RmQpTX",
              }),
              checkValue: tu2.result?.features?.thinkingSupported,
            })}
            {tD2({
              key: "promptCachingSupported",
              enabled: eH2,
              setEnabled: eV2,
              label: Z10({
                id: "VRXmOS",
              }),
              description: Z10({
                id: "7r867J",
              }),
              checkValue: tu2.result?.features?.promptCachingSupported,
            })}
          </Stack>
        </div>
        <Stack pt="2">
          <SplitRow>
            <ModelSectionHeading>
              <Trans id="auvYlS" />
            </ModelSectionHeading>
          </SplitRow>
          <Paragraph
            mt="1"
            scale="xs"
            className="text-gray-600 dark:text-gray-400"
          >
            <Trans id="Gb8AS4" />
          </Paragraph>
          <Stack mt="3" space="3">
            {providerToolDefinitions.map((providerToolDefinition) =>
              tD2({
                key: providerToolDefinition.id,
                enabled: eJ2.includes(providerToolDefinition.id),
                setEnabled: () => {
                  eZ2((items) =>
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
                  tu2.result?.providerTools?.[providerToolDefinition.id],
              }),
            )}
          </Stack>
        </Stack>
        <Stack pt="2">
          <Row gap="2">
            <ModelSectionHeading>
              <Trans id="sl-bjT" />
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
            {Q10.filter((item) => ti2(eg2).includes(item.id)).map((item) => (
              <Row gap="1" key={item.id}>
                {tD2({
                  key: item.id,
                  enabled: to2.includes(item.id),
                  setEnabled: () => {
                    tc2((items) =>
                      items.includes(item.id)
                        ? items.filter((item2) => item2 !== item.id)
                        : [...items, item.id],
                    );
                  },
                  label: item.title,
                  checkValue: tu2.result?.supportedParameters?.[item.id],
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
