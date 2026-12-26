import { Text } from "./Text.jsx";

// The title of a group of form fields, one size up from FormLabel.
// Every other prop goes to Text, so spacing and size are props here too.
export function FormTitle({ as = "h3", ...props }) {
  return <Text as={as} look="fieldTitle" {...props} />;
}
