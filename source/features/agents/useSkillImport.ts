import { SOURCE_GITHUB } from "./skillArchiveUploaderConstants.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { readSkillArchive } from "./readSkillArchive.ts";
import { SIGN_IN_REQUIRED_CODE } from "./skillArchiveUtilitiesHelpers.ts";
import { readSkillMarkdownFile } from "./SkillArchiveUtilities.ts";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SetStateAction, Dispatch } from "react";

/** Loads skills from GitHub or a file, lets the user pick some, and installs them one by one. */
export function useSkillImport({
  open,
  setOpen,
  onFetchFromGithub,
  onInstallSkill,
  initialGithubUrl,
  signInSessionKey,
  onSignIn,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onFetchFromGithub: (githubURL: string | any[]) => void;
  onInstallSkill: (preview: any[]) => void;
  initialGithubUrl: string | undefined;
  signInSessionKey: string | null | undefined;
  onSignIn: () => void;
}) {
  const { i18n, _ } = useLingui();
  const [selectedSourceID, setSelectedSourceID] = useState(SOURCE_GITHUB);
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<any>(null);
  const [previews, setPreviews] = useState<any[]>([]);
  const [selectedNames, setSelectedNames] = useState(() => new Set<any>());
  const [validating, setValidating] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installingName, setInstallingName] = useState<string | null>(null);
  const [completedNames, setCompletedNames] = useState(() => new Set<any>());
  const [failedName, setFailedName] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [needsSignIn, setNeedsSignIn] = useState(false);
  useEffect(() => {
    if (!open) {
      setNeedsSignIn(false);
      setSelectedSourceID(SOURCE_GITHUB);
      setUrl("");
      setFile(null);
      setPreviews([]);
      setSelectedNames(new Set<any>());
      setMessage("");
      setValidating(false);
      setInstalling(false);
      setInstallingName(null);
      setCompletedNames(new Set<any>());
      setFailedName(null);
    }
  }, [open]);
  const resetPreviews = () => {
    setPreviews([]);
    setSelectedNames(new Set<any>());
    setInstallingName(null);
    setCompletedNames(new Set<any>());
    setFailedName(null);
    setMessage("");
    setNeedsSignIn(false);
  };
  const canSubmit =
    !validating && !installing && (selectedSourceID === SOURCE_GITHUB ? !!url.trim() : !!file);
  const loadPreviews = async (event?: any, { githubUrl = url }: { githubUrl?: string } = {}) => {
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
        setCompletedNames(new Set<any>());
        setFailedName(null);
        setPreviews(previews);
        setSelectedNames(
          new Set(previews.map((preview) => preview.catalogueEntry?.skill?.name).filter(Boolean)),
        );
      } catch (error: any) {
        setPreviews([]);
        setSelectedNames(new Set<any>());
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
  const loadPreviewsRef = useRef(loadPreviews);
  loadPreviewsRef.current = loadPreviews;
  useEffect(() => {
    if (open && initialGithubUrl) {
      setSelectedSourceID(SOURCE_GITHUB);
      setUrl(initialGithubUrl);
      loadPreviewsRef.current(null, {
        githubUrl: initialGithubUrl,
      });
    }
  }, [open, initialGithubUrl]);
  const signInSessionKeyRef = useRef(signInSessionKey);
  useEffect(() => {
    const hasSignedIn = !!signInSessionKey && signInSessionKey !== signInSessionKeyRef.current;
    signInSessionKeyRef.current = signInSessionKey;
    if (open && needsSignIn && hasSignedIn) {
      loadPreviewsRef.current();
    }
  }, [open, needsSignIn, signInSessionKey]);
  const selectedPreviews = useMemo(
    () => previews.filter((preview) => selectedNames.has(preview.catalogueEntry?.skill?.name)),
    [previews, selectedNames],
  );
  const installSelected = async () => {
    const remainingPreviews = selectedPreviews.filter(
      (preview) => !completedNames.has(preview.catalogueEntry?.skill?.name),
    );
    if (!remainingPreviews.length) return;
    setInstalling(true);
    setInstallingName(null);
    setFailedName(null);
    setMessage("");
    let installedCount = 0;
    try {
      for (const item of remainingPreviews) {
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
        } catch (error: any) {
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
                    0: selectedPreviews.length,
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
  return {
    selectedSourceID,
    selectSource: (sourceID: SetStateAction<string>) => {
      setSelectedSourceID(sourceID);
      resetPreviews();
    },
    url,
    changeUrl: (url: string) => {
      setUrl(url);
      resetPreviews();
    },
    file,
    changeFile: (file: File) => {
      setFile(file);
      resetPreviews();
    },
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
  };
}
