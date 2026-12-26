import { StorageUsageFill } from "./StorageUsageSummaryElements.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { StorageBreakdownBar } from "./AccountElements.jsx";

export function StorageUsageSummary({ storageBreakdown, limitUsageBytes, syncLoading }) {
  const total = Object.values(storageBreakdown).reduce(
    (accumulator, storageBreakdown) => accumulator + storageBreakdown,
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
