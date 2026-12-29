import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function DeleteSection({
  isHighlighted,
  ...props
}: Omit<StackProps, "isHighlighted"> & { isHighlighted: boolean }) {
  return (
    <Stack
      fullWidth
      position="relative"
      rounded="3xl"
      pxSm="6"
      fullHeight
      shrinkNone
      transition="all"
      className={isHighlighted ? "sm:outline sm:outline-2 outline-blue-500" : ""}
      {...props}
    />
  );
}

export function MultiResponseTitle(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      layout="row"
      gap="2"
      className="hover:bg-gray-100"
      rounded="lg"
      transition="colors"
      extraClassName="active:bg-gray-200 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function DeleteText(props: TextProps) {
  return <Text tone="error" underlineOnHover weight="semibold" scale="sm" {...props} />;
}

export function ResponseErrorText(props: StackProps) {
  return <Stack tone="error" textSize="sm" weight="medium" mt="2" {...props} />;
}
