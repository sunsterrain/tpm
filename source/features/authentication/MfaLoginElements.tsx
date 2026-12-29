import { MutedText } from "../../shared/ui/MutedText.tsx";
import type { ComponentProps } from "react";

export function MfaLostAccessHelp(props: ComponentProps<typeof MutedText>) {
  return (
    <MutedText className="mt-4 border-t border-slate-200 pt-4 dark:border-white/10" {...props} />
  );
}
