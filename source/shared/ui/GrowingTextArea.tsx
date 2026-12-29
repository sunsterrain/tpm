import type { ComponentProps } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { ordered, type WithLooks } from "./ordered.ts";
import { FIELD_LOOKS } from "./fieldLooks.ts";

export type GrowingTextAreaProps = WithLooks<
  typeof FIELD_LOOKS,
  ComponentProps<typeof TextareaAutosize>
>;

// A text area that grows with its text, with the looks of Field.
// Every other prop goes to TextareaAutosize.
export function GrowingTextArea(props: GrowingTextAreaProps) {
  const { className, rest } = ordered(props, FIELD_LOOKS);
  return <TextareaAutosize className={className} {...rest} />;
}
