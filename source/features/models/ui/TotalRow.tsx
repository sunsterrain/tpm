import type { ReactNode } from "react";

export function TotalRow({ label, message }: { label: ReactNode; message: ReactNode }) {
  return (
    <div className="flex justify-between items-center font-semibold text-slate-600 dark:text-slate-400">
      <div>{label}</div>
      <div>{message}</div>
    </div>
  );
}
