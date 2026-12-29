import { Box } from "../../shared/ui/Box.tsx";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function MarkdownEditorRawText(props: FieldProps) {
  return (
    <TextAreaField
      fullWidth
      text="sm"
      fixedSize
      fill="clear"
      mt="4"
      mono
      noBorder
      p="2"
      className="min-h-[240px] grow text-inherit outline-none focus:ring-0"
      {...props}
    />
  );
}

export function MarkdownEditorRichPanel(props: StackProps) {
  return <Box position="relative" mt="4" growToFill className="markdown-editor" {...props} />;
}

export function MarkdownEditorRichInput(props: {}) {
  return (
    <ContentEditable
      className="markdown-editor-content isolate prose outline-none p-2 dark:prose-invert break-words prose-sm tm-table !max-w-none"
      {...props}
    />
  );
}
