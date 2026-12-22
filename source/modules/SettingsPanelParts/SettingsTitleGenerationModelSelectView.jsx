import "../SettingsPanel.jsx";
import { chatTitlePrompt } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { BlueSummary } from "../components/common/BlueSummary.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { BodyText } from "../components/common/BodyText.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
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
          <SelectField
            data-element-id="settings-title-generation-model-select"
            variant="insetSelect"
            scale="selectTall"
            rounded="lg"
            layout="plain"
            className="mt-1"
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
          </SelectField>
        </Stack>
        <Stack mt="4" fullWidth space="1">
          <Stack textSize="sm" spaceX="1">
            <span>
              <Trans id="p7xApR" />
            </span>
            {value !== chatTitlePrompt ? (
              <LinkButton
                data-element-id="settings-title-generation-reset-button"
                onClick={() => {
                  setValue(chatTitlePrompt);
                  onUpdate("prompt", chatTitlePrompt);
                }}
                scale="xs"
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            ) : null}
          </Stack>
          <TextAreaField
            data-element-id="settings-title-generation-prompt-textarea"
            type="text"
            variant="insetSelect"
            rounded="xl"
            layout="plain"
            fullWidth
            text="base"
            className="p-3 h-full"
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
