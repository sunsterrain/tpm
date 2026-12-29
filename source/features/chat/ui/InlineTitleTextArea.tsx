import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { GrowingTextArea, type GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";

const ALWAYS_DARK_CLASS = "text-white bg-gray-900";
const THEMED_CLASS =
  "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900";

type InlineTitleTextAreaProps = Omit<GrowingTextAreaProps, "alwaysDark" | "type" | "value"> & {
  alwaysDark: boolean;
  type?: string;
  value?: string | number | string[];
};

/** Title edited in place in the sidebar. */
export function InlineTitleTextArea({ alwaysDark, ...props }: InlineTitleTextAreaProps) {
  return (
    <GrowingTextArea
      {...props}
      className={joinClassNames(
        "text-base sm:text-sm rounded w-full font-medium border-0",
        alwaysDark ? ALWAYS_DARK_CLASS : THEMED_CLASS,
        props.className,
      )}
    />
  );
}
