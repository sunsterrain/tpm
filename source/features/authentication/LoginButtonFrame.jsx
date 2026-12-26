import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button } from "../../shared/ui/Button.jsx";

export function LoginButtonFrame({ small, ...props }) {
  return (
    <Button
      layout="inlineCenter"
      fill="ink"
      rounded="lg"
      gap="2"
      padding="chip"
      noShrink
      position="relative"
      outlineOffset
      tone="white"
      h="9"
      w="auto"
      outlineColor="slate"
      className={joinClassNames(
        "hover:bg-slate-900/80 active:bg-slate-900/75 dark:focus-visible:outline-white dark:text-slate-800 dark:hover:bg-slate-200/80 dark:active:bg-slate-200/75 dark:disabled:bg-neutral-700",
        small ? "!text-sm" : "text-base",
      )}
      {...props}
    />
  );
}
