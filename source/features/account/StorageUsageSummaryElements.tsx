import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

type StorageUsageFillProps = Omit<StackProps, "nearlyFull" | "gettingFull"> & {
  nearlyFull: boolean;
  gettingFull: boolean;
};

export function StorageUsageFill({ nearlyFull, gettingFull, ...props }: StorageUsageFillProps) {
  return (
    <Stack
      rounded="lg"
      fullHeight
      className={nearlyFull ? "bg-red-500" : gettingFull ? "bg-yellow-500" : "bg-green-500"}
      {...props}
    />
  );
}
