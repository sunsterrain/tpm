import { i18n } from "@lingui/core";
import "@lingui/react";
import "react-hot-toast";
import "../ui/InlineErrorMessage.jsx";
import "./SkillInstallationDialog.jsx";
import "../Dialog.jsx";
import "../icons/ShareIcon.jsx";
import "../icons/CloseIcon.jsx";
import "../ChatUtilities.jsx";
import "../ui/TabBar.jsx";
import {
  handleFile2,
  handleUrls,
  handleMetadataSourceUUID2,
} from "./SkillArchiveUtilities.jsx";
import "../i18n/ApiErrorTranslations.jsx";
import "../icons/InfoCircleIcon.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import { useSession } from "../Session.jsx";
import "./SkillArchiveUploaderParts/SkillsZipFileInput.jsx";
const SOURCE_GITHUB = "github";
import { SkillsAddDialog } from "./SkillArchiveUploaderParts/SkillsAddDialog.jsx";
function SkillArchiveUploader({
  open,
  setOpen,
  onInstalled,
  initialGithubUrl,
  signInSessionKey,
  onSignIn,
}) {
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const { scheduleSync } = useSession();
  const handleFetchFromGithub = async (githubURL) => {
    const handleUrlsResult = await handleUrls({
      urls: [githubURL],
    });
    return handleFile2({
      file: handleUrlsResult,
    });
  };
  const handleInstallSkill = async (preview) => {
    const handleMetadataSourceUUID2Result = await handleMetadataSourceUUID2({
      metadata: preview.catalogueEntry,
      prebuiltZip: preview.repackagedBlob,
    });
    if (!handleMetadataSourceUUID2Result)
      throw Error(
        i18n._({
          id: "ruPS0I" /* Failed to install. Please try again. */,
        }),
      );
    setInstalledPlugins((previousInstalledPlugins = []) => [
      ...previousInstalledPlugins,
      handleMetadataSourceUUID2Result,
    ]);
    scheduleSync();
    onInstalled?.(handleMetadataSourceUUID2Result);
  };
  return (
    <SkillsAddDialog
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
export { SOURCE_GITHUB };
export { SkillArchiveUploader };
