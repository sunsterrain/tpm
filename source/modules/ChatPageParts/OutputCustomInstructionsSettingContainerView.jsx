import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import * as React from "react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { OrangeDot } from "../components/common/OrangeDot.jsx";
import { Button } from "../components/ui/Button.jsx";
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
      className="gap-y-1"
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
          tone="strong"
          scale="base"
          weight="semibold"
          leading="normal"
        >
          <Trans id="FRVFFv" />
        </FieldLabel>
        {matches ? (
          <ReactJsxRuntime.Fragment>
            <OrangeDot />
            <Button
              type="button"
              data-element-id="output-custom-instructions-reset-button"
              onClick={() => {
                setOutputCustomInstructions("");
              }}
              variant="linkSoft"
              weight="semibold"
              scale="sm"
            >
              <Trans id="OfhWJH" />
            </Button>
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
