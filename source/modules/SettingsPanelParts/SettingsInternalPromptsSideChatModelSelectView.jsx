import * as React from "react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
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
      <select
        data-element-id="settings-internal-prompts-side-chat-model-select"
        className="mt-1 h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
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
      </select>
    </div>
  );
}
