import { StatusDot } from "../../../shared/ui/StatusDot.tsx";
import { StyledTextarea } from "../../../shared/ui/StyledTextarea.tsx";
import { useId } from "react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";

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
    <div
      data-element-id="output-custom-instructions-setting-container"
      className="flex flex-col gap-y-1"
    >
      <div
        data-element-id="output-custom-instructions-setting-header"
        className="flex items-center justify-start gap-2"
      >
        <label
          className="dark:text-white text-slate-900 text-base font-semibold leading-normal"
          data-element-id="output-custom-instructions-setting-title"
          htmlFor={id}
        >
          <Trans id="Custom instructions" />
        </label>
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
              className="font-semibold text-sm"
            >
              <Trans id="Reset" />
            </LinkButton>
          </>
        ) : null}
      </div>
      <StyledTextarea
        id={id}
        data-element-id="output-custom-instructions-setting-input"
        rows={3}
        maxLength={maxLength}
        value={outputCustomInstructions}
        onChange={(event) => {
          setOutputCustomInstructions(event.target.value);
        }}
        placeholder={i18n._("For example: Use British spelling and keep answers under 200 words.")}
        className="py-2"
      />
    </div>
  );
}
