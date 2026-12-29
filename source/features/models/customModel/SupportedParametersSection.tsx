import type { ReactNode } from "react";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";
import { Trans } from "@lingui/react";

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
    <div className="pt-2">
      <div className="flex items-center gap-2">
        <ModelSectionHeading>
          <Trans id="Supported Parameters" />
        </ModelSectionHeading>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 mt-3">
        {parameterDefinitions
          .filter((parameterDefinition) =>
            getParameterGroup(apiType).includes(parameterDefinition.id),
          )
          .map((parameterDefinition) => (
            <div className="flex items-center gap-1" key={parameterDefinition.id}>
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
            </div>
          ))}
      </div>
    </div>
  );
}
