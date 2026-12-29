import { PillButton } from "../../../shared/ui/PillButton.tsx";
import type { ComponentProps } from "react";

export function SpeechPlayerButton(props: ComponentProps<typeof PillButton>) {
  return (
    <PillButton
      variant="card"
      layout="rowCenter"
      gap="2"
      transition="all"
      padding="md"
      {...props}
    />
  );
}
