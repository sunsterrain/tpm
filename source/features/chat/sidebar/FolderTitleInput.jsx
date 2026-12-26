import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { InlineTitleTextArea } from "../ui/InlineTitleTextArea.jsx";

/** The text field for renaming a folder. */
export function FolderTitleInput({
  titleInputRef,
  inputText,
  folder,
  saveFolderTitle,
  cancelEditing,
  setInputText,
  resolvedSidebarTheme,
}) {
  return (
    <InlineTitleTextArea
      data-element-id="chat-folder-title-textarea"
      dir="auto"
      type="text"
      ref={titleInputRef}
      value={inputText === undefined ? folder.title : inputText}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          saveFolderTitle();
        }
        if (event.key === "Escape") {
          event.preventDefault();
          cancelEditing();
        }
      }}
      onChange={(event) => setInputText(event.target.value)}
      className={joinClassNames(
        "px-0.5 py-px ring-2 ring-blue-600 focus:ring-2",
        resolvedSidebarTheme === "always-dark"
          ? "text-white bg-gray-900"
          : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900",
      )}
    />
  );
}
