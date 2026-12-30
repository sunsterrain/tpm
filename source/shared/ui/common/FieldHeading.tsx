import { FormLabel } from "../FormLabel.tsx";

import type { ReactNode } from "react";
import { HelpText } from "../HelpText.tsx";

interface FieldHeadingProps {
  "data-element-id"?: string;
  htmlFor?: string;
  label: ReactNode;
  hint: ReactNode;
}

export function FieldHeading({
  "data-element-id": elementId,
  htmlFor,
  label,
  hint,
}: FieldHeadingProps) {
  return (
    <div>
      <FormLabel data-element-id={elementId} htmlFor={htmlFor}>
        {label}
      </FormLabel>
      <HelpText as="div" className="mt-1">
        {hint}
      </HelpText>
    </div>
  );
}
