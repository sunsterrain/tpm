import { InlineErrorMessage } from "../../ui/InlineErrorMessage.jsx";
import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { SOURCE_GITHUB } from "../SkillArchiveUploader.jsx";
import { SkillInstallationDialog } from "../SkillInstallationDialog.jsx";
import { SkillPreviewList } from "../SkillInstallationDialog.jsx";
import { SkillPreview } from "../SkillInstallationDialog.jsx";
import { SkillUrlInput } from "../SkillInstallationDialog.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.jsx";
import { SIGN_IN_REQUIRED_CODE } from "../SkillArchiveUtilities.jsx";
import { handleFile, handleFile2 } from "../SkillArchiveUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { SkillsZipFileInputView } from "./SkillsZipFileInputView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function SkillsAddDialogView({
  open,
  setOpen,
  onFetchFromGithub,
  onInstallSkill,
  initialGithubUrl,
  signInSessionKey,
  onSignIn,
}) {
  let { i18n, _: _ } = useLingui(),
    [state, setState] = React.useState(SOURCE_GITHUB),
    [url, setUrl] = React.useState(""),
    [file, setFile] = React.useState(null),
    [previews, setPreviews] = React.useState([]),
    [selectedNames, setSelectedNames] = React.useState(() => new Set()),
    [validating, setValidating] = React.useState(false),
    [installing, setInstalling] = React.useState(false),
    [installingName, setInstallingName] = React.useState(null),
    [completedNames, setCompletedNames] = React.useState(() => new Set()),
    [failedName, setFailedName] = React.useState(null),
    [message, setMessage] = React.useState(""),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    if (!open) {
      setFlag(false);
      setState(SOURCE_GITHUB);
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
  let callback = () => {
      setPreviews([]);
      setSelectedNames(new Set());
      setInstallingName(null);
      setCompletedNames(new Set());
      setFailedName(null);
      setMessage("");
      setFlag(false);
    },
    canSubmit =
      !validating &&
      !installing &&
      (state === SOURCE_GITHUB ? !!url.trim() : !!file),
    handleSubmit = async (value, { githubUrl = url } = {}) => {
      value?.preventDefault?.();
      let matches = state === SOURCE_GITHUB;
      if (
        !validating &&
        !installing &&
        (matches ? !!githubUrl.trim() : !!file)
      ) {
        setMessage("");
        setFlag(false);
        setValidating(true);
        try {
          let previews2 = matches
            ? await onFetchFromGithub(githubUrl.trim())
            : file.name === "SKILL.md"
              ? [
                  await handleFile({
                    file,
                  }),
                ]
              : await handleFile2({
                  file,
                });
          if (!previews2?.length)
            throw Error(
              _({
                id: "jNFnXk",
              }),
            );
          setCompletedNames(new Set());
          setFailedName(null);
          setPreviews(previews2);
          setSelectedNames(
            new Set(
              previews2
                .map((item) => item.catalogueEntry?.skill?.name)
                .filter(Boolean),
            ),
          );
        } catch (error) {
          setPreviews([]);
          setSelectedNames(new Set());
          if (
            error?.code === SIGN_IN_REQUIRED_CODE &&
            typeof onSignIn == "function"
          )
            return void setFlag(true);
          console.error("Skill validation failed", error);
          setMessage(
            handleI18nMessage({
              i18n,
              message: error?.message,
            }) ||
              _({
                id: "k53LCJ",
              }),
          );
        } finally {
          setValidating(false);
        }
      }
    },
    ref = React.useRef(handleSubmit);
  ref.current = handleSubmit;
  React.useEffect(() => {
    if (open && initialGithubUrl) {
      setState(SOURCE_GITHUB);
      setUrl(initialGithubUrl);
      ref.current(null, {
        githubUrl: initialGithubUrl,
      });
    }
  }, [open, initialGithubUrl]);
  let ref2 = React.useRef(signInSessionKey);
  React.useEffect(() => {
    let isMissing = !!signInSessionKey && signInSessionKey !== ref2.current;
    ref2.current = signInSessionKey;
    open && flag && isMissing && ref.current();
  }, [open, flag, signInSessionKey]);
  let items = React.useMemo(
      () =>
        previews.filter((preview) =>
          selectedNames.has(preview.catalogueEntry?.skill?.name),
        ),
      [previews, selectedNames],
    ),
    handleInstall = async () => {
      let filtered = items.filter(
        (item) => !completedNames.has(item.catalogueEntry?.skill?.name),
      );
      if (!filtered.length) return;
      setInstalling(true);
      setInstallingName(null);
      setFailedName(null);
      setMessage("");
      let number = 0;
      try {
        for (let item of filtered) {
          let name = item.catalogueEntry?.skill?.name;
          setInstallingName(name || null);
          try {
            await onInstallSkill(item);
            number += 1;
            name &&
              setCompletedNames(
                (previousCompletedNames) =>
                  new Set([...previousCompletedNames, name]),
              );
          } catch (error) {
            console.error("Skill install failed", error);
            name && setFailedName(name);
            let title =
                item.catalogueEntry?.title ||
                name ||
                _({
                  id: "xFUrXM",
                }),
              handleI18nMessageResult =
                handleI18nMessage({
                  i18n,
                  message: error?.message,
                }) ||
                _({
                  id: "ruPS0I",
                });
            setMessage(
              number > 0
                ? _({
                    id: "927RVk",
                    values: {
                      installedCount: number,
                      0: items.length,
                      failedTitle: title,
                      baseMessage: handleI18nMessageResult,
                    },
                  })
                : handleI18nMessageResult,
            );
            return;
          }
        }
        toast.success(
          number === 1
            ? _({
                id: "eoMfA7",
              })
            : _({
                id: "ijWJPx",
                values: {
                  installedCount: number,
                },
              }),
        );
        setOpen(false);
      } finally {
        setInstallingName(null);
        setInstalling(false);
      }
    },
    tabList = [
      {
        id: SOURCE_GITHUB,
        label: _({
          id: "n2u5gi",
        }),
      },
      {
        id: "zip",
        label: _({
          id: "mAfZit",
        }),
      },
    ],
    found = tabList.find((item) => item.id === state) || tabList[0],
    hasPreviews = previews.length > 0;
  return (
    <AppDialog
      data-element-id="skills-add-dialog"
      wide2={true}
      open={open}
      setOpen={() => {
        installing || setOpen(false);
      }}
      title={_({
        id: "StFqiS",
      })}
      showCloseButton={false}
    >
      <Stack
        as="form"
        data-element-id="skills-add-source-form"
        onSubmit={handleSubmit}
        layout="column"
        gap="5"
        mt="2"
        aria-label={_({
          id: "7sJZG3",
        })}
      >
        <Text as="p" scale="sm" tone="body">
          <Trans
            id="F_LM96"
            components={{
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
        </Text>
        <TabBar
          data-element-id="skills-add-source-tab"
          tabList={tabList}
          selectedTab={found}
          setSelectedTab={(value) => {
            setState(value.id);
            callback();
          }}
          disabled={validating || installing}
        />
        {state === SOURCE_GITHUB ? (
          <SkillUrlInput
            url={url}
            setUrl={(url2) => {
              setUrl(url2);
              callback();
            }}
            disabled={validating || installing}
          />
        ) : (
          <SkillsZipFileInputView
            file={file}
            setFile={(file2) => {
              setFile(file2);
              callback();
            }}
            disabled={validating || installing}
          />
        )}
        {flag ? (
          <Stack
            data-element-id="skills-add-sign-in-notice"
            layout="row"
            align="start"
            gap="2"
            rounded="lg"
            className="bg-blue-50 dark:bg-blue-500/10"
            px="3"
            py="2"
            textSize="sm"
            extraClassName="text-blue-700 dark:text-blue-400"
          >
            <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <Trans id="EMlHLP" />
            </p>
          </Stack>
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
          installCount={items.length}
          totalCount={previews.length}
          completedCount={completedNames.size}
          onCancel={() => setOpen(false)}
          onInstall={handleInstall}
          onSignIn={flag ? onSignIn : null}
        />
      </Stack>
    </AppDialog>
  );
}
