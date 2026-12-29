import { IconButton } from "../../../shared/ui/IconButton.tsx";

import type { ComponentProps } from "react";

export function MultiResponseTitle(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="flex items-center gap-2 hover:bg-gray-100 rounded-lg transition-colors active:bg-gray-200 dark:hover:bg-white/10"
      {...props}
    />
  );
}
