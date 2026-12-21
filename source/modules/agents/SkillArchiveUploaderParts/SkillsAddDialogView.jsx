import { InlineErrorMessage } from "../../ui/InlineErrorMessage.jsx";
import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { LinguiReact, w, SkillArchiveUtilitiesSection3, SkillArchiveUtilitiesSection2, ApiErrorTranslationsApi, ReactHotToast, DialogApi, TabBarApi, SkillInstallationDialogSection5, InfoCircleIconApi, InlineErrorMessageApi, SkillInstallationDialogSection3, SkillInstallationDialogSection2, SkillInstallationDialogApi } from "../SkillArchiveUploader.jsx";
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
    } = (0, LinguiReact.z)(),
    [C, O] = (0, React.useState)(w),
    [I, P] = (0, React.useState)(""),
    [file, setFile] = (0, React.useState)(null),
    [previews, setPreviews] = (0, React.useState)([]),
    [selectedNames, setSelectedNames] = (0, React.useState)(() => new Set()),
    [validating, setValidating] = (0, React.useState)(false),
    [installing, setInstalling] = (0, React.useState)(false),
    [installingName, setInstallingName] = (0, React.useState)(null),
    [completedNames, setCompletedNames] = (0, React.useState)(() => new Set()),
    [failedName, setFailedName] = (0, React.useState)(null),
    [message, setMessage] = (0, React.useState)(""),
    [J, X] = (0, React.useState)(false);
  (0, React.useEffect)(() => {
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
          let e = s ? await onFetchFromGithub(githubUrl.trim()) : "SKILL.md" === file.name ? [await (0, SkillArchiveUtilitiesSection3.S)({
            file
          })] : await (0, SkillArchiveUtilitiesSection3.x)({
            file
          });
          if (!e?.length) throw Error(S({
            id: "jNFnXk"
          }));
          setCompletedNames(new Set()), setFailedName(null), setPreviews(e), setSelectedNames(new Set(e.map(e => e.catalogueEntry?.skill?.name).filter(Boolean)));
        } catch (error) {
          if (setPreviews([]), setSelectedNames(new Set()), error?.code === SkillArchiveUtilitiesSection2.h && "function" == typeof onSignIn) return void X(true);
          console.error("Skill validation failed", error), setMessage((0, ApiErrorTranslationsApi.f)({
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
    ee = (0, React.useRef)(Q);
  ee.current = Q, (0, React.useEffect)(() => {
    open && initialGithubUrl && (O(w), P(initialGithubUrl), ee.current(null, {
      githubUrl: initialGithubUrl
    }));
  }, [open, initialGithubUrl]);
  let et = (0, React.useRef)(signInSessionKey);
  (0, React.useEffect)(() => {
    let t = !!signInSessionKey && signInSessionKey !== et.current;
    et.current = signInSessionKey, open && J && t && ee.current();
  }, [open, J, signInSessionKey]);
  let es = (0, React.useMemo)(() => previews.filter(e => selectedNames.has(e.catalogueEntry?.skill?.name)), [previews, selectedNames]),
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
              r = (0, ApiErrorTranslationsApi.f)({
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
        ReactHotToast.U.success(1 === t ? S({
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
  return <DialogApi.f data-element-id={"skills-add-dialog"} wide2={true} open={open} setOpen={() => {
    installing || setOpen(false);
  }} title={S({
    id: "StFqiS"
  })} showCloseButton={false}>
      {<form data-element-id={"skills-add-source-form"} onSubmit={Q} className={"flex flex-col gap-5 mt-2"} aria-label={S({
      id: "7sJZG3"
    })}>
          {[<p className={"text-sm text-slate-600 dark:text-slate-400"}>
              {<LinguiReact.O id={"F_LM96"} components={{
          0: <a data-element-id={"skills-add-format-docs-link"} href={"https://agentskills.io"} target={"_blank"} rel={"noopener noreferrer"} className={"text-blue-600 dark:text-blue-400 hover:underline"} />
        }} />}
            </p>, <TabBar data-element-id={"skills-add-source-tab"} tabList={er} selectedTab={en} setSelectedTab={e => {
        O(e.id), Y();
      }} disabled={validating || installing} />, C === w ? <SkillInstallationDialogSection5.f url={I} setUrl={e => {
        P(e), Y();
      }} disabled={validating || installing} /> : <SkillsZipFileInputView file={file} setFile={e => {
        setFile(e), Y();
      }} disabled={validating || installing} />, J ? <div data-element-id={"skills-add-sign-in-notice"} className={"flex items-start gap-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 px-3 py-2 text-sm text-blue-700 dark:text-blue-400"}>
                {[<InfoCircleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <p>{<LinguiReact.O id={"EMlHLP"} />}</p>]}
              </div> : null, message ? <InlineErrorMessage message={message} /> : null, ei ? 1 === previews.length ? <SkillInstallationDialogSection3.f preview={previews[0]} /> : <SkillInstallationDialogSection2.f previews={previews} selectedNames={selectedNames} setSelectedNames={setSelectedNames} disabled={installing} installingName={installingName} completedNames={completedNames} failedName={failedName} /> : null, <SkillInstallationDialogApi.f hasPreviews={ei} canSubmit={Z} validating={validating} installing={installing} installCount={es.length} totalCount={previews.length} completedCount={completedNames.size} onCancel={() => setOpen(false)} onInstall={ea} onSignIn={J ? onSignIn : null} />]}
        </form>}
    </DialogApi.f>;
}
