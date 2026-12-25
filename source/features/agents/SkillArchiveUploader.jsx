import { i18n } from "@lingui/core";
import { readSkillArchive } from "./readSkillArchive.js";
import { fetchSkillsFromGithub } from "./fetchSkillsFromGithub.js";
import { installSkill } from "./installSkill.js";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.js";
import { useSession } from "../../services/sync/Session.js";
import { SkillsAddDialog } from "./SkillsAddDialog.jsx";

export function SkillArchiveUploader({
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
    const urls = await fetchSkillsFromGithub({
      urls: [githubURL],
    });
    return readSkillArchive({
      file: urls,
    });
  };
  const handleInstallSkill = async (preview) => {
    const metadataSourceUUID = await installSkill({
      metadata: preview.catalogueEntry,
      prebuiltZip: preview.repackagedBlob,
    });
    if (!metadataSourceUUID)
      throw Error(
        i18n._({
          id: "ruPS0I" /* Failed to install. Please try again. */,
        }),
      );
    setInstalledPlugins((previousInstalledPlugins = []) => [
      ...previousInstalledPlugins,
      metadataSourceUUID,
    ]);
    scheduleSync();
    onInstalled?.(metadataSourceUUID);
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
