import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function ShowMoreChatsButton({
  isAlwaysDark,
  ...props
}: Omit<ButtonProps, "isAlwaysDark"> & { isAlwaysDark: boolean }) {
  return (
    <Button
      rounded="lg"
      layout="rowCenter"
      fullWidth
      transition="colors"
      scale="xs"
      padding="y2"
      ms="2"
      className={
        isAlwaysDark
          ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
          : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90"
      }
      {...props}
    />
  );
}
