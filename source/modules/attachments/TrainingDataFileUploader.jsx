import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "../ChatStorage.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ChatStorageSection15 as ChatStorageSection15Import } from "../ChatStorage.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./AttachmentContentBuilders.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ModelResponseSection1 as ModelResponseSection1Import } from "../ModelResponse.jsx";
import { ApiErrorTranslationsApi as ApiErrorTranslationsApiImport } from "../i18n/ApiErrorTranslations.jsx";
let TrainingDataFileUploaderApi;
let TrainingDataFileUploaderSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  UuidUtilitiesApi = UuidUtilitiesApiImport,
  ChatStorageSection8 = ChatStorageSection8Import,
  LoadingSpinnerApi = LoadingSpinnerApiImport,
  React = ReactImport,
  ReactHotToast = ReactHotToastImport,
  ChatStorageSection15 = ChatStorageSection15Import,
  AttachmentContentBuildersApi = AttachmentContentBuildersApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  ModelResponseSection1 = ModelResponseSection1Import,
  ApiErrorTranslationsApi = ApiErrorTranslationsApiImport;
let h = (0, React.memo)(function ({
  onAttachmentsParsed,
  disabled,
  forceUploadFile,
  storeAsMemoryBlob
}) {
  let {
      i18n,
      _: w
    } = (0, LinguiReact.z)(),
    [g, b] = (0, React.useState)(false),
    {
      uploadFileToCurrentUserStorage
    } = (0, ModelResponseSection1.f)(),
    inputRef = (0, React.useRef)(null),
    S = async t => {
      b(true);
      try {
        let r = new Map(),
          l = storeAsMemoryBlob && !forceUploadFile,
          i = await (0, AttachmentContentBuildersApi.D)(t.target.files, {
            saveBlob: l ? async ({
              id: e,
              blob
            }) => {
              r.set(e, URL.createObjectURL(blob));
            } : ChatStorageSection8.y
          }),
          s = i.filter(e => e instanceof Error).map(e => e.message);
        if (s.length) {
          let e = s.map(e => (0, ApiErrorTranslationsApi.f)({
            i18n,
            message: e
          })).join(", ");
          ReactHotToast.c.error(w({
            id: "XqGZLt",
            values: {
              unsupportedFileList: e
            }
          }));
        }
        let d = i;
        l && (d = i.map(e => {
          if (e instanceof Error) return e;
          let t = r.get(e.metadata?.localBlobID);
          return t ? {
            ...e,
            metadata: {
              ...e.metadata,
              localBlobID: void 0,
              memoryBlobURL: t
            }
          } : e;
        })), forceUploadFile && (d = await Promise.all(i.map(async (e, r) => {
          if (e instanceof Error) return e;
          let n = t.target.files[r],
            {
              blobURL,
              errorMessage,
              blobID
            } = await uploadFileToCurrentUserStorage({
              file: n
            });
          if (errorMessage) throw Error(errorMessage);
          return {
            ...e,
            metadata: {
              ...e.metadata,
              localBlobID: void 0
            },
            blobID,
            sync: {
              blobID,
              at: new Date(),
              url: blobURL
            }
          };
        })));
        let u = d.filter(e => !!e && !(e instanceof Error)).map(e => ({
          ...e,
          id: (0, UuidUtilitiesApi.f)()
        }));
        onAttachmentsParsed(u);
      } catch (error) {
        console.error("Error while reading file: ", error);
        let e = (0, ApiErrorTranslationsApi.f)({
          i18n,
          message: error.message
        });
        ReactHotToast.c.error(w({
          id: "Uhcg5w",
          values: {
            errorMessage: e
          }
        }));
      }
      b(false), t.target.value = "";
    };
  return <ReactJsxRuntime.Fragment>
      {[<button data-element-id={"admin-training-data-add-files-button"} disabled={disabled || g} className={(0, ChatUtilitiesApi.joinClassNames)("rounded-md py-1 px-1 inline-flex items-center justify-center transition-all gap-1 shrink-0 text-blue-500 hover:text-blue-600 font-semibold disabled:text-gray-500 disabled:cursor-default", g ? "cursor-default" : "cursor-pointer")} onClick={() => inputRef.current?.click()}>
          {[g ? <LoadingSpinner /> : <ChatStorageSection15.f className={"w-5 h-5"} />, <span>{<LinguiReact.O id={"Vhdpu5"} />}</span>]}
        </button>, <input data-element-id={"admin-training-data-file-input"} ref={inputRef} id={"file-upload"} name={"file-upload"} type={"file"} className={"hidden"} disabled={g} onChange={S} multiple={true} />]}
    </ReactJsxRuntime.Fragment>;
});
TrainingDataFileUploaderApi = {
  f: h
}, TrainingDataFileUploaderSection1 = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...o
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
          {<g fill={"currentColor"}>
              {<path d={"M15.94,7.441h0l-1.062-.163c-.124-.424-.292-.831-.505-1.218l.636-.867c.368-.501,.316-1.185-.124-1.623l-.456-.456c-.438-.439-1.121-.491-1.624-.124l-.867,.637c-.387-.213-.794-.381-1.217-.505l-.164-1.063c-.095-.614-.614-1.06-1.235-1.06h-.645c-.621,0-1.141,.446-1.235,1.061l-.163,1.062c-.424,.124-.831,.292-1.218,.505l-.867-.636c-.502-.367-1.185-.315-1.623,.125l-.456,.456c-.439,.439-.491,1.122-.124,1.624l.637,.867c-.212,.387-.381,.794-.505,1.217l-1.063,.164c-.614,.095-1.06,.614-1.06,1.235v.645c0,.621,.446,1.141,1.061,1.235l1.062,.163c.124,.424,.292,.831,.505,1.218l-.636,.867c-.367,.501-.315,1.184,.125,1.623l.456,.456c.439,.44,1.123,.492,1.624,.124l.867-.637c.387,.212,.794,.381,1.217,.505l.164,1.063c.095,.614,.614,1.06,1.235,1.06h.645c.621,0,1.141-.446,1.235-1.061l.163-1.062c.424-.124,.831-.292,1.218-.505l.867,.636c.501,.368,1.184,.315,1.623-.124l.456-.456c.439-.439,.491-1.122,.124-1.624l-.637-.867c.213-.387,.381-.794,.505-1.217l1.063-.164c.614-.095,1.06-.614,1.06-1.235v-.645c0-.621-.446-1.141-1.06-1.235Zm-6.94,3.809c-1.243,0-2.25-1.007-2.25-2.25s1.007-2.25,2.25-2.25,2.25,1.007,2.25,2.25-1.007,2.25-2.25,2.25Z"} fill={"currentColor"} />}
            </g>}
        </svg>;
  }
};
export { TrainingDataFileUploaderSection1, TrainingDataFileUploaderApi };
