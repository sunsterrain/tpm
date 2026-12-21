import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { PieChartIcon } from "../icons/PieChartIcon.jsx";
import { ImageIcon } from "../icons/ImageIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { SecretInputApi as SecretInputApiImport } from "../ui/SecretInput.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { MathRendererApi as MathRendererApiImport } from "../MathRenderer.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { OpenPackageIconApi as OpenPackageIconApiImport } from "../icons/OpenPackageIcon.jsx";
import { PieChartIconApi as PieChartIconApiImport } from "../icons/PieChartIcon.jsx";
import { CodeFileIconApi as CodeFileIconApiImport } from "../icons/CodeFileIcon.jsx";
import { ClockSearchAndUtilityIconsSection4 as ClockSearchAndUtilityIconsSection4Import } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { ImageIconApi as ImageIconApiImport } from "../icons/ImageIcon.jsx";
import { ShieldIconApi as ShieldIconApiImport } from "../icons/ShieldIcon.jsx";
import { VideoAndSpreadsheetIconsSection1 as VideoAndSpreadsheetIconsSection1Import } from "../icons/VideoAndSpreadsheetIcons.jsx";
import * as RemarkBreaksPackage from "remark-breaks";
const RemarkBreaksImport = {
  f: RemarkBreaksPackage["default"]
};
import * as RemarkGfmPackage from "remark-gfm";
const RemarkGfmImport = {
  f: RemarkGfmPackage["default"]
};
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
let PluginOAuthCredentialsFormApi;
let PluginOAuthCredentialsFormSection2;
let PluginOAuthCredentialsFormSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var SecretInputApi = SecretInputApiImport;
var React = ReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
let i = "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";
PluginOAuthCredentialsFormApi = {
  f: function ({
    getCallbackURL,
    oauthCredentials,
    disabled,
    onUpdated,
    sharedOAuthConnection
  }) {
    let {
        _: u
      } = (0, LinguiReact.z)(),
      m = oauthCredentials?.clientID || "",
      p = oauthCredentials?.clientSecret || "",
      [x, f] = (0, React.useState)(m),
      [h, g] = (0, React.useState)(p),
      b = !sharedOAuthConnection && (x !== m || h !== p);
    return <div className={"flex flex-col gap-4"}>
        {[sharedOAuthConnection ? <p className={"text-sm text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-white/5 rounded-xl p-4"}>
              {<LinguiReact.O id={"Uq12gN"} />}
            </p> : null, <div className={"space-y-2"}>
            {[getCallbackURL ? <div className={"flex flex-col gap-2"}>
                  {[<div>
                      {[<label className={"block text-sm font-medium leading-6"}>
                          {<LinguiReact.O id={"cPsPnt"} />}
                        </label>, <div className={"text-xs text-slate-500 dark:text-slate-400"}>
                          {<LinguiReact.O id={"0WKTdg"} />}
                        </div>]}
                    </div>, <input data-element-id={"plugins-oauth-credentials-redirect-url-input"} className={i} type={"text"} value={getCallbackURL()} readOnly={true} />]}
                </div> : null, <div className={"flex flex-col gap-2"}>
                {[<div>
                    {[<label className={"block text-sm font-medium leading-6"}>
                        {<LinguiReact.O id={"FHJMtd"} />}
                      </label>, <div className={"text-xs text-slate-500 dark:text-slate-400"}>
                        {<LinguiReact.O id={"adLo0Q"} />}
                      </div>]}
                  </div>, <input data-element-id={"plugins-oauth-credentials-client-id-input"} className={i} type={"text"} autoCorrect={"off"} autoComplete={"off"} placeholder={u({
            id: "FHJMtd"
          })} disabled={disabled} value={x} onChange={e => f(e.target.value)} />]}
              </div>, <div className={"flex flex-col gap-2"}>
                {[<div>
                    {[<label className={"block text-sm font-medium leading-6"}>
                        {<LinguiReact.O id={"EAEmSC"} />}
                      </label>, <div className={"text-xs text-slate-500 dark:text-slate-400"}>
                        {<LinguiReact.O id={"oKCuHn"} />}
                      </div>]}
                  </div>, <SecretInput data-element-id={"plugins-oauth-credentials-client-secret-input"} className={i} placeholder={u({
            id: "uDlpb7"
          })} disabled={disabled} value={h} onChange={g} />]}
              </div>]}
          </div>, <div className={"flex items-center gap-2"}>
            {[<ThemedButton data-element-id={"plugins-oauth-credentials-save-button"} onClick={() => {
          onUpdated({
            clientID: x,
            clientSecret: h
          });
        }} theme={"blue"} className={"w-fit"} disabled={disabled || !b}>
                {<LinguiReact.O id={"YqNpok"} />}
              </ThemedButton>, b ? <ThemedButton data-element-id={"plugins-oauth-credentials-discard-button"} onClick={() => {
          f(m), g(p);
        }} theme={"transparent"} disabled={disabled}>
                  {<LinguiReact.O id={"3EbjfR"} />}
                </ThemedButton> : null]}
          </div>]}
      </div>;
  }
};
var MathRendererApi = MathRendererApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var OpenPackageIconApi = OpenPackageIconApiImport;
var PieChartIconApi = PieChartIconApiImport;
var CodeFileIconApi = CodeFileIconApiImport;
var ClockSearchAndUtilityIconsSection4 = ClockSearchAndUtilityIconsSection4Import;
var ImageIconApi = ImageIconApiImport;
var ShieldIconApi = ShieldIconApiImport;
var VideoAndSpreadsheetIconsSection1 = VideoAndSpreadsheetIconsSection1Import;
let h = {
  Word: "word",
  Excel: "excel",
  PowerPoint: "powerpoint",
  PDF: "pdf",
  CSV: "csv",
  JSON: "json",
  XML: "xml",
  "PNG, JPG & GIF": "image",
  Python: "python",
  JavaScript: "javascript",
  SQLite: "sqlite",
  FFmpeg: "ffmpeg",
  pandas: "pandas",
  NumPy: "numpy",
  Matplotlib: "matplotlib",
  Plotly: "plotly",
  Bokeh: "bokeh",
  Jinja2: "jinja"
};
function NameView({
  name
}) {
  let s = h[name];
  return <span className={"flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-slate-200/70"} data-tooltip-id={"global"} data-tooltip-content={name} aria-label={name} role={"img"}>
      {<svg aria-hidden={"true"} className={"h-4 w-4"} width={"16"} height={"16"}>
          {<use href={`/assets/toolbox/sprite.svg#${s}`} />}
        </svg>}
    </span>;
}
PluginOAuthCredentialsFormSection2 = {
  f: NameView
};
let b = [{
  title: {
    id: "FRtN8o"
  },
  icon: ClockSearchAndUtilityIconsSection4.f,
  badges: ["Word", "Excel", "PowerPoint", "PDF"]
}, {
  title: {
    id: "DVdUTQ"
  },
  icon: VideoAndSpreadsheetIconsSection1.f,
  badges: ["CSV", "JSON", "XML"]
}, {
  title: {
    id: "swe_zN"
  },
  icon: ImageIcon,
  badges: ["PNG, JPG & GIF", "FFmpeg"]
}, {
  title: {
    id: "kV3Y_p"
  },
  icon: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...r
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
          {<g fill={"currentColor"}>
              {[<rect height={"12.5"} width={"2.5"} fill={"none"} rx={"1"} ry={"1"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x={"13.25"} y={"2.75"} />, <rect height={"7.5"} width={"2.5"} fill={"none"} rx={"1"} ry={"1"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x={"7.75"} y={"7.75"} />, <rect height={"3.5"} width={"2.5"} fill={"none"} rx={"1"} ry={"1"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x={"2.25"} y={"11.75"} />, <polyline fill={"none"} points={"6.25 2.75 8.75 2.75 8.75 5.25"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"8.5"} x2={"2.75"} y1={"3"} y2={"8.75"} />]}
            </g>}
        </svg>;
  },
  badges: ["pandas", "NumPy", "Matplotlib", "SQLite"]
}, {
  title: {
    id: "n37gFc"
  },
  icon: PieChartIcon,
  badges: ["Plotly", "Bokeh", "Jinja2"]
}, {
  title: {
    id: "0mLdy5"
  },
  icon: CodeFileIcon,
  badges: ["Python", "JavaScript"]
}];
import { PluginOAuthCredentialsFormView } from "./PluginOAuthCredentialsFormParts/PluginOAuthCredentialsFormView.jsx";
var RemarkBreaks = RemarkBreaksImport;
var RemarkGfm = RemarkGfmImport;
var ToolboxSection6 = ToolboxSection6Import;
PluginOAuthCredentialsFormSection1 = {
  f: function ({
    plugin
  }) {
    let s = plugin.uuid === ToolboxSection6.f.uuid,
      a = (0, React.useMemo)(() => [RemarkGfm.f, RemarkBreaks.f], []),
      n = (0, React.useMemo)(() => ({
        table: ({
          node,
          inline,
          className,
          children,
          ...n
        }) => <div className={"overflow-auto"}>
              {<table className={className} {...n}>
                  {children}
                </table>}
            </div>,
        a: ({
          node,
          inline,
          className,
          children,
          ...n
        }) => <a className={className} {...n} target={"_blank"} rel={"noopener noreferrer"}>
              {children}
            </a>
      }), []);
    return <div className={s ? void 0 : "bg-slate-50 dark:bg-white/5 p-4 rounded-xl"}>
        {[plugin.deprecatedMessage ? <div className={"prose prose-sm max-w-full bg-yellow-50 border border-yellow-200 text-yellow-900 p-4 rounded-lg mb-6 dark:bg-yellow-900/30 dark:border-yellow-700/50 dark:text-yellow-200 [&_ul]:list-disc [&_ul]:ms-5 [&_ul]:mb-2 [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:underline [&_a]:text-yellow-700 dark:[&_a]:text-yellow-400 [&_a:hover]:text-yellow-800 dark:[&_a:hover]:text-yellow-300"}>
              {<MathRendererApi.f remarkPlugins={a} components={n}>
                  {plugin.deprecatedMessage}
                </MathRendererApi.f>}
            </div> : null, s ? <PluginOAuthCredentialsFormView /> : <div className={"prose prose-sm dark:prose-invert"}>
              {<MathRendererApi.f remarkPlugins={a} components={n}>
                  {plugin.overviewMarkdown}
                </MathRendererApi.f>}
            </div>]}
      </div>;
  }
};
export { PluginOAuthCredentialsFormSection1, PluginOAuthCredentialsFormSection2, PluginOAuthCredentialsFormApi };
export { LinguiReact, ChatRuntimeContextApi, OpenPackageIconApi, b, NameView, ShieldIconApi };
