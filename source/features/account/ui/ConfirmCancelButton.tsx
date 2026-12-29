import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function ConfirmCancelButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      layout="inlineCenter"
      transition="colors"
      scale="sm"
      padding="cozy"
      align="center"
      wrap="nowrap"
      position="relative"
      overflowHidden
      outlineOffset
      greyWhenDisabled="light"
      fill="ink"
      tone="white"
      outlineColor="slate"
      className="dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75"
      {...props}
    />
  );
}
