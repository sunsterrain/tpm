import type { ComponentProps } from "react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

export function SnapshotLoadingSpinner(props: ComponentProps<"svg">) {
  return <LoadingSpinner className="w-6 h-6 text-slate-500" {...props} />;
}
