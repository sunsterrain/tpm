import { Button } from "./components/ui/Button.jsx";
import { MarkdownEditor } from "./CanvasParts/MarkdownEditor.jsx";

export function ToolbarToggleButton(props) {
  return (
    <Button
      layout="rowCenter"
      focusOutline="blueStrong"
      box="7"
      rounded="lg"
      noShrink
      fadedWhenDisabled
      className="enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700"
      {...props}
    />
  );
}

export function CanvasMarkdownEditor(props) {
  return (
    <MarkdownEditor
      className="h-full max-h-screen p-4 py-0 overflow-auto"
      {...props}
    />
  );
}
