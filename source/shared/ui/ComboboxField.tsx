import type { ComponentProps } from "react";
import { ComboboxInput } from "@headlessui/react";
import { fieldClassNames, type FieldLooks } from "./fieldLooks.ts";

export type ComboboxFieldProps = FieldLooks &
  Omit<ComponentProps<typeof ComboboxInput>, keyof FieldLooks>;

/** The text field of a suggestion list, with the looks of Field. */
export function ComboboxField({ variant, scale, layout, className, ...props }: ComboboxFieldProps) {
  return (
    <ComboboxInput className={fieldClassNames({ variant, scale, layout, className })} {...props} />
  );
}
