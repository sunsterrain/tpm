import { ShieldIcon } from "../../../shared/icons/ShieldIcon.tsx";
import type { ComponentProps } from "react";

export function MfaShieldIcon(props: ComponentProps<typeof ShieldIcon>) {
  return <ShieldIcon className="mb-3 h-6 w-6 text-slate-500 dark:text-slate-400" {...props} />;
}
