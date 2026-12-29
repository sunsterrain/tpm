import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import type { ThemedButtonProps } from "../../shared/ui/ThemedButton.tsx";

export function SetDefaultButton({
  joinedToMenu,
  ...props
}: Omit<ThemedButtonProps, "joinedToMenu"> & { joinedToMenu: boolean }) {
  return (
    <ThemedButton
      theme="slate"
      size="size10"
      nowrap
      fitWidth
      className={joinedToMenu ? "!rounded-e-none !px-3" : ""}
      {...props}
    />
  );
}
