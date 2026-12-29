import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function ExpandingRowButton(props: ButtonProps) {
  return (
    <Button
      variant="ghost"
      layout="rowBetween"
      gap="2"
      transition="all"
      padding="slim"
      className="-mx-2 hover:rounded-lg"
      {...props}
    />
  );
}
