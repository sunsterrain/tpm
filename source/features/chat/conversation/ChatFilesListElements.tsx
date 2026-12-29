import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";

export function ChatFileOpenButton({
  readOnly,
  ...props
}: Omit<ComponentProps<"button">, "readOnly"> & { readOnly: boolean }) {
  return (
    <button
      type="button"
      className={joinClassNames(
        "py-2 px-2 flex items-center gap-3 flex-1 min-w-0",
        readOnly ? "cursor-default" : "",
      )}
      {...props}
    />
  );
}
