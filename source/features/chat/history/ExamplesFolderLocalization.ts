import { i18n } from "@lingui/core";
import { examplesFolderId } from "./chatList.ts";

export const EXAMPLES_FOLDER_TITLE = "Examples";
export function localizeExamplesFolderTitle(folder: any) {
  return folder?.id === examplesFolderId && folder?.title === EXAMPLES_FOLDER_TITLE
    ? i18n._({
        id: "hFthoo" /* Examples */,
      })
    : folder?.title;
}
