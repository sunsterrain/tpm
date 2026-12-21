import { InlineErrorMessage } from "../../ui/InlineErrorMessage.jsx";
import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { w } from "../SkillArchiveUploader.jsx";
import { SkillInstallationDialog_f } from "../SkillInstallationDialog.jsx";
import { SkillInstallationDialog_f4 } from "../SkillInstallationDialog.jsx";
import { SkillInstallationDialog_f3 } from "../SkillInstallationDialog.jsx";
import { SkillInstallationDialog_f2 } from "../SkillInstallationDialog.jsx";
import { Dialog_f } from "../../Dialog.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.jsx";
import { h as SkillArchiveUtilities_h } from "../SkillArchiveUtilities.jsx";
import { handleFile, handleFile2 } from "../SkillArchiveUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { SkillsZipFileInputView } from "./SkillsZipFileInputView.jsx";
export function SkillsAddDialogView({
  open,
  setOpen,
  onFetchFromGithub,
  onInstallSkill,
  initialGithubUrl,
  signInSessionKey,
  onSignIn
}) {
  let {
      i18n,
      _: S
    } = useLingui(),
    [C, O] = React.useState(w),
    [I, P] = React.useState(""),
    [file, setFile] = React.useState(null),
    [previews, setPreviews] = React.useState([]),
    [selectedNames, setSelectedNames] = React.useState(() => new Set()),
    [validating, setValidating] = React.useState(false),
    [installing, setInstalling] = React.useState(false),
    [installingName, setInstallingName] = React.useState(null),
    [completedNames, setCompletedNames] = React.useState(() => new Set()),
    [failedName, setFailedName] = React.useState(null),
    [message, setMessage] = React.useState(""),
    [J, X] = React.useState(false);
  React.useEffect(() => {
    open || (X(false), O(w), P(""), setFile(null), setPreviews([]), setSelectedNames(new Set()), setMessage(""), setValidating(false), setInstalling(false), setInstallingName(null), setCompletedNames(new Set()), setFailedName(null));
  }, [open]);
  let Y = () => {
      setPreviews([]), setSelectedNames(new Set()), setInstallingName(null), setCompletedNames(new Set()), setFailedName(null), setMessage(""), X(false);
    },
    Z = !validating && !installing && (C === w ? !!I.trim() : !!file),
    Q = async (e, {
      githubUrl = I
    } = {}) => {
      e?.preventDefault?.();
      let s = C === w;
      if (!validating && !installing && (s ? !!githubUrl.trim() : !!file)) {
        setMessage(""), X(false), setValidating(true);
        try {
          let e = s ? await onFetchFromGithub(githubUrl.trim()) : "SKILL.md" === file.name ? [await handleFile({
            file
          })] : await handleFile2({
            file
          });
          if (!e?.length) throw Error(S({
            id: "jNFnXk"
          }));
          setCompletedNames(new Set()), setFailedName(null), setPreviews(e), setSelectedNames(new Set(e.map(e => e.catalogueEntry?.skill?.name).filter(Boolean)));
        } catch (error) {
          if (setPreviews([]), setSelectedNames(new Set()), error?.code === SkillArchiveUtilities_h && "function" == typeof onSignIn) return void X(true);
          console.error("Skill validation failed", error), setMessage(handleI18nMessage({
            i18n,
            message: error?.message
          }) || S({
            id: "k53LCJ"
          }));
        } finally {
          setValidating(false);
        }
      }
    },
    ee = React.useRef(Q);
  ee.current = Q, React.useEffect(() => {
    open && initialGithubUrl && (O(w), P(initialGithubUrl), ee.current(null, {
      githubUrl: initialGithubUrl
    }));
  }, [open, initialGithubUrl]);
  let et = React.useRef(signInSessionKey);
  React.useEffect(() => {
    let t = !!signInSessionKey && signInSessionKey !== et.current;
    et.current = signInSessionKey, open && J && t && ee.current();
  }, [open, J, signInSessionKey]);
  let es = React.useMemo(() => previews.filter(e => selectedNames.has(e.catalogueEntry?.skill?.name)), [previews, selectedNames]),
    ea = async () => {
      let e = es.filter(e => !completedNames.has(e.catalogueEntry?.skill?.name));
      if (!e.length) return;
      setInstalling(true), setInstallingName(null), setFailedName(null), setMessage("");
      let t = 0;
      try {
        for (let s of e) {
          let e = s.catalogueEntry?.skill?.name;
          setInstallingName(e || null);
          try {
            await onInstallSkill(s), t += 1, e && setCompletedNames(t => new Set([...t, e]));
          } catch (error) {
            console.error("Skill install failed", error), e && setFailedName(e);
            let a = s.catalogueEntry?.title || e || S({
                id: "xFUrXM"
              }),
              r = handleI18nMessage({
                i18n,
                message: error?.message
              }) || S({
                id: "ruPS0I"
              });
            setMessage(t > 0 ? S({
              id: "927RVk",
              values: {
                installedCount: t,
                0: es.length,
                failedTitle: a,
                baseMessage: r
              }
            }) : r);
            return;
          }
        }
        toast.success(1 === t ? S({
          id: "eoMfA7"
        }) : S({
          id: "ijWJPx",
          values: {
            installedCount: t
          }
        })), setOpen(false);
      } finally {
        setInstallingName(null), setInstalling(false);
      }
    },
    er = [{
      id: w,
      label: S({
        id: "n2u5gi"
      })
    }, {
      id: "zip",
      label: S({
        id: "mAfZit"
      })
    }],
    en = er.find(e => e.id === C) || er[0],
    ei = previews.length > 0;
  return <Dialog_f data-element-id={"skills-add-dialog"} wide2={true} open={open} setOpen={() => {
    installing || setOpen(false);
  }} title={S({
    id: "StFqiS"
  })} showCloseButton={false}>
      {<form data-element-id={"skills-add-source-form"} onSubmit={Q} className={"flex flex-col gap-5 mt-2"} aria-label={S({
      id: "7sJZG3"
    })}>
          {[<p className={"text-sm text-slate-600 dark:text-slate-400"}>
              {<Trans id={"F_LM96"} components={{
          0: <a data-element-id={"skills-add-format-docs-link"} href={"https://agentskills.io"} target={"_blank"} rel={"noopener noreferrer"} className={"text-blue-600 dark:text-blue-400 hover:underline"} />
        }} />}
            </p>, <TabBar data-element-id={"skills-add-source-tab"} tabList={er} selectedTab={en} setSelectedTab={e => {
        O(e.id), Y();
      }} disabled={validating || installing} />, C === w ? <SkillInstallationDialog_f2 url={I} setUrl={e => {
        P(e), Y();
      }} disabled={validating || installing} /> : <SkillsZipFileInputView file={file} setFile={e => {
        setFile(e), Y();
      }} disabled={validating || installing} />, J ? <div data-element-id={"skills-add-sign-in-notice"} className={"flex items-start gap-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 px-3 py-2 text-sm text-blue-700 dark:text-blue-400"}>
                {[<InfoCircleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <p>{<Trans id={"EMlHLP"} />}</p>]}
              </div> : null, message ? <InlineErrorMessage message={message} /> : null, ei ? 1 === previews.length ? <SkillInstallationDialog_f3 preview={previews[0]} /> : <SkillInstallationDialog_f4 previews={previews} selectedNames={selectedNames} setSelectedNames={setSelectedNames} disabled={installing} installingName={installingName} completedNames={completedNames} failedName={failedName} /> : null, <SkillInstallationDialog_f hasPreviews={ei} canSubmit={Z} validating={validating} installing={installing} installCount={es.length} totalCount={previews.length} completedCount={completedNames.size} onCancel={() => setOpen(false)} onInstall={ea} onSignIn={J ? onSignIn : null} />]}
        </form>}
    </Dialog_f>;
}
