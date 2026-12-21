import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let ExamplesFolderLocalizationApi;
var LinguiCore = LinguiCoreImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let n = "Examples";
ExamplesFolderLocalizationApi = {
  o: n,
  b: function (e) {
    return e?.id === ChatUtilitiesApi.Hp && e?.title === n ? LinguiCore.f._({
      id: "hFthoo"
    }) : e?.title;
  }
};
export { ExamplesFolderLocalizationApi };
