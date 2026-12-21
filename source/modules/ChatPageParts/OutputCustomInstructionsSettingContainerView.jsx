import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import * as React from "react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Column1Y } from "../components/layout/Column.jsx";
import { RowStart2 } from "../components/layout/Row.jsx";
import { OutputCustomInstructionsSettingTitle } from "../components/forms/OutputCustomInstructionsSettingTitle.jsx";
import { OrangeDot } from "../components/surfaces/Dots.jsx";
import { OutputCustomInstructionsResetButton } from "../components/buttons/OutputCustomInstructionsResetButton.jsx";
export function OutputCustomInstructionsSettingContainerView({
  outputCustomInstructions,
  setOutputCustomInstructions,
  maxLength,
}) {
  let value = React.useId(),
    matches = "" !== outputCustomInstructions.trim();
  return (
    <Column1Y data-element-id="output-custom-instructions-setting-container">
      <RowStart2 data-element-id="output-custom-instructions-setting-header">
        <OutputCustomInstructionsSettingTitle htmlFor={value}>
          <Trans id="FRVFFv" />
        </OutputCustomInstructionsSettingTitle>
        {matches ? (
          <ReactJsxRuntime.Fragment>
            <OrangeDot />
            <OutputCustomInstructionsResetButton
              type="button"
              onClick={() => {
                setOutputCustomInstructions("");
              }}
            >
              <Trans id="OfhWJH" />
            </OutputCustomInstructionsResetButton>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </RowStart2>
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
    </Column1Y>
  );
}
