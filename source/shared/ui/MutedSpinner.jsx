import { Text } from "./Text.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";

// A half-transparent white spinner for dark backgrounds.
export function MutedSpinner() {
  return (
    <Text tone="whiteFaint">
      <LoadingSpinner />
    </Text>
  );
}
