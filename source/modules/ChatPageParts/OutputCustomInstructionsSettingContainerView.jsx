import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import * as React from "react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
export function OutputCustomInstructionsSettingContainerView({
  outputCustomInstructions,
  setOutputCustomInstructions,
  maxLength,
}) {
  let value = React.useId(),
    matches = "" !== outputCustomInstructions.trim();
  return (
    <Stack
      data-element-id="output-custom-instructions-setting-container"
      layout="column"
      gapY="1"
    >
      <Stack
        data-element-id="output-custom-instructions-setting-header"
        layout="row"
        align="center"
        justify="start"
        gap="2"
      >
        <FieldLabel
          data-element-id="output-custom-instructions-setting-title"
          htmlFor={value}
          className="text-slate-900 dark:text-white"
          scale="base"
          weight="semibold"
          leading="normal"
        >
          <Trans id="FRVFFv" />
        </FieldLabel>
        {matches ? (
          <ReactJsxRuntime.Fragment>
            <OrangeDot />
            <button
              type="button"
              data-element-id="output-custom-instructions-reset-button"
              onClick={() => {
                setOutputCustomInstructions("");
              }}
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline text-sm"
            >
              <Trans id="OfhWJH" />
            </button>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </Stack>
      <StyledTextarea
        id={value}
        data-element-id="output-custom-instructions-setting-input"
        rows={3}
        maxLength={maxLength}
        value={outputCustomInstructions}
        onChange={(event) => {
          setOutputCustomInstructions(event.target.value);
        }}
        placeholder={i18n._({
          id: "FvU5-c",
        })}
        className="py-2"
      />
    </Stack>
  );
}
