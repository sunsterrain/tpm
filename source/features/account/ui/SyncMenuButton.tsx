import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function SyncMenuButton(props: ButtonProps) {
  return (
    <Button
      menuFocus
      fullWidth
      rounded="tenPx"
      antialiased
      fixedSize
      scale="sm"
      layout="row"
      gap="2"
      truncate
      padding="slim"
      cursor="pointer"
      extraClassName="hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
      {...props}
    />
  );
}
