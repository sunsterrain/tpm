import { PillButton } from "../../../shared/ui/PillButton.tsx";
import type { ComponentProps } from "react";

export function SpeechPlayerButton(props: ComponentProps<typeof PillButton>) {
  return (
    <PillButton
      variant="card"
      padding="md"
      className="flex items-center justify-center gap-2 transition-all"
      {...props}
    />
  );
}
