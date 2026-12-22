import "../SettingsPanel.jsx";
import { chatTitlePrompt } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { BlueSummary } from "../components/common/BlueSummary.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { BodyText } from "../components/common/BodyText.jsx";
import { UnderlineButtonXs } from "../components/common/UnderlineButtonXs.jsx";
export function SettingsTitleGenerationModelSelectView({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  let { _: _ } = useLingui(),
    [state, setState] = React.useState(initialValues?.model || ""),
    [value, setValue] = React.useState(
      initialValues?.prompt || chatTitlePrompt,
    ),
    value2 = React.useMemo(
      () =>
        Object.fromEntries(
          modelOptions.map((modelOption) => [modelOption.id, modelOption]),
        ),
      [modelOptions],
    );
  return (
    <details>
      <BlueSummary>
        <Trans id="JiIKww" />
      </BlueSummary>
      <div>
        <Stack mt="2">
          <BodyText>
            <Trans id="IYfgnQ" />
          </BodyText>
          <Stack
            mt="1"
            className="text-slate-500 dark:text-slate-400"
            textSize="xs"
            fullWidth
          >
            <Trans id="_WLkpC" />
          </Stack>
          <select
            data-element-id="settings-title-generation-model-select"
            className="mt-1 h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
            value={value2[state] ? state : ""}
            onChange={(event) => {
              setState(event.target.value);
              onUpdate("model", event.target.value);
            }}
          >
            <option value={""}>
              <Trans id="R9Khdg" />
            </option>
            {modelOptions.map((modelOption) => (
              <option value={modelOption.id} key={modelOption.id}>
                {modelOption.title}
              </option>
            ))}
          </select>
        </Stack>
        <Stack mt="4" fullWidth space="1">
          <Stack textSize="sm" spaceX="1">
            <span>
              <Trans id="p7xApR" />
            </span>
            {value !== chatTitlePrompt ? (
              <UnderlineButtonXs
                data-element-id="settings-title-generation-reset-button"
                onClick={() => {
                  setValue(chatTitlePrompt);
                  onUpdate("prompt", chatTitlePrompt);
                }}
              >
                (<Trans id="L-rMC9" />)
              </UnderlineButtonXs>
            ) : null}
          </Stack>
          <textarea
            data-element-id="settings-title-generation-prompt-textarea"
            type="text"
            className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 p-3 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              onUpdate("prompt", event.target.value);
            }}
            placeholder={_({
              id: "RZceWA",
            })}
          />
        </Stack>
      </div>
    </details>
  );
}
