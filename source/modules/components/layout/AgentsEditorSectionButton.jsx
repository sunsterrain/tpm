export function AgentsEditorSectionButton(props) {
  return (
    <summary
      data-element-id="agents-editor-section-button"
      className={
        "cursor-default w-full hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-2 py-2 flex items-center gap-1 text-base font-bold [&[data-state=open]>svg]:rotate-90 transition-all"
      }
      {...props}
    />
  );
}
