import { Button } from "../components/ui/Button.jsx";

export function RemindUnsyncedChatsDismissButton(props) {
  return (
    <Button
      cursor="default"
      tone="whiteFaint"
      className="hover:text-red-500"
      transition="all"
      layout="rowCenter"
      noShrink
      {...props}
    />
  );
}
