import { TextAreaField } from "../../../shared/ui/TextAreaField.jsx";

export function InsetTextArea(props) {
  return (
    <TextAreaField
      variant="insetSelect"
      rounded="xl"
      layout="plain"
      fullWidth
      text="base"
      p="3"
      {...props}
    />
  );
}
