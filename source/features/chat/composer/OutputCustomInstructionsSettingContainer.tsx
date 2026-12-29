import { StatusDot } from "../../../shared/ui/StatusDot.tsx";
import { StyledTextarea } from "../../../shared/ui/StyledTextarea.tsx";
import { useId } from "react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Column } from "../../../shared/ui/Column.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import type { FieldLabelProps } from "../../../shared/ui/FieldLabel.tsx";

function OutputCustomInstructionsSettingTitle(props: FieldLabelProps) {
  return <FieldLabel tone="strong" scale="base" weight="semibold" leading="normal" {...props} />;
}

interface OutputCustomInstructionsSettingContainerProps {
  outputCustomInstructions: string;
  setOutputCustomInstructions: (value: string) => void;
  maxLength: number | undefined;
}

export function OutputCustomInstructionsSettingContainer({
  outputCustomInstructions,
  setOutputCustomInstructions,
  maxLength,
}: OutputCustomInstructionsSettingContainerProps) {
  const id = useId();
  const hasCustomInstructions = outputCustomInstructions.trim() !== "";
  return (
    <Column data-element-id="output-custom-instructions-setting-container" gapY="1">
      <Row data-element-id="output-custom-instructions-setting-header" justify="start" gap="2">
        <OutputCustomInstructionsSettingTitle
          data-element-id="output-custom-instructions-setting-title"
          htmlFor={id}
        >
          <Trans id="FRVFFv" /* Custom instructions */ />
        </OutputCustomInstructionsSettingTitle>
        {hasCustomInstructions ? (
          <>
            <StatusDot tone="attention" />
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
