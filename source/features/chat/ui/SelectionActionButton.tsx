import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function SelectionActionButton(props: ButtonProps) {
  return (
    <Button
      variant="soft"
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex items-center px-2 py-1.5 rounded-lg gap-1.5 transition-colors touch-manipulation min-h-8"
      {...props}
    />
  );
}
