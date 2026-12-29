import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ResponsePickerIcon({
  primary,
  ...props
}: Omit<TextProps, "primary"> & { primary: boolean }) {
  return (
    <Text
      position="relative"
      ms="-2"
      className={
        primary
          ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600"
          : ""
      }
      {...props}
    />
  );
}
