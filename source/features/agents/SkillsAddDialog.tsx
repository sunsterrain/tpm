import { InlineErrorMessage } from "../../shared/ui/InlineErrorMessage.tsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";
import { SOURCE_GITHUB } from "./skillArchiveUploaderConstants.ts";
import {
  SkillInstallationDialog,
  SkillPreviewList,
  SkillPreview,
  SkillUrlInput,
} from "./SkillInstallationDialog.tsx";
import { useSkillImport } from "./useSkillImport.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useLingui, Trans } from "@lingui/react";
import { SkillFileUpload } from "./SkillFileUpload.tsx";

import { BlueNoticeRow } from "../../shared/ui/layout/BlueNoticeRow.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface SkillsAddDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onFetchFromGithub: (githubURL: any[] | string) => void;
  onInstallSkill: (preview: any[]) => void;
  initialGithubUrl: string | undefined;
  signInSessionKey: string | null | undefined;
  onSignIn?: (args: any[] | MouseEvent<any>) => void;
}

export function SkillsAddDialog({
  open,
  setOpen,
  onFetchFromGithub,
  onInstallSkill,
  initialGithubUrl,
  signInSessionKey,
  onSignIn,
}: SkillsAddDialogProps) {
  const { _: translate } = useLingui();
  const {
    selectedSourceID,
    selectSource,
    url,
    changeUrl,
    file,
    changeFile,
    previews,
    selectedPreviews,
    selectedNames,
    setSelectedNames,
    validating,
    installing,
    installingName,
    completedNames,
    failedName,
    message,
    needsSignIn,
    canSubmit,
    loadPreviews,
    installSelected,
  }: any = useSkillImport({
    open,
    setOpen,
    onFetchFromGithub,
    onInstallSkill,
    initialGithubUrl,
    signInSessionKey,
    onSignIn: onSignIn as any,
  });
  const tabList = [
    {
      id: SOURCE_GITHUB,
      label: translate("From GitHub URL"),
    },
    {
      id: "zip",
      label: translate("From .skill, .zip, or SKILL.md"),
    },
  ];
  const selectedTab = tabList.find((tab) => tab.id === selectedSourceID) || tabList[0];
  const hasPreviews = previews.length > 0;
  return (
    <AppDialog
      data-element-id="skills-add-dialog"
      size="xl"
      open={open}
      setOpen={() => {
        if (!installing) {
          setOpen(false);
        }
      }}
      title={translate("Add skills")}
      showCloseButton={false}
    >
      <form
        data-element-id="skills-add-source-form"
        onSubmit={loadPreviews}
        className="flex flex-col gap-5 mt-2"
        aria-label={translate("Skill source")}
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <Trans
            id="Import one or more skills from a public GitHub folder or a local .skill or .zip archive, or SKILL.md file. Skills are bundled procedural knowledge for specific tasks — see <0>agentskills.io</0> for the format."
            components={{
              0: (
                <a
                  data-element-id="skills-add-format-docs-link"
                  href="https://agentskills.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark:text-blue-400 hover:underline text-blue-600"
                />
              ),
            }}
          />
        </p>
        <TabBar
          data-element-id="skills-add-source-tab"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={(tab: any) => selectSource(tab.id)}
          disabled={validating || installing}
        />
        {selectedSourceID === SOURCE_GITHUB ? (
          <SkillUrlInput url={url} setUrl={changeUrl} disabled={validating || installing} />
        ) : (
          <SkillFileUpload file={file} setFile={changeFile} disabled={validating || installing} />
        )}
        {needsSignIn ? (
          <BlueNoticeRow
            data-element-id="skills-add-sign-in-notice"
            className="rounded-lg text-blue-700 dark:text-blue-400"
          >
            <InfoCircleIcon className="w-4 h-4 shrink-0 mt-0.5" />
            <p>
              <Trans id="Sign in to TypingMind Cloud to add skills from GitHub. Creating an account is free." />
            </p>
          </BlueNoticeRow>
        ) : null}
        {message ? <InlineErrorMessage message={message} /> : null}
        {hasPreviews ? (
          previews.length === 1 ? (
            <SkillPreview preview={previews[0]} />
          ) : (
            <SkillPreviewList
              previews={previews}
              selectedNames={selectedNames}
              setSelectedNames={setSelectedNames}
              disabled={installing}
              installingName={installingName}
              completedNames={completedNames}
              failedName={failedName}
            />
          )
        ) : null}
        <SkillInstallationDialog
          hasPreviews={hasPreviews}
          canSubmit={canSubmit}
          validating={validating}
          installing={installing}
          installCount={selectedPreviews.length}
          totalCount={previews.length}
          completedCount={completedNames.size}
          onCancel={() => setOpen(false)}
          onInstall={installSelected}
          onSignIn={needsSignIn ? onSignIn : null}
        />
      </form>
    </AppDialog>
  );
}
