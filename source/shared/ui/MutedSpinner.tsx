import { Text } from "./Text.tsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.tsx";

// A half-transparent white spinner for dark backgrounds.
export function MutedSpinner() {
  return (
    <Text tone="whiteFaint">
      <LoadingSpinner />
    </Text>
  );
}
