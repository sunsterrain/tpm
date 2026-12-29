import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SharedLinkRowFrame({
  selected,
  ...props
}: Omit<StackProps, "selected"> & { selected: boolean }) {
  return (
    <Box
      as="tr"
      cursor="pointer"
      className={
        selected ? "bg-blue-50 dark:bg-gray-900" : "hover:bg-gray-50 dark:hover:bg-zinc-900"
      }
      {...props}
    />
  );
}
