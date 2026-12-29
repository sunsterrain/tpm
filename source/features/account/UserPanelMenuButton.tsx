import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.tsx";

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
    <GlassMenuButton
      layout="rowBetween"
      {...props}
      className={joinClassNames("gap-2", props.className)}
    >
      <span className="flex items-center justify-start gap-2">
        {icon}
        <span>{children}</span>
      </span>
      {trailing}
    </GlassMenuButton>
  );
}
