import { Text } from "./Text.jsx";

// The centred title of a dialog or full-page notice.
// Every other prop goes to Text.
export function DialogHeading({ scale = "xl", weight = "semibold", ...props }) {
  return (
    <Text as="h2" layout="center" scale={scale} weight={weight} {...props} />
  );
}
