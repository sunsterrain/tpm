import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ShowMoreChatsButton({
  isAlwaysDark,
  className,
  ...props
}: Omit<ButtonProps, "isAlwaysDark"> & { isAlwaysDark: boolean }) {
  return (
    <Button
      className={joinClassNames(
        `rounded-lg flex items-center justify-center w-full transition-colors text-xs py-2 ms-2 ${
          isAlwaysDark
            ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90"
            : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90"
        }`,
        className,
      )}
      {...props}
    />
  );
}
