import { Text } from "./Text.jsx";

// The bold name of a form field.
// Every other prop goes to Text, so spacing and size are props here too.
export function FormLabel({ as = "label", ...props }) {
  return <Text as={as} look="fieldLabel" {...props} />;
}
