import type { ReactNode } from "react";

export function RangeEndLabels({ start, end }: { start: ReactNode; end: ReactNode }) {
  return (
    <div className="flex justify-between items-center text-gray-500 text-xs">
      <div>{start}</div>
      <div>{end}</div>
    </div>
  );
}
