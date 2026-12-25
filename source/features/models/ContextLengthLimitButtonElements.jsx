import { Button } from "../../shared/ui/Button.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function ContextLengthLimitButtonFrame(props) {
  return (
    <Button
      scale="xs"
      tone="captionGray"
      underlineOnHover
      className="italic text-end"
      {...props}
    />
  );
}

export function ContextLengthLimitSection(props) {
  return (
    <Stack textSize="xl" weight="bold" textAlign="center" mb="4" {...props} />
  );
}
