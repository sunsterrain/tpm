import { StyledTextarea } from "../../../shared/ui/StyledTextarea.jsx";
import { useId } from "react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { OrangeDot } from "../../../shared/ui/common/OrangeDot.jsx";
import { LinkButton } from "../../../shared/ui/LinkButton.jsx";
import { OutputCustomInstructionsSettingTitle } from "./OutputCustomInstructionsSettingTitle.jsx";

export function OutputCustomInstructionsSettingContainer({
  outputCustomInstructions,
  setOutputCustomInstructions,
  maxLength,
}) {
  const id = useId();
  const matches = outputCustomInstructions.trim() !== "";
  return (
    <Column
      data-element-id="output-custom-instructions-setting-container"
      gapY="1"
    >
      <Row
        data-element-id="output-custom-instructions-setting-header"
        justify="start"
        gap="2"
      >
        <OutputCustomInstructionsSettingTitle
          data-element-id="output-custom-instructions-setting-title"
          htmlFor={id}
        >
          <Trans id="FRVFFv" /* Custom instructions */ />
        </OutputCustomInstructionsSettingTitle>
        {matches ? (
          <>
            <OrangeDot />
            <LinkButton
              type="button"
              data-element-id="output-custom-instructions-reset-button"
              onClick={() => {
                setOutputCustomInstructions("");
              }}
              variant="linkSoft"
              weight="semibold"
              scale="sm"
            >
              <Trans id="OfhWJH" /* Reset */ />
            </LinkButton>
          </>
        ) : null}
      </Row>
      <StyledTextarea
        id={id}
        data-element-id="output-custom-instructions-setting-input"
        rows={3}
        maxLength={maxLength}
        value={outputCustomInstructions}
        onChange={(event) => {
          setOutputCustomInstructions(event.target.value);
        }}
        placeholder={i18n._({
          id: "FvU5-c" /* For example: Use British spelling and keep answers under 200 words. */,
        })}
        className="py-2"
      />
    </Column>
  );
}
