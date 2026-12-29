import type { Model, Translate } from "../../../shared/types"; import { Column } from "../../../shared/ui/Column.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { CompactSelectField } from "../../../shared/ui/fields/CompactSelectField.tsx";
import type { Dispatch, SetStateAction } from "react";

interface AgentModelAssignmentProps {
  _: Translate;
  isEnforceDefaultModel: boolean;
  availableModels: Model[];
  setIsEnforceDefaultModel: Dispatch<SetStateAction<boolean>>;
  setIsEnforceModelParameters: Dispatch<SetStateAction<boolean>>;
  setDefaultModel: Dispatch<SetStateAction<string | null>>;
  defaultModel: string | null;
}

export function AgentModelAssignment({
  _,
  isEnforceDefaultModel,
  availableModels,
  setIsEnforceDefaultModel,
  setIsEnforceModelParameters,
  setDefaultModel,
  defaultModel,
}: AgentModelAssignmentProps) {
  return (
    <Column gap="2">
      <div>
        <LabeledToggleSwitch
          data-element-id="agents-editor-assign-model-checkbox"
          className="text-gray-200"
          label={_({
            id: "0CRwo2" /* Assign a specific model to this AI agent */,
          })}
          description={_({
            id: "4aBfTf" /* Users can't change the model when using this AI agent. */,
          })}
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
          focusRing="dark blue-500"
          className="dark:ring-gray-500"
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
                      _({
                        id: "UUd8gD" /* The selected model is unavailable. Please select another option */,
                      }),
                  },
                ]
              : []),
            {
              id: "",
              title: _({
                id: "EdQY6l" /* None */,
              }),
            },
            ...availableModels,
          ].map((item) => (
            <option value={item.id} key={item.id}>
              {item.title}
            </option>
          ))}
        </CompactSelectField>
      ) : null}
    </Column>
  );
}
