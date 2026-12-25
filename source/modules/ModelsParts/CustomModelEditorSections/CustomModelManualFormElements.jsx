import { TextAreaField } from "../../components/ui/TextAreaField.jsx";

export function CustomModelJsonText(props) {
  return (
    <TextAreaField
      variant="soft10"
      layout="filledInset"
      rounded="xl"
      fullWidth
      text="sm"
      leading="6"
      block
      mono
      className="p-4 placeholder:opacity-50"
      {...props}
    />
  );
}
