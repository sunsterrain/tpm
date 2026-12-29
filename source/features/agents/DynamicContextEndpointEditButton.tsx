import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

export function DynamicContextEndpointEditButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "flex items-center w-full transition-colors px-4 text-start hover:bg-slate-900/5 dark:hover:bg-white/10 gap-3 py-3",
        props.className,
      )}
    />
  );
}
