import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { saveBlob as ChatStorage_y } from "../ChatStorage.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import { PaperclipIcon } from "../ChatStorage.jsx";
import { filesToAttachments } from "./AttachmentContentBuilders.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useFileUploader } from "../ModelResponse.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
let TrainingDataFileUploader = React.memo(function ({
  onAttachmentsParsed,
  disabled,
  forceUploadFile,
  storeAsMemoryBlob,
}) {
  let { i18n, _: w } = useLingui(),
    [g, b] = React.useState(false),
    { uploadFileToCurrentUserStorage } = useFileUploader(),
    inputRef = React.useRef(null),
    S = async (t) => {
      b(true);
      try {
        let r = new Map(),
          l = storeAsMemoryBlob && !forceUploadFile,
          i = await filesToAttachments(t.target.files, {
            saveBlob: l
              ? async ({ id: e, blob }) => {
                  r.set(e, URL.createObjectURL(blob));
                }
              : ChatStorage_y,
          }),
          s = i.filter((e) => e instanceof Error).map((e) => e.message);
        if (s.length) {
          let e = s
            .map((e) =>
              handleI18nMessage({
                i18n,
                message: e,
              }),
            )
            .join(", ");
          toast.error(
            w({
              id: "XqGZLt",
              values: {
                unsupportedFileList: e,
              },
            }),
          );
        }
        let d = i;
        l &&
          (d = i.map((e) => {
            if (e instanceof Error) return e;
            let t = r.get(e.metadata?.localBlobID);
            return t
              ? {
                  ...e,
                  metadata: {
                    ...e.metadata,
                    localBlobID: void 0,
                    memoryBlobURL: t,
                  },
                }
              : e;
          }));
        forceUploadFile &&
          (d = await Promise.all(
            i.map(async (e, r) => {
              if (e instanceof Error) return e;
              let n = t.target.files[r],
                { blobURL, errorMessage, blobID } =
                  await uploadFileToCurrentUserStorage({
                    file: n,
                  });
              if (errorMessage) throw Error(errorMessage);
              return {
                ...e,
                metadata: {
                  ...e.metadata,
                  localBlobID: void 0,
                },
                blobID,
                sync: {
                  blobID,
                  at: new Date(),
                  url: blobURL,
                },
              };
            }),
          ));
        let u = d
          .filter((e) => !!e && !(e instanceof Error))
          .map((e) => ({
            ...e,
            id: uuidv4(),
          }));
        onAttachmentsParsed(u);
      } catch (error) {
        console.error("Error while reading file: ", error);
        let e = handleI18nMessage({
          i18n,
          message: error.message,
        });
        toast.error(
          w({
            id: "Uhcg5w",
            values: {
              errorMessage: e,
            },
          }),
        );
      }
      b(false);
      t.target.value = "";
    };
  return (
    <ReactJsxRuntime.Fragment>
      <button
        data-element-id="admin-training-data-add-files-button"
        disabled={disabled || g}
        className={joinClassNames(
          "rounded-md py-1 px-1 inline-flex items-center justify-center transition-all gap-1 shrink-0 text-blue-500 hover:text-blue-600 font-semibold disabled:text-gray-500 disabled:cursor-default",
          g ? "cursor-default" : "cursor-pointer",
        )}
        onClick={() => inputRef.current?.click()}
      >
        {g ? <LoadingSpinner /> : <PaperclipIcon className="w-5 h-5" />}
        <span>
          <Trans id="Vhdpu5" />
        </span>
      </button>
      <input
        data-element-id="admin-training-data-file-input"
        ref={inputRef}
        id="file-upload"
        name="file-upload"
        type="file"
        className="hidden"
        disabled={g}
        onChange={S}
        multiple={true}
      />
    </ReactJsxRuntime.Fragment>
  );
});
function GearIcon({ className = "", width = "18px", height = "18px", ...o }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...o}
    >
      <g fill="currentColor">
        <path
          d="M15.94,7.441h0l-1.062-.163c-.124-.424-.292-.831-.505-1.218l.636-.867c.368-.501,.316-1.185-.124-1.623l-.456-.456c-.438-.439-1.121-.491-1.624-.124l-.867,.637c-.387-.213-.794-.381-1.217-.505l-.164-1.063c-.095-.614-.614-1.06-1.235-1.06h-.645c-.621,0-1.141,.446-1.235,1.061l-.163,1.062c-.424,.124-.831,.292-1.218,.505l-.867-.636c-.502-.367-1.185-.315-1.623,.125l-.456,.456c-.439,.439-.491,1.122-.124,1.624l.637,.867c-.212,.387-.381,.794-.505,1.217l-1.063,.164c-.614,.095-1.06,.614-1.06,1.235v.645c0,.621,.446,1.141,1.061,1.235l1.062,.163c.124,.424,.292,.831,.505,1.218l-.636,.867c-.367,.501-.315,1.184,.125,1.623l.456,.456c.439,.44,1.123,.492,1.624,.124l.867-.637c.387,.212,.794,.381,1.217,.505l.164,1.063c.095,.614,.614,1.06,1.235,1.06h.645c.621,0,1.141-.446,1.235-1.061l.163-1.062c.424-.124,.831-.292,1.218-.505l.867,.636c.501,.368,1.184,.315,1.623-.124l.456-.456c.439-.439,.491-1.122,.124-1.624l-.637-.867c.213-.387,.381-.794,.505-1.217l1.063-.164c.614-.095,1.06-.614,1.06-1.235v-.645c0-.621-.446-1.141-1.06-1.235Zm-6.94,3.809c-1.243,0-2.25-1.007-2.25-2.25s1.007-2.25,2.25-2.25,2.25,1.007,2.25,2.25-1.007,2.25-2.25,2.25Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
export { TrainingDataFileUploader };
export { GearIcon };
