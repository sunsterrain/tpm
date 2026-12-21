import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import * as React from "react";
import "../DocumentUploadAndTextInput.jsx";
import { PaperclipIcon } from "../../ChatStorage.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
import { filesToAttachments } from "../AttachmentContentBuilders.jsx";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
export function createUploadDocumentButtonView() {
  return React.memo(
    React.forwardRef(function ({ onAttachmentsParsed, className, onTrack }, i) {
      let { i18n, _: d } = useLingui(),
        [m, g] = React.useState(false),
        inputRef = React.useRef(null);
      React.useImperativeHandle(i, () => ({
        click: () => {
          inputRef.current?.click();
        },
      }));
      let b = async (t) => {
        g(true);
        try {
          let n = Array.from(t.target.files),
            s = await filesToAttachments(n, {
              saveBlob: ChatStorage_y,
            }),
            i = s.filter((e) => e instanceof Error).map((e) => e.message);
          if (i.length) {
            let e = i.join(", ");
            toast.error(
              d({
                id: "n8MJ9m",
                values: {
                  unsupportedFileNames: e,
                },
              }),
            );
          }
          onAttachmentsParsed(s.filter((e) => !!e && !(e instanceof Error)));
        } catch (error) {
          console.error("Error while reading file: ", error);
          let e = handleI18nMessage({
            i18n,
            message: error.message,
          });
          toast.error(
            d({
              id: "Uhcg5w",
              values: {
                errorMessage: e,
              },
            }),
          );
        } finally {
          g(false);
          t.target.value = "";
        }
      };
      return (
        <button
          data-element-id="upload-document-button"
          type="button"
          aria-label={d({
            id: "xfXHtn",
          })}
          className={joinClassNames(
            className ||
              "rounded-md py-1 px-1 flex items-center justify-center transition-all space-x-2 shrink-0 text-gray-500 hover:text-gray-900 dark:hover:text-white",
            m ? "cursor-default" : "cursor-pointer",
          )}
          onClick={() => {
            onTrack?.();
            inputRef.current?.click();
          }}
          data-tooltip-content={d({
            id: "xfXHtn",
          })}
          data-tooltip-id="global"
        >
          {m ? <LoadingSpinner /> : <PaperclipIcon className="w-5 h-5" />}
          <input
            data-element-id="upload-document-file-input"
            ref={inputRef}
            id="file-upload"
            name="file-upload"
            type="file"
            tabIndex={-1}
            className="hidden"
            disabled={m}
            onChange={b}
            multiple={true}
          />
        </button>
      );
    }),
  );
}
