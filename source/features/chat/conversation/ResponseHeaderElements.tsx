import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { ResponseToolButton } from "../ui/ResponseToolButton.tsx";
import type { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

type PrimaryResponseButtonProps = Omit<ComponentProps<typeof IconButton>, "isPrimary"> & {
  isPrimary: boolean;
};

export function PrimaryResponseButton({ isPrimary, ...props }: PrimaryResponseButtonProps) {
  return (
    <ResponseToolButton
      className={joinClassNames(
        "dark:hover:text-white/80",
        isPrimary ? "text-green-500" : "text-gray-400 hover:text-gray-500 ",
      )}
      {...props}
    />
  );
}
