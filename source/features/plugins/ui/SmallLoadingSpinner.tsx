import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import type { SvgIconProps } from "../../../shared/ui/SvgIcon.tsx";

export function SmallLoadingSpinner(props: SvgIconProps) {
  return <LoadingSpinner className="w-4 h-4 shrink-0" {...props} />;
}
