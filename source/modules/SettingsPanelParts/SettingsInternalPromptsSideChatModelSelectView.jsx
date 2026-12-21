import * as React from "react";
import { Trans } from "@lingui/react";
import { SettingsInternalPromptsSideChatModelSelect } from "../components/forms/SettingsInternalPromptsSideChatModelSelect.jsx";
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
      <div className="mt-1 text-slate-500 dark:text-slate-400 text-xs w-full">
        <Trans id="jkzfTH" />
      </div>
      <SettingsInternalPromptsSideChatModelSelect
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
      </SettingsInternalPromptsSideChatModelSelect>
    </div>
  );
}
