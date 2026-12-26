import { Stack } from "../../shared/ui/Stack.jsx";

export function StorageUsageFill({ nearlyFull, gettingFull, ...props }) {
  return (
    <Stack
      rounded="lg"
      fullHeight
      className={nearlyFull ? "bg-red-500" : gettingFull ? "bg-yellow-500" : "bg-green-500"}
      {...props}
    />
  );
}
