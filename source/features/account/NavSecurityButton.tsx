import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function NavSecurityButton({
  isAlwaysDark,
  ...props
}: Omit<ButtonProps, "isAlwaysDark"> & { isAlwaysDark: boolean }) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      layout="row"
      gap="2"
      fullWidth
      transition="colors"
      scale="sm"
      padding="cozy"
      cursor="default"
      className={
        isAlwaysDark
          ? "text-white/80 hover:bg-white/10 hover:text-white active:bg-white/15"
          : "text-slate-900/80 hover:bg-slate-900/10 hover:text-slate-900 active:bg-slate-900/15 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15"
      }
      {...props}
    />
  );
}
