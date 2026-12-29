import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";
import type { ComponentProps } from "react";

export function SpinningRefreshIcon(props: ComponentProps<typeof RefreshIcon>) {
  return <RefreshIcon className="w-5 h-5 animate-spin" {...props} />;
}
