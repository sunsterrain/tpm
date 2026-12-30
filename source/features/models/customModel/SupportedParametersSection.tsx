import type { ReactNode } from "react";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";
import { Trans } from "@lingui/react";
import { CapabilityCheckbox } from "./CapabilityCheckbox.tsx";
import type { CustomModelTestResponse } from "./customModelTestResponse.ts";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

import { HelpCircleIcon } from "../../../shared/icons/libraryIcons.ts";

interface SupportedParametersSectionProps {
  form: ReturnType<typeof useCustomModelForm>;
  locked: boolean;
  parameterDefinitions: { id: string; title: ReactNode; description: string | null | undefined }[];
}

export function SupportedParametersSection({
  form,
  locked,
  parameterDefinitions,
}: SupportedParametersSectionProps) {
  const { getParameterGroup, apiType, supportedParameters, setSupportedParameters, testResponse } =
    form;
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
              <CapabilityCheckbox
                form={form}
                locked={locked}
                id={parameterDefinition.id}
                enabled={supportedParameters.includes(parameterDefinition.id)}
                setEnabled={() =>
                  setSupportedParameters((previousSupportedParameters: string[]) =>
                    previousSupportedParameters.includes(parameterDefinition.id)
                      ? previousSupportedParameters.filter((id) => id !== parameterDefinition.id)
                      : [...previousSupportedParameters, parameterDefinition.id],
                  )
                }
                label={parameterDefinition.title}
                checkValue={
                  (testResponse as CustomModelTestResponse).result?.supportedParameters?.[
                    parameterDefinition.id
                  ]
                }
              />
              <span {...tooltip(parameterDefinition.description, { place: "top" })}>
                <HelpCircleIcon className="text-gray-400" />
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
