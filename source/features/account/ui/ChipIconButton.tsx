import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function ChipIconButton(props: ButtonProps) {
  return <Button variant="chip" rounded="full" transition="all" padding="icon" {...props} />;
}
