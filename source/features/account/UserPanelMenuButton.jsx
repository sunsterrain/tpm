import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";

// A user panel entry: icon and label on the left, an optional `trailing` element on the right.
export function UserPanelMenuButton({ icon, trailing, children, ...props }) {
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
