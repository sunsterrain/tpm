import { ComboboxInput } from "@headlessui/react";
import { ordered } from "./ordered.js";
import { FIELD_LOOKS } from "./fieldLooks.js";

// The text field of a suggestion list, with the looks of Field.
// Every other prop goes to ComboboxInput.
export function ComboboxField(props) {
  const { className, rest } = ordered(props, FIELD_LOOKS);
  return <ComboboxInput className={className} {...rest} />;
}
