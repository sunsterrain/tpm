import { GrowingTextArea } from "../../../shared/ui/GrowingTextArea.tsx";
import type { GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";

const ALWAYS_DARK_CLASS = "text-white bg-gray-900";
const THEMED_CLASS =
  "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900";

type InlineTitleTextAreaProps = Omit<GrowingTextAreaProps, "alwaysDark" | "type" | "value"> & {
  alwaysDark: boolean;
  type?: string;
  value?: any;
};

/** Title edited in place in the sidebar. */
export function InlineTitleTextArea({ alwaysDark, ...props }: InlineTitleTextAreaProps) {
  return (
    <GrowingTextArea
      text="fine"
      rounded="sm"
      fullWidth
      weight="medium"
      noBorder
      className={alwaysDark ? ALWAYS_DARK_CLASS : THEMED_CLASS}
      {...props}
    />
  );
}
