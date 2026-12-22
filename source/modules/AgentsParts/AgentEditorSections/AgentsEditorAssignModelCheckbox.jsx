import { Column } from "../../components/ui/Column.jsx";
import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { SelectField } from "../../components/ui/SelectField.jsx";
export function AgentsEditorAssignModelCheckbox({
  _,
  enabled2: enabled,
  agentEditorStateItems,
  setEnabled2: setEnabled,
  setEnabled5,
  setState11: setState,
  agentEditorState,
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
          enabled={enabled}
          setEnabled={(enabled) => {
            setEnabled(enabled);
            if (enabled) setState(agentEditorStateItems[0].id);
            else {
              setState(null);
              setEnabled5(false);
            }
          }}
        />
      </div>
      {enabled ? (
        <SelectField
          data-element-id="agents-editor-model-select"
          variant="ringGrayPlain"
          scale="selectCompact"
          rounded="md"
          layout="borderless"
          className="dark:ring-gray-500 dark:focus:ring-blue-500"
          value={agentEditorState || ""}
          onChange={(event) => {
            const inputValue = event.target.value || null;
            setState(inputValue);
            if (!inputValue) {
              setEnabled(false);
            }
          }}
        >
          {[
            ...(agentEditorState !== null &&
            !agentEditorStateItems
              .map((agentEditorStateItem) => agentEditorStateItem.id)
              .includes(agentEditorState)
              ? [
                  {
                    id: agentEditorState,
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
        </SelectField>
      ) : null}
    </Column>
  );
}
