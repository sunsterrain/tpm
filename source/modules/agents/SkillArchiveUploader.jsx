import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { InlineErrorMessageApi as InlineErrorMessageApiImport } from "../ui/InlineErrorMessage.jsx";
import { SkillInstallationDialogApi as SkillInstallationDialogApiImport } from "./SkillInstallationDialog.jsx";
import { SkillInstallationDialogSection5 as SkillInstallationDialogSection5Import } from "./SkillInstallationDialog.jsx";
import { DialogApi as DialogApiImport } from "../Dialog.jsx";
import { SkillInstallationDialogSection3 as SkillInstallationDialogSection3Import } from "./SkillInstallationDialog.jsx";
import { SkillInstallationDialogSection2 as SkillInstallationDialogSection2Import } from "./SkillInstallationDialog.jsx";
import { SkillInstallationDialogSection1 as SkillInstallationDialogSection1Import } from "./SkillInstallationDialog.jsx";
import { ShareIconApi as ShareIconApiImport } from "../icons/ShareIcon.jsx";
import { CloseIconApi as CloseIconApiImport } from "../icons/CloseIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { TabBarApi as TabBarApiImport } from "../ui/TabBar.jsx";
import { SkillArchiveUtilitiesSection3 as SkillArchiveUtilitiesSection3Import } from "./SkillArchiveUtilities.jsx";
import { ApiErrorTranslationsApi as ApiErrorTranslationsApiImport } from "../i18n/ApiErrorTranslations.jsx";
import { SkillArchiveUtilitiesSection2 as SkillArchiveUtilitiesSection2Import } from "./SkillArchiveUtilities.jsx";
import { InfoCircleIconApi as InfoCircleIconApiImport } from "../icons/InfoCircleIcon.jsx";
import { InstalledPluginsHookApi as InstalledPluginsHookApiImport } from "../plugins/InstalledPluginsHook.jsx";
import { SessionApi as SessionApiImport } from "../Session.jsx";
import { SkillArchiveUtilitiesSection1 as SkillArchiveUtilitiesSection1Import } from "./SkillArchiveUtilities.jsx";
let SkillArchiveUploaderApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiCore = LinguiCoreImport;
var LinguiReact = LinguiReactImport;
var React = ReactImport;
var ReactHotToast = ReactHotToastImport;
var InlineErrorMessageApi = InlineErrorMessageApiImport;
var SkillInstallationDialogApi = SkillInstallationDialogApiImport;
var SkillInstallationDialogSection5 = SkillInstallationDialogSection5Import;
var DialogApi = DialogApiImport;
var SkillInstallationDialogSection3 = SkillInstallationDialogSection3Import;
var SkillInstallationDialogSection2 = SkillInstallationDialogSection2Import;
var SkillInstallationDialogSection1 = SkillInstallationDialogSection1Import;
var ShareIconApi = ShareIconApiImport;
var CloseIconApi = CloseIconApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { SkillsZipFileInputView } from "./SkillArchiveUploaderParts/SkillsZipFileInputView.jsx";
var TabBarApi = TabBarApiImport;
var SkillArchiveUtilitiesSection3 = SkillArchiveUtilitiesSection3Import;
var ApiErrorTranslationsApi = ApiErrorTranslationsApiImport;
var SkillArchiveUtilitiesSection2 = SkillArchiveUtilitiesSection2Import;
var InfoCircleIconApi = InfoCircleIconApiImport;
let w = "github";
import { SkillsAddDialogView } from "./SkillArchiveUploaderParts/SkillsAddDialogView.jsx";
var InstalledPluginsHookApi = InstalledPluginsHookApiImport;
var SessionApi = SessionApiImport;
var SkillArchiveUtilitiesSection1 = SkillArchiveUtilitiesSection1Import;
SkillArchiveUploaderApi = {
  f: function ({
    open,
    setOpen,
    onInstalled,
    initialGithubUrl,
    signInSessionKey,
    onSignIn
  }) {
    let [o, d] = (0, InstalledPluginsHookApi.f)(null),
      {
        scheduleSync
      } = (0, SessionApi.S)(),
      u = async e => {
        let t = await (0, SkillArchiveUtilitiesSection2.o)({
          urls: [e]
        });
        return (0, SkillArchiveUtilitiesSection3.x)({
          file: t
        });
      },
      m = async e => {
        let t = await (0, SkillArchiveUtilitiesSection1.p)({
          metadata: e.catalogueEntry,
          prebuiltZip: e.repackagedBlob
        });
        if (!t) throw Error(LinguiCore.f._({
          id: "ruPS0I"
        }));
        d((e = []) => [...e, t]), scheduleSync(), onInstalled?.(t);
      };
    return <SkillsAddDialogView open={open} setOpen={setOpen} onFetchFromGithub={u} onInstallSkill={m} initialGithubUrl={initialGithubUrl} signInSessionKey={signInSessionKey} onSignIn={onSignIn} />;
  }
};
export { SkillArchiveUploaderApi };
export { LinguiReact, ReactHotToast, SkillInstallationDialogSection1, ChatUtilitiesApi, CloseIconApi, ShareIconApi, w, SkillArchiveUtilitiesSection3, SkillArchiveUtilitiesSection2, ApiErrorTranslationsApi, DialogApi, TabBarApi, SkillInstallationDialogSection5, InfoCircleIconApi, InlineErrorMessageApi, SkillInstallationDialogSection3, SkillInstallationDialogSection2, SkillInstallationDialogApi };
