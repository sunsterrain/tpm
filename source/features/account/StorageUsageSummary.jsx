import { Stack } from "../../shared/ui/Stack.jsx";
import { StorageBreakdownBar } from "./AccountElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

export function StorageUsageSummary({ storageBreakdown, limitUsageBytes, syncLoading }) {
  const total = Object.values(storageBreakdown).reduce(
    (accumulator, storageBreakdown) => accumulator + storageBreakdown,
    0,
  );
  const usedPercentage = limitUsageBytes > 0 ? (total / limitUsageBytes) * 100 : 0;
  return (
    <Stack fullWidth opacity={syncLoading ? "half" : undefined}>
      <StorageBreakdownBar>
        <Stack
          rounded="lg"
          fullHeight
          className={joinClassNames(
            usedPercentage > 90
              ? "bg-red-500"
              : usedPercentage > 60
                ? "bg-yellow-500"
                : "bg-green-500",
          )}
          style={{
            width: `${Math.min(usedPercentage, 100)}%`,
          }}
        />
      </StorageBreakdownBar>
    </Stack>
  );
}
