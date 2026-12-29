import { ExclamationIcon } from "../../../shared/icons/ExclamationIcon.tsx";
import type { ComponentProps } from "react";

export function InlineExclamationIcon(props: ComponentProps<typeof ExclamationIcon>) {
  return <ExclamationIcon className="mt-0.5 h-4 w-4 shrink-0" {...props} />;
}
