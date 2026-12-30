import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ComboboxPopup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex flex-col bg-white dark:bg-[--main-dark-popup-color] w-full absolute p-3 gap-y-3 overflow-hidden border antialiased border-slate-200 start-0 shadow-lg h-fit dark:border-white/[15%] rounded-[18px] bottom-full",
        className,
      )}
      {...props}
    />
  );
}
