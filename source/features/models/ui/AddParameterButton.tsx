import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

export function AddParameterButton(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkHover"
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="1.5"
      transition="colors"
      scale="sm"
      className="px-2.5 py-1.5 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
      {...props}
    />
  );
}
