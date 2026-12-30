import { PillButton } from "../../../shared/ui/PillButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SpeechPlayerButton({ className, ...props }: ComponentProps<typeof PillButton>) {
  return (
    <PillButton
      variant="card"
      padding="md"
      className={joinClassNames("flex items-center justify-center gap-2 transition-all", className)}
      {...props}
    />
  );
}
