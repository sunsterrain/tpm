import { Stack } from "../../components/ui/Stack.jsx";
import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { Field } from "../../components/ui/Field.jsx";
export function AgentsEditorAssignModelCheckbox({
  _,
  enabled2,
  items2,
  setEnabled2,
  setEnabled5,
  setState11,
  state11,
}) {
  return (
    <Stack layout="column" gap="2">
      <div>
        <LabeledToggleSwitch
          data-element-id="agents-editor-assign-model-checkbox"
          className="text-gray-200"
          label={_({
            id: "0CRwo2",
          })}
          description={_({
            id: "4aBfTf",
          })}
          enabled={enabled2}
          setEnabled={(enabled22) => {
            setEnabled2(enabled22);
            if (enabled22) setState11(items2[0].id);
            else {
              setState11(null);
              setEnabled5(false);
            }
          }}
        />
      </div>
      {enabled2 ? (
        <Field
          as="select"
          data-element-id="agents-editor-model-select"
          variant="ringGrayPlain"
          scale="selectCompact"
          rounded="md"
          layout="borderless"
          className="dark:ring-gray-500 dark:focus:ring-blue-500"
          value={state11 || ""}
          onChange={(event) => {
            let value = event.target.value || null;
            setState11(value);
            value || setEnabled2(false);
          }}
        >
          {[
            ...(state11 !== null &&
            !items2.map((item) => item.id).includes(state11)
              ? [
                  {
                    id: state11,
                    title:
                      "⚠️ " +
                      _({
                        id: "UUd8gD",
                      }),
                  },
                ]
              : []),
            {
              id: "",
              title: _({
                id: "EdQY6l",
              }),
            },
            ...items2,
          ].map((item) => (
            <option value={item.id} key={item.id}>
              {item.title}
            </option>
          ))}
        </Field>
      ) : null}
    </Stack>
  );
}
