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
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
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
  const { _ } = useLingui();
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
      label: _({
        id: "n2u5gi" /* From GitHub URL */,
      }),
    },
    {
      id: "zip",
      label: _({
        id: "mAfZit" /* From .skill, .zip, or SKILL.md */,
      }),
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
      title={_({
        id: "StFqiS" /* Add skills */,
      })}
      showCloseButton={false}
    >
      <Column
        as="form"
        data-element-id="skills-add-source-form"
        onSubmit={loadPreviews}
        gap="5"
        mt="2"
        aria-label={_({
          id: "7sJZG3" /* Skill source */,
        })}
      >
        <Paragraph scale="sm" tone="body">
          <Trans
            id="F_LM96"
            /* Import one or more skills from a public GitHub folder or a local .skill or .zip archive, o... */ components={{
              0: (
                <TextLink
                  data-element-id="skills-add-format-docs-link"
                  href="https://agentskills.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="linkSoft"
                />
              ),
            }}
          />
        </Paragraph>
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
            rounded="lg"
            extraClassName="text-blue-700 dark:text-blue-400"
          >
            <InfoCircleIcon size="4" noShrink mt="0.5" />
            <p>
              <Trans
                id="EMlHLP" /* Sign in to TypingMind Cloud to add skills from GitHub. Creating an account is free. */
              />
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
      </Column>
    </AppDialog>
  );
}
