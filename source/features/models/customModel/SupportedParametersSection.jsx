import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ModelSectionHeading } from "../ui/ModelSectionHeading.jsx";
import { Trans } from "@lingui/react";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { HelpCircleIcon } from "../../../shared/icons/HelpCircleIcon.jsx";

export function SupportedParametersSection({
  parameterDefinitions,
  getParameterGroup,
  apiType,
  renderCapabilityCheckbox,
  supportedParameters,
  setSupportedParameters,
  response,
}) {
  return (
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
                enabled: supportedParameters.includes(parameterDefinition.id),
                setEnabled: () => {
                  setSupportedParameters((previousSupportedParameters) =>
                    previousSupportedParameters.includes(parameterDefinition.id)
                      ? previousSupportedParameters.filter((id) => id !== parameterDefinition.id)
                      : [...previousSupportedParameters, parameterDefinition.id],
                  );
                },
                label: parameterDefinition.title,
                checkValue: response.result?.supportedParameters?.[parameterDefinition.id],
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
  );
}
