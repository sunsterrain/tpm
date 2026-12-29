import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function ImageUploadButton(props: ButtonProps) {
  return (
    <Button
      mutedWhenDisabled
      rounded="tenPx"
      weight="normal"
      layout="row"
      gap="2"
      transition="colors"
      scale="base"
      padding="chip"
      noShrink
      hoverFill="glass"
      focusRow="glass"
      w="fit"
      py="2.5"
      scaleSm="sm"
      disabledFill="hoverClear"
      className="active:bg-slate-900/[15%] dark:active:bg-white/25 disabled:events-none"
      {...props}
    />
  );
}
