export function MarkdownEditorRawTextarea(props) {
  return (
    <textarea
      data-element-id="markdown-editor-raw-textarea"
      className="mt-4 min-h-[240px] w-full grow resize-none border-0 bg-transparent p-2 font-mono text-sm text-inherit outline-none focus:ring-0"
      {...props}
    />
  );
}
