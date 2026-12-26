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
      py="px"
      px="0.5"
      focusRing="2"
      ring="2"
      ringLine="blue-600"
      alwaysDark={resolvedSidebarTheme === "always-dark"}
    />
  );
}
