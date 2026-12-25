import { Button } from "../../components/ui/Button.jsx";

export function WorkspaceQuickSyncButtonFrame(props) {
  return (
    <Button
      rounded="md"
      layout="rowCenter"
      box="8"
      cursor="default"
      tone="whiteMuted"
      hoverFill="white"
      hoverTone="white"
      className="transition"
      {...props}
    />
  );
}
