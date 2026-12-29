import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function OptionTitleText({
  active,
  ...props
}: Omit<StackProps, "active"> & { active: boolean | undefined }) {
  return (
    <Box
      tone="black"
      fullWidth
      weight="medium"
      truncate
      className={active ? "!text-white" : undefined}
      {...props}
    />
  );
}

export function OptionDescriptionText({
  active,
  ...props
}: Omit<StackProps, "active"> & { active: boolean | undefined }) {
  return (
    <Box
      tone="grayMuted"
      fullWidth
      textSize="xs"
      weight="normal"
      truncate
      className={active ? "!text-gray-300" : undefined}
      {...props}
    />
  );
}
