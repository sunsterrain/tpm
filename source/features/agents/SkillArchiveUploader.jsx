import { i18n } from "@lingui/core";
import { readSkillArchive } from "./readSkillArchive.ts";
import { fetchSkillsFromGithub } from "./fetchSkillsFromGithub.ts";
import { installSkill } from "./installSkill.ts";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.ts";
import { useSession } from "../../services/sync/Session.ts";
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
    const installedSkill = await installSkill({
      metadata: preview.catalogueEntry,
      prebuiltZip: preview.repackagedBlob,
    });
    if (!installedSkill)
      throw Error(
        i18n._({
          id: "ruPS0I" /* Failed to install. Please try again. */,
        }),
      );
    setInstalledPlugins((previousInstalledPlugins = []) => [
      ...previousInstalledPlugins,
      installedSkill,
    ]);
    scheduleSync();
    onInstalled?.(installedSkill);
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
