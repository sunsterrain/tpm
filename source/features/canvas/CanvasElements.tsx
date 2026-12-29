import { MarkdownEditor } from "./MarkdownEditor.tsx";
import type { ComponentProps } from "react";

type CanvasMarkdownEditorProps = Omit<
  WithDefaults<ComponentProps<typeof MarkdownEditor>, "className">,
  "onChange"
> & {
  onChange?: ((inputValue: string | ((prevState: string | undefined) => string | undefined) | undefined) => void) | undefined;
};

export function CanvasMarkdownEditor(props: CanvasMarkdownEditorProps) {
  return <MarkdownEditor className="h-full max-h-screen p-4 py-0 overflow-auto" {...props} />;
}
