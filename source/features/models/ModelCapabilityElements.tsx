import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function CapabilityIcon({
  supported,
  ...props
}: Omit<TextProps, "supported"> & { supported: boolean }) {
  return (
    <Text
      rounded="md"
      padding="1"
      className={
        supported
          ? "bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-200"
          : "bg-neutral-200 text-neutral-400 dark:bg-neutral-600"
      }
      {...props}
    />
  );
}

export function CapabilityName({
  supported,
  ...props
}: Omit<TextProps, "supported"> & { supported: boolean }) {
  return (
    <Text
      scale="sm"
      className={
        supported ? "text-slate-900 dark:text-white" : "text-neutral-400 dark:text-neutral-500"
      }
      {...props}
    />
  );
}
