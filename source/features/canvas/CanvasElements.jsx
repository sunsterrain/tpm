import { MarkdownEditor } from "./MarkdownEditor.jsx";

export function CanvasMarkdownEditor(props) {
  return (
    <MarkdownEditor
      className="h-full max-h-screen p-4 py-0 overflow-auto"
      {...props}
    />
  );
}
