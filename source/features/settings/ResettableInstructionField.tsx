import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { InsetTextArea } from "./ui/InsetTextArea.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";

type ResettableInstructionFieldProps = Omit<
  FieldProps,
  "mt" | "value" | "defaultValue" | "onValueChange" | "resetElementId"
> & {
  mt?: "2" | "4";
  value: string | number | string[];
  defaultValue: string;
  onValueChange: (newPrompt: string) => void;
  resetElementId: string;
};

/** Prompt text area with a "Reset to default" link while it differs from the default. */
export function ResettableInstructionField({
  mt,
  value,
  defaultValue,
  onValueChange,
  resetElementId,
  ...textAreaProps
}: ResettableInstructionFieldProps) {
  return (
    <Stack mt={mt} fullWidth space="1">
      <Stack textSize="sm" spaceX="1">
        <span>
          <Trans id="p7xApR" /* Instruction */ />
        </span>
        {value !== defaultValue ? (
          <LinkButton
            data-element-id={resetElementId}
            onClick={() => onValueChange(defaultValue)}
            scale="xs"
          >
            (<Trans id="L-rMC9" /* Reset to default */ />)
          </LinkButton>
        ) : null}
      </Stack>
      <InsetTextArea
        {...textAreaProps}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </Stack>
  );
}
