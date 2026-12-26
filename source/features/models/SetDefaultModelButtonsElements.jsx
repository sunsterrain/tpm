import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

export function SetDefaultButton({ joinedToMenu, ...props }) {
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
