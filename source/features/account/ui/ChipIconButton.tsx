import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function ChipIconButton(props: ButtonProps) {
  return <Button variant="chip" className="rounded-full transition-all p-1" {...props} />;
}
