import type { ReactNode } from "react";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";
import { Trans } from "@lingui/react";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { HelpCircleIcon } from "../../../shared/icons/libraryIcons.ts";

interface SupportedParametersSectionProps {
  parameterDefinitions: { id: string; title: ReactNode; description: string | null | undefined }[];
  getParameterGroup: (apiType: string) => any;
  apiType: string;
  renderCapabilityCheckbox: (args: {
    key: string;
    enabled: boolean;
    setEnabled: () => void;
    label: ReactNode;
    checkValue: any;
  }) => any;
  supportedParameters: any[];
  setSupportedParameters: (value: (previousSupportedParameters: any[]) => any[]) => void;
  testResponse: any;
}

export function SupportedParametersSection({
  parameterDefinitions,
  getParameterGroup,
  apiType,
  renderCapabilityCheckbox,
  supportedParameters,
  setSupportedParameters,
  testResponse,
}: SupportedParametersSectionProps) {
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
                checkValue: testResponse.result?.supportedParameters?.[parameterDefinition.id],
              })}
              <span {...tooltip(parameterDefinition.description, { place: "top" })}>
                <HelpCircleIcon className="text-gray-400" />
              </span>
            </Row>
          ))}
      </ResponsiveGrid>
    </Stack>
  );
}
