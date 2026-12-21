import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { ChatStorageSection13 as ChatStorageSection13Import } from "../ChatStorage.jsx";
import { StyledTextInputApi as StyledTextInputApiImport } from "../ui/StyledTextInput.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ReactIconsLargeSolidPackApi as ReactIconsLargeSolidPackApiImport } from "../icons/ReactIconsLargeSolidPack.jsx";
import { SidebarIconButtonApi as SidebarIconButtonApiImport } from "../ui/SidebarIconButton.jsx";
import { SparkleHexagonIconApi as SparkleHexagonIconApiImport } from "../icons/SparkleHexagonIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { LabeledCheckboxApi as LabeledCheckboxApiImport } from "../ui/LabeledCheckbox.jsx";
import { AlertCircleIconApi as AlertCircleIconApiImport } from "../icons/AlertCircleIcon.jsx";
let SkillInstallationDialogApi;
let SkillInstallationDialogSection5;
let SkillInstallationDialogSection4;
let SkillInstallationDialogSection3;
let SkillInstallationDialogSection2;
let SkillInstallationDialogSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var ChatStorageSection13 = ChatStorageSection13Import;
SkillInstallationDialogApi = {
  f: function ({
    hasPreviews,
    canSubmit,
    validating,
    installing,
    installCount,
    totalCount,
    completedCount,
    onCancel,
    onInstall,
    onSignIn
  }) {
    let f = totalCount > 1,
      h = Math.min((completedCount || 0) + 1, installCount);
    return <div className={"flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-4 border-t border-slate-200 dark:border-white/10"}>
        {[<ThemedButton data-element-id={"add-skill-cancel-button"} type={"button"} theme={"transparent"} onClick={onCancel} disabled={installing}>
            {<LinguiReact.O id={"dEgA5A"} />}
          </ThemedButton>, onSignIn ? <ThemedButton data-element-id={"add-skill-sign-in-button"} type={"button"} theme={"blue"} onClick={onSignIn}>
              {<span className={"whitespace-nowrap"}>
                  {<LinguiReact.O id={"5lWFkC"} />}
                </span>}
            </ThemedButton> : hasPreviews ? <ThemedButton data-element-id={"add-skill-install-button"} type={"button"} theme={"green"} onClick={onInstall} disabled={installing || 0 === installCount}>
              {[installing ? <LoadingSpinner className={"text-white"} /> : <ChatStorageSection13.f className={"w-4 h-4 shrink-0"} />, <span className={"whitespace-nowrap"}>
                  {installing ? f ? <LinguiReact.O id={"3yMqUG"} values={{
            installCurrent: h,
            installCount
          }} /> : <LinguiReact.O id={"ETSnTt"} /> : f ? <LinguiReact.O id={"nGrYXR"} values={{
            installCount
          }} /> : <LinguiReact.O id={"3qDsdf"} />}
                </span>]}
            </ThemedButton> : <ThemedButton data-element-id={"add-skill-continue-button"} type={"submit"} theme={"blue"} disabled={!canSubmit}>
              {[validating ? <LoadingSpinner className={"text-white"} /> : null, <span className={"whitespace-nowrap"}>
                  {<LinguiReact.O id={"xGVfLh"} />}
                </span>]}
            </ThemedButton>]}
      </div>;
  }
};
var StyledTextInputApi = StyledTextInputApiImport;
function SkillInstallationDialogView({
  children
}) {
  return <span className={"inline-flex items-center text-xs px-2 py-0.5 rounded-full bg-white dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10"}>
      {children}
    </span>;
}
SkillInstallationDialogSection5 = {
  f: function ({
    url,
    setUrl,
    disabled
  }) {
    let {
      _: n
    } = (0, LinguiReact.z)();
    return <div className={"flex flex-col gap-1.5"}>
        {[<label htmlFor={"add-skill-github-url"} className={"text-sm font-medium text-slate-800 dark:text-slate-200"}>
            {<LinguiReact.O id={"tVCa6I"} />}
          </label>, <StyledTextInput data-element-id={"skills-add-github-url-input"} id={"add-skill-github-url"} type={"text"} required={true} value={url} onChange={e => setUrl(e.target.value)} disabled={disabled} placeholder={n({
        id: "AN14Dp"
      })} autoComplete={"off"} autoFocus={true} />, <p className={"text-xs text-slate-500 dark:text-slate-400"}>
            {<LinguiReact.O id={"6KNVO8"} components={{
          0: <code />,
          1: <code />
        }} />}
          </p>]}
      </div>;
  }
};
var React = ReactImport;
var ReactIconsLargeSolidPackApi = ReactIconsLargeSolidPackApiImport;
import { SkillsSourceLinkView } from "./SkillInstallationDialogParts/SkillsSourceLinkView.jsx";
SkillInstallationDialogSection4 = {
  f: SkillsSourceLinkView
};
var SidebarIconButtonApi = SidebarIconButtonApiImport;
var SparkleHexagonIconApi = SparkleHexagonIconApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
SkillInstallationDialogSection3 = {
  f: function ({
    preview
  }) {
    let {
        catalogueEntry,
        repackagedBlob,
        resourceZipSize
      } = preview,
      i = catalogueEntry?.skill || {},
      o = Number.isFinite(resourceZipSize) ? resourceZipSize : repackagedBlob?.size;
    return <div className={"rounded-xl border border-green-200 dark:border-green-700/50 bg-green-50/60 dark:bg-green-900/15 p-3 sm:p-4"}>
        {[<div className={"flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400 mb-3"}>
            {[<SidebarIconButton className={"w-4 h-4"} />, <LinguiReact.O id={"33bEjA"} />]}
          </div>, <div className={"flex gap-3"}>
            {[<SparkleHexagonIcon className={"w-9 h-9 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5"} />, <div className={"min-w-0 flex-1 space-y-1.5"}>
                {[<div className={"flex items-baseline gap-2 flex-wrap"}>
                    {[<span className={"font-semibold text-slate-900 dark:text-white truncate"}>
                        {catalogueEntry.title}
                      </span>, i.name ? <span className={"text-xs text-slate-500 dark:text-slate-400 font-mono"}>
                          {i.name}
                        </span> : null]}
                  </div>, i.description ? <p className={"text-sm text-slate-700 dark:text-slate-300 break-words"}>
                      {i.description}
                    </p> : null, o ? <div className={"flex flex-wrap gap-1.5 pt-1"}>
                      {<SkillInstallationDialogView>
                          {[<LinguiReact.O id={"7zcrGU"} />, " ", (0, ChatUtilitiesApi.formatBytes)(o)]}
                        </SkillInstallationDialogView>}
                    </div> : null, i.sourceURL ? <div className={"pt-0.5 text-xs"}>
                      {<SkillsSourceLinkView sourceURL={i.sourceURL} />}
                    </div> : null]}
              </div>]}
          </div>]}
      </div>;
  }
};
var LabeledCheckboxApi = LabeledCheckboxApiImport;
var AlertCircleIconApi = AlertCircleIconApiImport;
SkillInstallationDialogSection2 = {
  f: function ({
    previews,
    selectedNames,
    setSelectedNames,
    disabled,
    installingName,
    completedNames,
    failedName
  }) {
    let {
        _: h
      } = (0, LinguiReact.z)(),
      g = completedNames || new Set(),
      b = previews.map(e => e.catalogueEntry?.skill?.name).filter(Boolean),
      j = b.length > 0 && b.every(e => selectedNames.has(e)),
      v = b.every(e => !selectedNames.has(e));
    return <div className={"rounded-xl border border-green-200 dark:border-green-700/50 bg-green-50/60 dark:bg-green-900/15 p-3 sm:p-4"}>
        {[<div className={"flex items-center justify-between gap-3 mb-3"}>
            {[<div className={"flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400"}>
                {[<SidebarIconButton className={"w-4 h-4"} />, <LinguiReact.O id={"cydPNE"} values={{
            0: previews.length
          }} />]}
              </div>, <button data-element-id={"skills-selection-toggle-all-button"} type={"button"} onClick={() => {
          j ? setSelectedNames(new Set()) : setSelectedNames(new Set(b));
        }} disabled={disabled} className={"text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-50 shrink-0"}>
                {j ? <LinguiReact.O id={"U-R4tW"} /> : <LinguiReact.O id={"wgNoIs"} />}
              </button>]}
          </div>, <ul className={"flex flex-col gap-2"}>
            {previews.map(e => {
          let {
              catalogueEntry,
              repackagedBlob,
              resourceZipSize
            } = e,
            v = catalogueEntry?.skill || {},
            y = Number.isFinite(resourceZipSize) ? resourceZipSize : repackagedBlob?.size,
            w = selectedNames.has(v.name),
            k = v.name && installingName === v.name,
            _ = v.name && g.has(v.name),
            N = v.name && failedName === v.name;
          return <li data-element-id={"skills-selection-item"} data-element-key={v.name} className={"rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] p-3 flex items-start gap-3"} key={v.name || catalogueEntry.id}>
                  {[<div className={"pt-0.5 w-6 h-6 flex items-center justify-center shrink-0"}>
                      {_ ? <SidebarIconButton className={"w-5 h-5 text-green-600 dark:text-green-400"} data-tooltip-id={"global"} data-tooltip-content={h({
                id: "eQkgKV"
              })} /> : k ? <LoadingSpinner className={"text-blue-600 dark:text-blue-400"} /> : N ? <AlertCircleIcon className={"w-5 h-5 text-red-600 dark:text-red-400"} data-tooltip-id={"global"} data-tooltip-content={h({
                id: "Eje-qh"
              })} /> : <LabeledCheckbox data-element-id={"skills-selection-item-checkbox"} checked={w} onChange={() => {
                var e;
                return e = v.name, void setSelectedNames(t => {
                  let s = new Set(t);
                  return s.has(e) ? s.delete(e) : s.add(e), s;
                });
              }} disabled={disabled} />}
                    </div>, <SparkleHexagonIcon className={"w-7 h-7 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5"} />, <div className={"min-w-0 flex-1 space-y-1"}>
                      {[<div className={"flex items-baseline gap-2 flex-wrap"}>
                          {[<span className={"font-semibold text-sm text-slate-900 dark:text-white truncate"}>
                              {catalogueEntry.title}
                            </span>, v.name ? <span className={"text-xs text-slate-500 dark:text-slate-400 font-mono"}>
                                {v.name}
                              </span> : null]}
                        </div>, v.description ? <p className={"text-xs text-slate-600 dark:text-slate-400 line-clamp-2 break-words"}>
                            {v.description}
                          </p> : null, y ? <div className={"flex flex-wrap gap-1.5 pt-0.5"}>
                            {<SkillInstallationDialogView>
                                {[<LinguiReact.O id={"7zcrGU"} />, " ", (0, ChatUtilitiesApi.formatBytes)(y)]}
                              </SkillInstallationDialogView>}
                          </div> : null]}
                    </div>]}
                </li>;
        })}
          </ul>, v ? <p className={"mt-3 text-xs text-slate-500 dark:text-slate-400 italic"}>
              {<LinguiReact.O id={"Ff_C9G"} />}
            </p> : null]}
      </div>;
  }
}, SkillInstallationDialogSection1 = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...r
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
          {<g fill={"currentColor"}>
              {[<path d={"m14.75,6.75v6.5c0,1.105-.895,2-2,2h-7.5c-1.105,0-2-.895-2-2v-7"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <rect height={"3.5"} width={"14.5"} fill={"none"} rx={"1"} ry={"1"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} transform={"translate(-.4164 1.3332) rotate(-8.6003)"} x={"1.4068"} y={"1.6855"} />, <polyline fill={"none"} points={"11.25 10 9 12.25 6.75 10"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"9"} x2={"9"} y1={"12"} y2={"7.75"} />]}
            </g>}
        </svg>;
  }
};
export { SkillInstallationDialogSection1, SkillInstallationDialogSection2, SkillInstallationDialogSection3, SkillInstallationDialogSection4, SkillInstallationDialogSection5, SkillInstallationDialogApi };
export { ReactIconsLargeSolidPackApi };
