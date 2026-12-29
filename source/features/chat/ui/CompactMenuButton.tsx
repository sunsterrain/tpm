import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function CompactMenuButton(props: ButtonProps) {
  return <Button rounded="md" layout="row" fullWidth scale="sm" padding="slim" group {...props} />;
}
