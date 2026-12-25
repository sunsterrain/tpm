import { InlineErrorMessage } from "../../shared/ui/InlineErrorMessage.jsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.jsx";
import { TabBar } from "../../shared/ui/TabBar.jsx";
import { SOURCE_GITHUB } from "./skillArchiveUploaderConstants.js";
import {
  SkillInstallationDialog,
  SkillPreviewList,
  SkillPreview,
  SkillUrlInput,
} from "./SkillInstallationDialog.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { readSkillArchive } from "./readSkillArchive.js";
import { SIGN_IN_REQUIRED_CODE } from "./skillArchiveUtilitiesHelpers.js";
import { readSkillMarkdownFile } from "./SkillArchiveUtilities.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useRef, useState } from "react";
import { SkillFileUpload } from "./SkillFileUpload.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { BlueNoticeRow } from "../../shared/ui/layout/BlueNoticeRow.jsx";

export function SkillsAddDialog({
  open,
  setOpen,
  onFetchFromGithub,
  onInstallSkill,
  initialGithubUrl,
  signInSessionKey,
  onSignIn,
}) {
  const { i18n, _ } = useLingui();
  const [selectedSourceID, setSelectedSourceID] = useState(SOURCE_GITHUB);
  const [url, setUrl] = useState("");
  const [file, setFile] = useState(null);
  const [previews, setPreviews] = useState([]);
  const [selectedNames, setSelectedNames] = useState(() => new Set());
  const [validating, setValidating] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installingName, setInstallingName] = useState(null);
  const [completedNames, setCompletedNames] = useState(() => new Set());
  const [failedName, setFailedName] = useState(null);
  const [message, setMessage] = useState("");
  const [needsSignIn, setNeedsSignIn] = useState(false);
  useEffect(() => {
    if (!open) {
      setNeedsSignIn(false);
      setSelectedSourceID(SOURCE_GITHUB);
      setUrl("");
      setFile(null);
      setPreviews([]);
      setSelectedNames(new Set());
      setMessage("");
      setValidating(false);
      setInstalling(false);
      setInstallingName(null);
      setCompletedNames(new Set());
      setFailedName(null);
    }
  }, [open]);
  const resetPreviews = () => {
    setPreviews([]);
    setSelectedNames(new Set());
    setInstallingName(null);
    setCompletedNames(new Set());
    setFailedName(null);
    setMessage("");
    setNeedsSignIn(false);
  };
  const canSubmit =
    !validating && !installing && (selectedSourceID === SOURCE_GITHUB ? !!url.trim() : !!file);
  const handleSubmit = async (event, { githubUrl = url } = {}) => {
    event?.preventDefault?.();
    const isGithubSource = selectedSourceID === SOURCE_GITHUB;
    if (!validating && !installing && (isGithubSource ? !!githubUrl.trim() : !!file)) {
      setMessage("");
      setNeedsSignIn(false);
      setValidating(true);
      try {
        const previews = isGithubSource
          ? await onFetchFromGithub(githubUrl.trim())
          : file.name === "SKILL.md"
            ? [
                await readSkillMarkdownFile({
                  file,
                }),
              ]
            : await readSkillArchive({
                file,
              });
        if (!previews?.length)
          throw Error(
            _({
              id: "jNFnXk" /* No skills were found. */,
            }),
          );
        setCompletedNames(new Set());
        setFailedName(null);
        setPreviews(previews);
        setSelectedNames(
          new Set(previews.map((preview) => preview.catalogueEntry?.skill?.name).filter(Boolean)),
        );
      } catch (error) {
        setPreviews([]);
        setSelectedNames(new Set());
        if (error?.code === SIGN_IN_REQUIRED_CODE && typeof onSignIn == "function") {
          setNeedsSignIn(true);
          return;
        }
        console.error("Skill validation failed", error);
        setMessage(
          handleI18nMessage({
            i18n,
            message: error?.message,
          }) ||
            _({
              id: "k53LCJ" /* Could not read this skill. */,
            }),
        );
      } finally {
        setValidating(false);
      }
    }
  };
  const handleSubmitRef = useRef(handleSubmit);
  handleSubmitRef.current = handleSubmit;
  useEffect(() => {
    if (open && initialGithubUrl) {
      setSelectedSourceID(SOURCE_GITHUB);
      setUrl(initialGithubUrl);
      handleSubmitRef.current(null, {
        githubUrl: initialGithubUrl,
      });
    }
  }, [open, initialGithubUrl]);
  const signInSessionKeyRef = useRef(signInSessionKey);
  useEffect(() => {
    const isMissing = !!signInSessionKey && signInSessionKey !== signInSessionKeyRef.current;
    signInSessionKeyRef.current = signInSessionKey;
    if (open && needsSignIn && isMissing) {
      handleSubmitRef.current();
    }
  }, [open, needsSignIn, signInSessionKey]);
  const filteredPreviews = useMemo(
    () => previews.filter((preview) => selectedNames.has(preview.catalogueEntry?.skill?.name)),
    [previews, selectedNames],
  );
  const handleInstall = async () => {
    const matchingPreviews = filteredPreviews.filter(
      (preview) => !completedNames.has(preview.catalogueEntry?.skill?.name),
    );
    if (!matchingPreviews.length) return;
    setInstalling(true);
    setInstallingName(null);
    setFailedName(null);
    setMessage("");
    let installedCount = 0;
    try {
      for (const item of matchingPreviews) {
        const name = item.catalogueEntry?.skill?.name;
        setInstallingName(name || null);
        try {
          await onInstallSkill(item);
          installedCount += 1;
          if (name) {
            setCompletedNames(
              (previousCompletedNames) => new Set([...previousCompletedNames, name]),
            );
          }
        } catch (error) {
          console.error("Skill install failed", error);
          if (name) {
            setFailedName(name);
          }
          const title =
            item.catalogueEntry?.title ||
            name ||
            _({
              id: "xFUrXM" /* this skill */,
            });
          const baseMessage =
            handleI18nMessage({
              i18n,
              message: error?.message,
            }) ||
            _({
              id: "ruPS0I" /* Failed to install. Please try again. */,
            });
          setMessage(
            installedCount > 0
              ? _({
                  id: "927RVk" /* Installed {installedCount} of {0} skill(s). Failed on "{failedTitle}": {baseMessage} */,
                  values: {
                    installedCount,
                    0: filteredPreviews.length,
                    failedTitle: title,
                    baseMessage,
                  },
                })
              : baseMessage,
          );
          return;
        }
      }
      toast.success(
        installedCount === 1
          ? _({
              id: "eoMfA7" /* Skill installed. */,
            })
          : _({
              id: "ijWJPx" /* {installedCount} skills installed. */,
              values: {
                installedCount,
              },
            }),
      );
      setOpen(false);
    } finally {
      setInstallingName(null);
      setInstalling(false);
    }
  };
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
  const found = tabList.find((tab) => tab.id === selectedSourceID) || tabList[0];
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
        onSubmit={handleSubmit}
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
          selectedTab={found}
          setSelectedTab={(selectedTab) => {
            setSelectedSourceID(selectedTab.id);
            resetPreviews();
          }}
          disabled={validating || installing}
        />
        {selectedSourceID === SOURCE_GITHUB ? (
          <SkillUrlInput
            url={url}
            setUrl={(url) => {
              setUrl(url);
              resetPreviews();
            }}
            disabled={validating || installing}
          />
        ) : (
          <SkillFileUpload
            file={file}
            setFile={(file) => {
              setFile(file);
              resetPreviews();
            }}
            disabled={validating || installing}
          />
        )}
        {needsSignIn ? (
          <BlueNoticeRow
            data-element-id="skills-add-sign-in-notice"
            rounded="lg"
            extraClassName="text-blue-700 dark:text-blue-400"
          >
            <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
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
          installCount={filteredPreviews.length}
          totalCount={previews.length}
          completedCount={completedNames.size}
          onCancel={() => setOpen(false)}
          onInstall={handleInstall}
          onSignIn={needsSignIn ? onSignIn : null}
        />
      </Column>
    </AppDialog>
  );
}
