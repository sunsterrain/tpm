import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

type DialogHeadingProps = Omit<TextProps, "scale" | "weight"> & {
  scale?: "lg" | "base" | "xl" | "xl2" | "xl3";
  weight?: "bold" | "semibold";
};

// The centred title of a dialog or full-page notice.
// Every other prop goes to Text.
export function DialogHeading({ scale = "xl", weight = "semibold", ...props }: DialogHeadingProps) {
  return <Text as="h2" layout="center" scale={scale} weight={weight} {...props} />;
}
