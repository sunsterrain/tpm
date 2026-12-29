import { ShieldIcon } from "../../../shared/icons/ShieldIcon.tsx";
import type { ComponentProps } from "react";

export function TrustShieldIcon(props: ComponentProps<typeof ShieldIcon>) {
  return (
    <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" {...props} />
  );
}
