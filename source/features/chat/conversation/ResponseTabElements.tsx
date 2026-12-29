import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ResponseTabIcon({
  primary,
  ...props
}: Omit<TextProps, "primary"> & { primary: boolean }) {
  return (
    <Text
      position="relative"
      className={primary ? "outline outline-2 outline-green-500 rounded-full outline-offset-2" : ""}
      {...props}
    />
  );
}
