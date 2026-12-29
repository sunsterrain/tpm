import type { ComponentProps } from "react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

export function SmallLoadingSpinner(props: ComponentProps<"svg">) {
  return <LoadingSpinner className="w-4 h-4 shrink-0" {...props} />;
}
