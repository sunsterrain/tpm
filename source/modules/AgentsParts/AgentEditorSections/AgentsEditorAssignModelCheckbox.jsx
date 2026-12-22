import { Stack } from "../../components/ui/Stack.jsx";
import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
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
        <select
          data-element-id="agents-editor-model-select"
          className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
          value={state11 || ""}
          onChange={(event) => {
            let value = event.target.value || null;
            setState11(value);
            value || setEnabled2(false);
          }}
        >
          {[
            ...(null !== state11 &&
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
        </select>
      ) : null}
    </Stack>
  );
}
