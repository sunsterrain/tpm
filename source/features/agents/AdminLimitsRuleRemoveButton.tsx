import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function AdminLimitsRuleRemoveButton(props: ButtonProps) {
  return (
    <Button
      rounded="xl"
      layout="rowCenter"
      transition="colors"
      padding="chip"
      noShrink
      tone="slateMuted"
      h="11"
      hoverTone="danger"
      className="min-w-11 hover:bg-red-50"
      {...props}
    />
  );
}
