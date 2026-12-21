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
  let [value, callback] = InstalledPluginsHook(null),
    { scheduleSync } = useSession(),
    handleFetchFromGithub = async (value2) => {
      let handleUrlsResult = await handleUrls({
        urls: [value2],
      });
      return handleFile2({
        file: handleUrlsResult,
      });
    },
    handleInstallSkill = async (value2) => {
      let handleMetadataSourceUUID2Result = await handleMetadataSourceUUID2({
        metadata: value2.catalogueEntry,
        prebuiltZip: value2.repackagedBlob,
      });
      if (!handleMetadataSourceUUID2Result)
        throw Error(
          i18n._({
            id: "ruPS0I",
          }),
        );
      callback((items = []) => [...items, handleMetadataSourceUUID2Result]);
      scheduleSync();
      onInstalled?.(handleMetadataSourceUUID2Result);
    };
  return (
    <SkillsAddDialogView
      open={open}
      setOpen={setOpen}
      onFetchFromGithub={handleFetchFromGithub}
      onInstallSkill={handleInstallSkill}
      initialGithubUrl={initialGithubUrl}
      signInSessionKey={signInSessionKey}
      onSignIn={onSignIn}
    />
  );
}
export { ChatUtilitiesApi, SOURCE_GITHUB };
export { SkillArchiveUploader };
