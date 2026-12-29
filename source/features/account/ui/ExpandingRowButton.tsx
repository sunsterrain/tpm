import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function ExpandingRowButton(props: ButtonProps) {
  return (
    <Button
      variant="ghost"
      className="flex items-center justify-between gap-2 transition-all px-2 py-2 -mx-2 hover:rounded-lg"
      {...props}
    />
  );
}
