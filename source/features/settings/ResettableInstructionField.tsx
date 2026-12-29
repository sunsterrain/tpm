import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import { Trans } from "@lingui/react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import type { FieldProps } from "../../shared/ui/Field.tsx";

type ResettableInstructionFieldProps = Omit<
  FieldProps,
  "className" | "value" | "defaultValue" | "onValueChange" | "resetElementId"
> & {
  className?: string;
  value: string | number | string[];
  defaultValue: string;
  onValueChange: (newPrompt: string) => void;
  resetElementId: string;
  /** Lets the text area fill the height of its container. */
  fullHeight?: boolean;
};

/** Prompt text area with a "Reset to default" link while it differs from the default. */
export function ResettableInstructionField({
  className,
  value,
  defaultValue,
  onValueChange,
  resetElementId,
  fullHeight = false,
  ...textAreaProps
}: ResettableInstructionFieldProps) {
  return (
    <div className={joinClassNames("w-full space-y-1", className)}>
      <div className="text-sm space-x-1">
        <span>
          <Trans id="Instruction" />
        </span>
        {value !== defaultValue ? (
          <LinkButton
            data-element-id={resetElementId}
            onClick={() => onValueChange(defaultValue)}
            className="text-xs"
          >
            (<Trans id="Reset to default" />)
          </LinkButton>
        ) : null}
      </div>
      <TextAreaField
        variant="insetSelect"
        className={joinClassNames("rounded-xl w-full text-base p-3", fullHeight && "h-full")}
        layout="plain"
        {...textAreaProps}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </div>
  );
}
