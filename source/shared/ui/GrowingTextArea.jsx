import TextareaAutosize from "react-textarea-autosize";
import { ordered } from "./ordered.js";
import { FIELD_LOOKS } from "./fieldLooks.js";

// A text area that grows with its text, with the looks of Field.
// Every other prop goes to TextareaAutosize.
export function GrowingTextArea(props) {
  const { className, rest } = ordered(props, FIELD_LOOKS);
  return <TextareaAutosize className={className} {...rest} />;
}
