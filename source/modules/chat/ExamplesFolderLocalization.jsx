import { i18n } from "@lingui/core";
import { examplesFolderId } from "../ChatUtilities.jsx";
let EXAMPLES_FOLDER_TITLE = "Examples";
function localizeExamplesFolderTitle(value) {
  return value?.id === examplesFolderId &&
    value?.title === EXAMPLES_FOLDER_TITLE
    ? i18n._({
        id: "hFthoo",
      })
    : value?.title;
}
export { localizeExamplesFolderTitle, EXAMPLES_FOLDER_TITLE };
