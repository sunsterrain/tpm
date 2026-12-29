import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import type { SvgIconProps } from "../../../shared/ui/SvgIcon.tsx";

export function SnapshotLoadingSpinner(props: SvgIconProps) {
  return <LoadingSpinner className="w-6 h-6 text-slate-500" {...props} />;
}
