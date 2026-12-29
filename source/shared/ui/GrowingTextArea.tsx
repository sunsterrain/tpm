import type { ComponentProps } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { fieldClassNames, type FieldLooks } from "./fieldLooks.ts";

export type GrowingTextAreaProps = FieldLooks &
  Omit<ComponentProps<typeof TextareaAutosize>, keyof FieldLooks>;

/** A text area that grows with its text, with the looks of Field. */
export function GrowingTextArea({
  variant,
  scale,
  layout,
  className,
  ...props
}: GrowingTextAreaProps) {
  return (
    <TextareaAutosize
      className={fieldClassNames({ variant, scale, layout, className })}
      {...props}
    />
  );
}
