import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ModelResponseSection1 as ModelResponseSection1Import } from "../ModelResponse.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ApiErrorTranslationsApi as ApiErrorTranslationsApiImport } from "../i18n/ApiErrorTranslations.jsx";
let ImageUploaderSection1;
let ImageUploaderApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  LoadingSpinnerApi = LoadingSpinnerApiImport,
  ModelResponseSection1 = ModelResponseSection1Import,
  React = ReactImport,
  ReactHotToast = ReactHotToastImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...l
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
      {<g fill={"currentColor"}>
          {[<path d={"M15.25,11.75v1.5c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2v-1.5"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <polyline fill={"none"} points={"12.5 6.25 9 2.75 5.5 6.25"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"9"} x2={"9"} y1={"2.75"} y2={"10.25"} />]}
        </g>}
    </svg>;
}
ImageUploaderSection1 = {
  f: WidthHeightView
};
var ChatUtilitiesApi = ChatUtilitiesApiImport,
  ApiErrorTranslationsApi = ApiErrorTranslationsApiImport;
ImageUploaderApi = {
  f: function ({
    onUploaded,
    onLoadingStateChanged,
    disabled,
    isPublic = false,
    resizeBeforeUpload = true
  }) {
    let {
        i18n,
        _: b
      } = (0, LinguiReact.z)(),
      {
        uploadFileToCurrentUserStorage
      } = (0, ModelResponseSection1.f)(),
      inputRef = (0, React.useRef)(null),
      [f, j] = (0, React.useState)(false),
      v = e => {
        j(e), onLoadingStateChanged?.(e);
      },
      k = async t => {
        let a = Array.from(t.target.files);
        if (0 === a.length) return;
        let s = a[0];
        if (!["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"].includes(s.type)) return void ReactHotToast.c.error(b({
          id: "n2wQ_P"
        }));
        v(true);
        try {
          let t = s;
          if (resizeBeforeUpload) try {
            t = await (0, ChatUtilitiesApi.wP)(s);
          } catch (error) {
            console.error("Image resizing failed, using original image:", error);
          }
          if (t.size > 5242880) {
            ReactHotToast.c.error(b({
              id: "Akhk1e"
            })), v(false);
            return;
          }
          let {
            blobURL,
            errorMessage
          } = await uploadFileToCurrentUserStorage({
            file: t,
            isPublic
          });
          if (errorMessage) {
            let e = (0, ApiErrorTranslationsApi.f)({
              i18n,
              message: errorMessage
            });
            ReactHotToast.c.error(b({
              id: "6lj3lA",
              values: {
                reason: e
              }
            })), v(false);
            return;
          }
          onUploaded(blobURL), v(false);
        } catch (error) {
          console.error("Error preparing image upload:", error);
          let e = (0, ApiErrorTranslationsApi.f)({
            i18n,
            message: error.message
          });
          ReactHotToast.c.error(b({
            id: "qLf5LN",
            values: {
              reason: e
            }
          })), v(false);
        } finally {
          t.target.value = "";
        }
      };
    return <ReactJsxRuntime.Fragment>
        {[<button data-element-id={"image-upload-button"} type={"button"} className={"disabled:text-neutral-400 disabled:hover:bg-transparent dark:disabled:text-neutral-500 data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-fit rounded-[10px] flex items-center gap-2 px-2 py-2.5 sm:text-sm font-normal text-base active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors shrink-0 disabled:events-none"} onClick={() => {
        inputRef.current?.click();
      }} disabled={f || disabled}>
            {f ? <ReactJsxRuntime.Fragment>
                {[<LoadingSpinner />, <span>{<LinguiReact.O id={"GxkJXS"} />}</span>]}
              </ReactJsxRuntime.Fragment> : <ReactJsxRuntime.Fragment>
                {[<WidthHeightView className={"w-5 h-5"} />, <span>{<LinguiReact.O id={"6MxxvO"} />}</span>]}
              </ReactJsxRuntime.Fragment>}
          </button>, <input data-element-id={"image-upload-file-input"} ref={inputRef} type={"file"} className={"hidden"} disabled={f} onChange={k} accept={"image/jpeg,image/jpg,image/png,image/gif,image/webp"} multiple={false} />]}
      </ReactJsxRuntime.Fragment>;
  }
};
export { ImageUploaderApi, ImageUploaderSection1 };
