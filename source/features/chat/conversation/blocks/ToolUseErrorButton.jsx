import { Button } from "../../../../shared/ui/Button.jsx";

export function ToolUseErrorButton(props) {
  return (
    <Button
      noShrink
      tone="error"
      hoverTone="danger"
      className="dark:text-red-400"
      {...props}
    />
  );
}
