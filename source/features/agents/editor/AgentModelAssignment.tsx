import type { Model, Translate } from "../../../shared/types";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { CompactSelectField } from "../../../shared/ui/fields/CompactSelectField.tsx";
import type { Dispatch, SetStateAction } from "react";

interface AgentModelAssignmentProps {
  translate: Translate;
  isEnforceDefaultModel: boolean;
  availableModels: Model[];
  setIsEnforceDefaultModel: Dispatch<SetStateAction<boolean>>;
  setIsEnforceModelParameters: Dispatch<SetStateAction<boolean>>;
  setDefaultModel: Dispatch<SetStateAction<string | null>>;
  defaultModel: string | null;
}

export function AgentModelAssignment({
  translate,
  isEnforceDefaultModel,
  availableModels,
  setIsEnforceDefaultModel,
  setIsEnforceModelParameters,
  setDefaultModel,
  defaultModel,
}: AgentModelAssignmentProps) {
  return (
    <div className="flex flex-col gap-2">
      <div>
        <LabeledToggleSwitch
          data-element-id="agents-editor-assign-model-checkbox"
          className="text-gray-200"
          label={translate("Assign a specific model to this AI agent")}
          description={translate("Users can't change the model when using this AI agent.")}
          enabled={isEnforceDefaultModel}
          setEnabled={(enabled) => {
            setIsEnforceDefaultModel(enabled);
            if (enabled) setDefaultModel(availableModels[0].id);
            else {
              setDefaultModel(null);
              setIsEnforceModelParameters(false);
            }
          }}
        />
      </div>
      {isEnforceDefaultModel ? (
        <CompactSelectField
          data-element-id="agents-editor-model-select"
          variant="ringGrayPlain"
          className="dark:focus:ring-blue-500 dark:ring-gray-500"
          value={defaultModel || ""}
          onChange={(event) => {
            const inputValue = event.target.value || null;
            setDefaultModel(inputValue);
            if (!inputValue) {
              setIsEnforceDefaultModel(false);
            }
          }}
        >
          {[
            ...(defaultModel !== null &&
            !availableModels.map((model) => model.id).includes(defaultModel)
              ? [
                  {
                    id: defaultModel,
                    title:
                      "⚠️ " +
                      translate("The selected model is unavailable. Please select another option"),
                  },
                ]
              : []),
            {
              id: "",
              title: translate("None"),
            },
            ...availableModels,
          ].map((item) => (
            <option value={item.id} key={item.id}>
              {item.title}
            </option>
          ))}
        </CompactSelectField>
      ) : null}
    </div>
  );
}
