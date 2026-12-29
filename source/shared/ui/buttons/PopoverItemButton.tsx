import { Button } from "../Button.tsx";
import type { ButtonProps } from "../Button.tsx";

export function PopoverItemButton(props: ButtonProps) {
  return (
    <Button
      layout="block"
      fullWidth
      cursor="pointer"
      truncate
      rounded="md"
      padding="mini"
      align="start"
      scale="xs"
      extraClassName="leading-4 text-slate-700 hover:bg-slate-900/10 dark:text-slate-300 dark:hover:bg-white/10"
      {...props}
    />
  );
}
