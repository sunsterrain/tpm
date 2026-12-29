import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

export function AdminLimitsRuleRemoveButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-xl flex items-center justify-center transition-colors px-2 shrink-0 text-slate-500 h-11 hover:text-red-600 min-w-11 hover:bg-red-50"
      {...props}
    />
  );
}
