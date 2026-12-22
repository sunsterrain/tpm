import { i18n } from "@lingui/core";
import { examplesFolderId } from "../ChatUtilities.jsx";
const EXAMPLES_FOLDER_TITLE = "Examples";
function localizeExamplesFolderTitle(folder) {
  return folder?.id === examplesFolderId &&
    folder?.title === EXAMPLES_FOLDER_TITLE
    ? i18n._({
        id: "hFthoo" /* Examples */,
      })
    : folder?.title;
}
export { localizeExamplesFolderTitle, EXAMPLES_FOLDER_TITLE };
