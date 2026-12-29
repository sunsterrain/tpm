import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function PrimaryPillButton(props: ButtonProps) {
  return (
    <Button
      variant="primary"
      className="rounded-full font-semibold inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-base px-4 py-2"
      {...props}
    />
  );
}
