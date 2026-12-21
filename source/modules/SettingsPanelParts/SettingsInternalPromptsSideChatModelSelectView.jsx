import * as React from "react";
import { Trans } from "@lingui/react";
export function SettingsInternalPromptsSideChatModelSelectView({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  let [i, n] = React.useState(initialValues?.model || ""),
    r = React.useMemo(
      () => Object.fromEntries(modelOptions.map((e) => [e.id, e])),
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
      <select
        data-element-id="settings-internal-prompts-side-chat-model-select"
        className="mt-1 h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
        value={r[i] ? i : ""}
        onChange={(e) => {
          n(e.target.value);
          onUpdate("model", e.target.value);
        }}
      >
        <option value={""}>
          <Trans id="j9bIiQ" />
        </option>
        {modelOptions.map((e) => (
          <option value={e.id} key={e.id}>
            {e.title}
          </option>
        ))}
      </select>
    </div>
  );
}
