import type { ComponentProps } from "react";

export function ConnectorLinkLine(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center flex-1 min-w-0 px-2 text-gray-400 dark:text-gray-500 self-start pt-[28px] sm:pt-[32px]"
      {...props}
    />
  );
}
