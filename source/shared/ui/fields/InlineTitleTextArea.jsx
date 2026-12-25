import { GrowingTextArea } from "../GrowingTextArea.jsx";

export function InlineTitleTextArea(props) {
  return (
    <GrowingTextArea
      text="fine"
      rounded="sm"
      fullWidth
      weight="medium"
      noBorder
      {...props}
    />
  );
}
