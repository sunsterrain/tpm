import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { AttachmentAndImageViewerApi as AttachmentAndImageViewerApiImport } from "../chat/AttachmentAndImageViewer.jsx";
import * as ReactTextareaAutosizePackage from "react-textarea-autosize";
const ReactTextareaAutosizeImport = {
  f: ReactTextareaAutosizePackage["default"]
};
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./AttachmentContentBuilders.jsx";
import { TextRangeExtractorSection1 as TextRangeExtractorSection1Import } from "./TextRangeExtractor.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "../ChatStorage.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ChatStorageSection15 as ChatStorageSection15Import } from "../ChatStorage.jsx";
import { ApiErrorTranslationsApi as ApiErrorTranslationsApiImport } from "../i18n/ApiErrorTranslations.jsx";
let DocumentUploadAndTextInputSection1;
let DocumentUploadAndTextInputApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var AttachmentAndImageViewerApi = AttachmentAndImageViewerApiImport;
var ReactTextareaAutosize = ReactTextareaAutosizeImport;
var ReactHotToast = ReactHotToastImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...a}>
      {<g fill={"currentColor"}>
          {[<polyline fill={"none"} points={"9.75 11.25 7.258 13.742 9.75 16.235"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <polyline fill={"none"} points={"8.25 6.742 10.742 4.25 8.25 1.758"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M13.75,4.25c1.105,0,2,.895,2,2v5.5c0,1.105-.895,2-2,2H7.258"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M4.25,13.75c-1.105,0-2-.895-2-2V6.25c0-1.105,.895-2,2-2h6.492"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
        </g>}
    </svg>;
}
var LinguiReact = LinguiReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var TextRangeExtractorSection1 = TextRangeExtractorSection1Import;
var ChatStorageSection8 = ChatStorageSection8Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var React = ReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatStorageSection15 = ChatStorageSection15Import;
var ApiErrorTranslationsApi = ApiErrorTranslationsApiImport;
import { createUploadDocumentButtonView } from "./DocumentUploadAndTextInputParts/UploadDocumentButtonView.jsx";
let UploadDocumentButtonView = createUploadDocumentButtonView();
DocumentUploadAndTextInputSection1 = {
  f: UploadDocumentButtonView
};
let y = (0, React.forwardRef)(function ({
  onSend,
  disabled,
  showRegenerate,
  onRegenerate,
  defaultInputText,
  onEscapeWithoutContent
}, v) {
  let {
      i18n,
      _: k
    } = (0, LinguiReact.z)(),
    [N, _] = (0, React.useState)([]),
    [A, C] = (0, React.useState)(defaultInputText || ""),
    O = (0, React.useRef)();
  (0, React.useImperativeHandle)(v, () => ({
    focus: () => {
      O.current?.focus();
    }
  })), (0, React.useEffect)(() => {
    if (defaultInputText) {
      C(defaultInputText), O.current?.focus();
      let e = defaultInputText.length;
      O.current?.setSelectionRange(e, e);
    }
  }, [defaultInputText]);
  let S = () => {
      let t = [...(A.trim() ? [{
        type: "text",
        text: A
      }] : []), ...N];
      t.length && (C(""), _([]), onSend(t));
    },
    T = async e => {
      if (Array.from(e.clipboardData.items).find(e => "text/plain" === e.type)) {
        let t = e.clipboardData.getData("text/plain");
        if (t.length <= 16e3) return;
        e.preventDefault(), e.stopPropagation(), _([...N, {
          type: "tm_text_file",
          includeFullText: true,
          text: t,
          metadata: {
            name: "clipboard.txt",
            source: "clipboard",
            characters: t.length,
            estimatedTokens: (0, TextRangeExtractorSection1.v)(t)
          },
          id: (0, UuidUtilitiesApi.f)()
        }]);
        return;
      }
      if (e.clipboardData.files.length) {
        e.preventDefault(), e.stopPropagation();
        try {
          let t = await Promise.all(Array.from(e.clipboardData.files).map(e => (0, AttachmentContentBuildersApi.i)(e, {
            saveBlob: ChatStorageSection8.y
          })));
          _(e => [...e, ...t].filter(Boolean));
        } catch (error) {
          console.error("error while parsing files from clipboard:", error);
          let e = (0, ApiErrorTranslationsApi.f)({
            i18n,
            message: error.message
          });
          ReactHotToast.c.error(k({
            id: "Uhcg5w",
            values: {
              errorMessage: e
            }
          }));
        }
      }
    };
  return <div>
      {[N.length ? <div className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center justify-start gap-2 flex-wrap mb-2")}>
            {N.map(e => <AttachmentAndImageViewerApi.f attachmentFile={e} onRemove={() => _(N.filter(t => t.id !== e.id))} onPasteAsText={() => (e => {
        let t = e.text || "",
          n = O.current,
          s = n?.selectionStart,
          a = n?.selectionEnd;
        if (_(N.filter(t => t.id !== e.id)), void 0 !== s && void 0 !== a) {
          C(A.slice(0, s) + t + A.slice(a)), setTimeout(() => {
            O.current?.focus(), O.current?.setSelectionRange(s, s + t.length);
          }, 300);
          return;
        }
        C(t), setTimeout(() => {
          O.current?.focus();
          let e = O.current?.value.length || 0;
          O.current?.setSelectionRange(e, e), O.current?.scrollTo?.(0, O.current.scrollHeight);
        }, 300);
      })(e)} key={e.id} />)}
          </div> : null, <div className={"flex items-end justify-center gap-2"}>
          {[<div className={" flex items-center justify-center h-[36px]"}>
              {<UploadDocumentButtonView onAttachmentsParsed={e => {
          _(t => [...t, ...e]);
        }} />}
            </div>, <ReactTextareaAutosize.f data-element-id={"simple-chat-message-input"} className={"bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl w-full resize-none max-h-[200px] sm:text-sm"} ref={O} autoFocus={true} placeholder={k({
        id: "Dqo8sL"
      })} value={A} onChange={e => C(e.target.value)} disabled={disabled} onPaste={T} onKeyDown={e => {
        "Enter" !== e.key || e.shiftKey || (e.preventDefault(), S()), "Escape" === e.key && 0 === A.length && onEscapeWithoutContent?.();
      }} />, <ThemedButton data-element-id={"simple-chat-send-button"} className={"h-[36px]"} disabled={disabled} type={"submit"} onClick={() => {
        S();
      }}>
              {<LinguiReact.O id={"JlFcis"} />}
            </ThemedButton>, showRegenerate ? <ThemedButton data-element-id={"simple-chat-regenerate-button"} disabled={disabled} type={"submit"} onClick={onRegenerate} data-tooltip-id={"global"} data-tooltip-content={k({
        id: "6exX-8"
      })}>
                {<WidthHeightView className={"w-5 h-5"} />}
              </ThemedButton> : null]}
        </div>]}
    </div>;
});
DocumentUploadAndTextInputApi = {
  f: y
};
export { DocumentUploadAndTextInputApi, DocumentUploadAndTextInputSection1 };
export { LinguiReact, AttachmentContentBuildersApi, ChatStorageSection8, ReactHotToast, ApiErrorTranslationsApi, ChatUtilitiesApi, LoadingSpinnerApi, ChatStorageSection15 };
