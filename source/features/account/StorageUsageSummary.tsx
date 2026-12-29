import type { ComponentProps } from "react";

type StorageUsageFillProps = Omit<ComponentProps<"div">, "nearlyFull" | "gettingFull"> & {
  nearlyFull: boolean;
  gettingFull: boolean;
};

function StorageUsageFill({ nearlyFull, gettingFull, ...props }: StorageUsageFillProps) {
  return (
    <div
      className={`rounded-lg h-full ${nearlyFull ? "bg-red-500" : gettingFull ? "bg-yellow-500" : "bg-green-500"}`}
      {...props}
    />
  );
}

interface StorageUsageSummaryProps {
  storageBreakdown: ArrayLike<unknown> | Record<string, unknown>;
  limitUsageBytes: number;
  syncLoading: boolean;
}

export function StorageUsageSummary({
  storageBreakdown,
  limitUsageBytes,
  syncLoading,
}: StorageUsageSummaryProps) {
  const total: any = Object.values(storageBreakdown).reduce(
    (accumulator, storageBreakdown: any) => accumulator + storageBreakdown,
    0,
  );
  const usedPercentage = limitUsageBytes > 0 ? (total / limitUsageBytes) * 100 : 0;
  return (
    <div className={`w-full ${syncLoading ? "opacity-50" : ""}`}>
      <div className="ring-1 ring-inset ring-slate-200 w-full rounded-lg overflow-hidden bg-white h-2.5 dark:ring-white/10 dark:bg-white/20">
        <StorageUsageFill
          nearlyFull={usedPercentage > 90}
          gettingFull={usedPercentage > 60}
          style={{
            width: `${Math.min(usedPercentage, 100)}%`,
          }}
        />
      </div>
    </div>
  );
}
