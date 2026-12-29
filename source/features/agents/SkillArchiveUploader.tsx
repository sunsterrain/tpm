import { i18n } from "@lingui/core";
import { readSkillArchive } from "./readSkillArchive.ts";
import { fetchSkillsFromGithub } from "./fetchSkillsFromGithub.ts";
import { installSkill } from "./installSkill.ts";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.ts";
import { useSession } from "../../services/sync/Session.ts";
import { SkillsAddDialog } from "./SkillsAddDialog.tsx";
import type { createSkillPlugin } from "./createSkillPlugin.ts";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface SkillArchiveUploaderProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onInstalled?: (event: ReturnType<typeof createSkillPlugin>) => void;
  initialGithubUrl?: string;
  signInSessionKey?: string | null;
  onSignIn?: (args: any[] | MouseEvent<any>) => void;
}

export function SkillArchiveUploader({
  open,
  setOpen,
  onInstalled,
  initialGithubUrl,
  signInSessionKey,
  onSignIn,
}: SkillArchiveUploaderProps) {
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const { scheduleSync } = useSession();
  const handleFetchFromGithub = async (githubURL: string | any[]) => {
    const urls = await fetchSkillsFromGithub({
      urls: [githubURL] as any,
    });
    return readSkillArchive({
      file: urls,
    });
  };
  const handleInstallSkill = async (preview: any) => {
    const installedSkill = await (installSkill as any)({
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
