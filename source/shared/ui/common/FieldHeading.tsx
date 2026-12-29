import { FormLabel } from "../FormLabel.tsx";
import { Stack } from "../Stack.tsx";
import type { ReactNode } from "react";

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
      <Stack mt="1" tone="body" textSize="sm">
        {hint}
      </Stack>
    </div>
  );
}
