import type { ReactNode } from "react";

export function CenteredTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-center text-xl font-bold flex items-center justify-center space-x-2">
      <span>{children}</span>
    </h2>
  );
}
