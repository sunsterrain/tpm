import { CheckCircleFilledIcon } from "../../../shared/icons/CheckCircleFilledIcon.tsx";

import type { ReactNode } from "react";

export function CheckedItem({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center my-2 justify-start gap-2">
      <CheckCircleFilledIcon className="text-green-400" />
      <div>{children}</div>
    </div>
  );
}
