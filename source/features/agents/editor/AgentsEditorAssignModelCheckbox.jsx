import { Column } from "../../../shared/ui/Column.jsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { CompactSelectField } from "../../../shared/ui/fields/CompactSelectField.jsx";

export function AgentsEditorAssignModelCheckbox({
  _,
  isEnforceDefaultModel,
  agentEditorStateItems,
  setIsEnforceDefaultModel,
  setIsEnforceModelParameters,
  setDefaultModel,
  defaultModel,
}) {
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
            if (enabled) setDefaultModel(agentEditorStateItems[0].id);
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
          className="dark:ring-gray-500 dark:focus:ring-blue-500"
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
            !agentEditorStateItems
              .map((agentEditorStateItem) => agentEditorStateItem.id)
              .includes(defaultModel)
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
            ...agentEditorStateItems,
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
