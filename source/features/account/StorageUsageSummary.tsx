import type { StackProps } from "../../shared/ui/Stack.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { StorageBreakdownBar } from "./AccountElements.tsx";

type StorageUsageFillProps = Omit<StackProps, "nearlyFull" | "gettingFull"> & {
  nearlyFull: boolean;
  gettingFull: boolean;
};

function StorageUsageFill({ nearlyFull, gettingFull, ...props }: StorageUsageFillProps) {
  return (
    <Stack
      rounded="lg"
      fullHeight
      className={nearlyFull ? "bg-red-500" : gettingFull ? "bg-yellow-500" : "bg-green-500"}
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
    <Stack fullWidth opacity={syncLoading ? "half" : undefined}>
      <StorageBreakdownBar>
        <StorageUsageFill
          nearlyFull={usedPercentage > 90}
          gettingFull={usedPercentage > 60}
          style={{
            width: `${Math.min(usedPercentage, 100)}%`,
          }}
        />
      </StorageBreakdownBar>
    </Stack>
  );
}
