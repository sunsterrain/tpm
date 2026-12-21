import { i18n } from "@lingui/core";
import { examplesFolderId } from "../ChatUtilities.jsx";
let EXAMPLES_FOLDER_TITLE = "Examples";
function localizeExamplesFolderTitle(e) {
  return e?.id === examplesFolderId && e?.title === EXAMPLES_FOLDER_TITLE
    ? i18n._({
        id: "hFthoo",
      })
    : e?.title;
}
export { localizeExamplesFolderTitle, EXAMPLES_FOLDER_TITLE };
