import { Button } from "../../../shared/ui/Button.jsx";

export function QuantityStepButton(props) {
  return (
    <Button
      box="7"
      rounded="md"
      layout="rowCenter"
      scale="sm"
      weight="medium"
      border
      extraClassName="border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
      transition="colors"
      {...props}
    />
  );
}
