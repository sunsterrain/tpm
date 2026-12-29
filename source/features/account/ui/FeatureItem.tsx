import { CheckCircleFilledIcon } from "../../../shared/icons/CheckCircleFilledIcon.tsx";

import type { ReactNode } from "react";

export function FeatureItem({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-start gap-2">
      <CheckCircleFilledIcon className="flex-shrink-0 text-green-400" />
      <span>{children}</span>
    </div>
  );
}
