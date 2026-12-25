import { TextAreaField } from "../../shared/ui/TextAreaField.jsx";

export function JsonEditorText(props) {
  return (
    <TextAreaField
      padding="rowTight"
      rounded="md"
      layout="none"
      fullWidth
      fill="zincDark"
      lifted
      bordered
      scaleSm="sm"
      disabledTone="gray"
      {...props}
    />
  );
}
