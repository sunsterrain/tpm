import "react/jsx-runtime";
import { i18n } from "@lingui/core";
import "@lingui/react";
import "react";
import "react-hot-toast";
import "../ui/InlineErrorMessage.jsx";
import "./SkillInstallationDialog.jsx";
import "../Dialog.jsx";
import "../icons/ShareIcon.jsx";
import "../icons/CloseIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import "../ui/TabBar.jsx";
import { handleFile2 } from "./SkillArchiveUtilities.jsx";
import "../i18n/ApiErrorTranslations.jsx";
import { handleUrls } from "./SkillArchiveUtilities.jsx";
import "../icons/InfoCircleIcon.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import { useSession } from "../Session.jsx";
import { handleMetadataSourceUUID2 } from "./SkillArchiveUtilities.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import "./SkillArchiveUploaderParts/SkillsZipFileInputView.jsx";
let SOURCE_GITHUB = "github";
import { SkillsAddDialogView } from "./SkillArchiveUploaderParts/SkillsAddDialogView.jsx";
function SkillArchiveUploader({
  open,
  setOpen,
  onInstalled,
  initialGithubUrl,
  signInSessionKey,
  onSignIn,
}) {
  let [o, d] = InstalledPluginsHook(null),
    { scheduleSync } = useSession(),
    u = async (e) => {
      let t = await handleUrls({
        urls: [e],
      });
      return handleFile2({
        file: t,
      });
    },
    m = async (e) => {
      let t = await handleMetadataSourceUUID2({
        metadata: e.catalogueEntry,
        prebuiltZip: e.repackagedBlob,
      });
      if (!t)
        throw Error(
          i18n._({
            id: "ruPS0I",
          }),
        );
      d((e = []) => [...e, t]);
      scheduleSync();
      onInstalled?.(t);
    };
  return (
    <SkillsAddDialogView
      open={open}
      setOpen={setOpen}
      onFetchFromGithub={u}
      onInstallSkill={m}
      initialGithubUrl={initialGithubUrl}
      signInSessionKey={signInSessionKey}
      onSignIn={onSignIn}
    />
  );
}
export { ChatUtilitiesApi, SOURCE_GITHUB };
export { SkillArchiveUploader };
