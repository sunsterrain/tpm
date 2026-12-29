import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function PreviewSectionButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-md font-semibold flex items-center gap-1.5 text-base px-2 py-2 text-start text-slate-900 dark:text-white",
        props.className,
      )}
    />
  );
}
