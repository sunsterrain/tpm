import * as React from "react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
export function SettingsInternalPromptsSideChatModelSelectView({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  let [state, setState] = React.useState(initialValues?.model || ""),
    value = React.useMemo(
      () =>
        Object.fromEntries(
          modelOptions.map((modelOption) => [modelOption.id, modelOption]),
        ),
      [modelOptions],
    );
  return (
    <div>
      <div className="text-sm font-medium text-slate-900 dark:text-white">
        <Trans id="GT89Hv" />
      </div>
      <Stack
        mt="1"
        className="text-slate-500 dark:text-slate-400"
        textSize="xs"
        fullWidth
      >
        <Trans id="jkzfTH" />
      </Stack>
      <SelectField
        data-element-id="settings-internal-prompts-side-chat-model-select"
        variant="insetSelect"
        scale="selectTall"
        rounded="lg"
        layout="plain"
        className="mt-1"
        value={value[state] ? state : ""}
        onChange={(event) => {
          setState(event.target.value);
          onUpdate("model", event.target.value);
        }}
      >
        <option value={""}>
          <Trans id="j9bIiQ" />
        </option>
        {modelOptions.map((modelOption) => (
          <option value={modelOption.id} key={modelOption.id}>
            {modelOption.title}
          </option>
        ))}
      </SelectField>
    </div>
  );
}
