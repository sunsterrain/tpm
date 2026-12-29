import type { ComponentProps } from "react";

interface UploadProgressTileProps {
  progress: any;
  attachmentName: string;
  borderRadius?: number;
}

export function UploadProgressTile({
  progress,
  attachmentName,
  borderRadius = 8,
}: UploadProgressTileProps) {
  const percentage = Math.min(100, Math.max(0, 100 * progress));
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      role="progressbar"
      aria-label={attachmentName}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.floor(percentage)}
      fill="none"
    >
      <rect
        x="0.75"
        y="0.75"
        width="calc(100% - 1.5px)"
        height="calc(100% - 1.5px)"
        rx={borderRadius - 0.75}
        strokeWidth="1.5"
        className="stroke-slate-300 dark:stroke-slate-600"
      />
      {percentage > 0 ? (
        <UploadProgressStroke
          x="0.75"
          y="0.75"
          width="calc(100% - 1.5px)"
          height="calc(100% - 1.5px)"
          rx={borderRadius - 0.75}
          pathLength="100"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="100"
          strokeDashoffset={100 - percentage}
        />
      ) : null}
    </svg>
  );
}

function UploadProgressStroke(props: ComponentProps<"rect">) {
  return (
    <rect
      className="stroke-blue-500 transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none dark:stroke-blue-400"
      {...props}
    />
  );
}
