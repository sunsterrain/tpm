import type { ComponentProps } from "react";
import { ComboboxInput } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";
import { FIELD_LOOKS } from "./fieldLooks.ts";

export type ComboboxFieldProps = WithLooks<
  typeof FIELD_LOOKS,
  ComponentProps<typeof ComboboxInput>
>;

// The text field of a suggestion list, with the looks of Field.
// Every other prop goes to ComboboxInput.
export function ComboboxField(props: ComboboxFieldProps) {
  const { className, rest } = ordered(props, FIELD_LOOKS);
  return <ComboboxInput className={className} {...rest} />;
}
