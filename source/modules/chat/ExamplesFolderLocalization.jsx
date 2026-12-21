import { i18n } from "@lingui/core";
import { examplesFolderId } from "../ChatUtilities.jsx";
let n = "Examples";
function ExamplesFolderLocalization_b(e) {
  return e?.id === examplesFolderId && e?.title === n ? i18n._({
    id: "hFthoo"
  }) : e?.title;
}
export { ExamplesFolderLocalization_b, n as o };
