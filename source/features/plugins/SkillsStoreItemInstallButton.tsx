import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function SkillsStoreItemInstallButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      weight="semibold"
      layout="rowCenter"
      gap="2"
      scale="sm"
      padding="narrow"
      wrap="nowrap"
      border
      disabledCursor
      variant="toolbar"
      line="slateDeep"
      h="9"
      disabledFill="clear"
      className="disabled:text-slate-500 dark:disabled:text-slate-400 dark:text-white"
      {...props}
    />
  );
}
