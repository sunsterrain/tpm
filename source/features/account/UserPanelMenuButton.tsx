import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ComponentProps, ReactNode } from "react";

type UserPanelMenuButtonProps = Omit<
  ComponentProps<typeof GlassMenuButton>,
  "icon" | "trailing" | "children"
> & {
  icon: ReactNode;
  trailing?: ReactNode;
  children: ReactNode;
};

// A user panel entry: icon and label on the left, an optional `trailing` element on the right.
export function UserPanelMenuButton({
  icon,
  trailing,
  children,
  ...props
}: UserPanelMenuButtonProps) {
  return (
    <GlassMenuButton layout="rowBetween" gap="2" {...props}>
      <Text layout="rowStart" gap="2">
        {icon}
        <span>{children}</span>
      </Text>
      {trailing}
    </GlassMenuButton>
  );
}
