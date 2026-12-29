import { Anchor } from "../../shared/ui/Anchor.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function FeedbackSupportListFrame(props: TextProps) {
  return (
    <Anchor
      block
      rounded="lg"
      padding="4"
      fill="white"
      transition="some"
      shadow="md"
      className="dark:bg-gray-900 hover:bg-gray-100"
      {...props}
    />
  );
}
