import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function QuantityStepButton(props: ButtonProps) {
  return (
    <Button
      className="h-7 w-7 rounded-md flex items-center justify-center text-sm font-medium border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      {...props}
    />
  );
}
