import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import * as React from "react";
import { LinguiReact, AttachmentContentBuildersApi, ChatStorageSection8, ReactHotToast, ApiErrorTranslationsApi, ChatUtilitiesApi, LoadingSpinnerApi, ChatStorageSection15 } from "../DocumentUploadAndTextInput.jsx";
export function createUploadDocumentButtonView() {
  return (0, React.memo)((0, React.forwardRef)(function ({
    onAttachmentsParsed,
    className,
    onTrack
  }, i) {
    let {
        i18n,
        _: d
      } = (0, LinguiReact.z)(),
      [m, g] = (0, React.useState)(false),
      inputRef = (0, React.useRef)(null);
    (0, React.useImperativeHandle)(i, () => ({
      click: () => {
        inputRef.current?.click();
      }
    }));
    let b = async t => {
      g(true);
      try {
        let n = Array.from(t.target.files),
          s = await (0, AttachmentContentBuildersApi.D)(n, {
            saveBlob: ChatStorageSection8.y
          }),
          i = s.filter(e => e instanceof Error).map(e => e.message);
        if (i.length) {
          let e = i.join(", ");
          ReactHotToast.c.error(d({
            id: "n8MJ9m",
            values: {
              unsupportedFileNames: e
            }
          }));
        }
        onAttachmentsParsed(s.filter(e => !!e && !(e instanceof Error)));
      } catch (error) {
        console.error("Error while reading file: ", error);
        let e = (0, ApiErrorTranslationsApi.f)({
          i18n,
          message: error.message
        });
        ReactHotToast.c.error(d({
          id: "Uhcg5w",
          values: {
            errorMessage: e
          }
        }));
      } finally {
        g(false), t.target.value = "";
      }
    };
    return <button data-element-id={"upload-document-button"} type={"button"} aria-label={d({
      id: "xfXHtn"
    })} className={(0, ChatUtilitiesApi.joinClassNames)(className || "rounded-md py-1 px-1 flex items-center justify-center transition-all space-x-2 shrink-0 text-gray-500 hover:text-gray-900 dark:hover:text-white", m ? "cursor-default" : "cursor-pointer")} onClick={() => {
      onTrack?.(), inputRef.current?.click();
    }} data-tooltip-content={d({
      id: "xfXHtn"
    })} data-tooltip-id={"global"}>
        {[m ? <LoadingSpinner /> : <ChatStorageSection15.f className={"w-5 h-5"} />, <input data-element-id={"upload-document-file-input"} ref={inputRef} id={"file-upload"} name={"file-upload"} type={"file"} tabIndex={-1} className={"hidden"} disabled={m} onChange={b} multiple={true} />]}
      </button>;
  }));
}
