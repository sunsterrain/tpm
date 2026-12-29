import { joinClassNames } from "../../utils/joinClassNames.ts";
import { MenuItemButton } from "../MenuItemButton.tsx";
import type { ComponentProps } from "react";

export function ListActionMenuItem(props: ComponentProps<typeof MenuItemButton>) {
  return (
    <MenuItemButton
      {...props}
      className={joinClassNames(
        "dark:disabled:text-neutral-500 disabled:text-neutral-400 rounded-lg flex items-center justify-start gap-2 text-base px-4 py-2 disabled:hover:bg-transparent",
        props.className,
      )}
    />
  );
}
