import { ThemedButton } from "../ui/ThemedButton.jsx";
import "react/jsx-runtime";
import { AttachmentAndImageViewer } from "../chat/AttachmentAndImageViewer.jsx";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import { toast } from "react-hot-toast";
import { useLingui, Trans } from "@lingui/react";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./AttachmentContentBuilders.jsx";
import { fileToAttachment } from "./AttachmentContentBuilders.jsx";
import { estimateTokenCountMemoized } from "./TextRangeExtractor.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "../ChatStorage.jsx";
import { saveBlob as ChatStorage_y } from "../ChatStorage.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import * as React from "react";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
function RepeatIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="9.75 11.25 7.258 13.742 9.75 16.235"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="8.25 6.742 10.742 4.25 8.25 1.758"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M13.75,4.25c1.105,0,2,.895,2,2v5.5c0,1.105-.895,2-2,2H7.258"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M4.25,13.75c-1.105,0-2-.895-2-2V6.25c0-1.105,.895-2,2-2h6.492"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var ChatStorageSection8 = ChatStorageSection8Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
import { createUploadDocumentButtonView } from "./DocumentUploadAndTextInputParts/UploadDocumentButtonView.jsx";
let UploadDocumentButtonView = createUploadDocumentButtonView();
let DocumentUploadAndTextInput = React.forwardRef(function (
  {
    onSend,
    disabled,
    showRegenerate,
    onRegenerate,
    defaultInputText,
    onEscapeWithoutContent,
  },
  v,
) {
  let { i18n, _: k } = useLingui(),
    [N, _] = React.useState([]),
    [A, C] = React.useState(defaultInputText || ""),
    O = React.useRef();
  React.useImperativeHandle(v, () => ({
    focus: () => {
      O.current?.focus();
    },
  }));
  React.useEffect(() => {
    if (defaultInputText) {
      C(defaultInputText);
      O.current?.focus();
      let e = defaultInputText.length;
      O.current?.setSelectionRange(e, e);
    }
  }, [defaultInputText]);
  let S = () => {
      let t = [
        ...(A.trim()
          ? [
              {
                type: "text",
                text: A,
              },
            ]
          : []),
        ...N,
      ];
      if (t.length) {
        C("");
        _([]);
        onSend(t);
      }
    },
    T = async (e) => {
      if (
        Array.from(e.clipboardData.items).find((e) => "text/plain" === e.type)
      ) {
        let t = e.clipboardData.getData("text/plain");
        if (t.length <= 16e3) return;
        e.preventDefault();
        e.stopPropagation();
        _([
          ...N,
          {
            type: "tm_text_file",
            includeFullText: true,
            text: t,
            metadata: {
              name: "clipboard.txt",
              source: "clipboard",
              characters: t.length,
              estimatedTokens: estimateTokenCountMemoized(t),
            },
            id: uuidv4(),
          },
        ]);
        return;
      }
      if (e.clipboardData.files.length) {
        e.preventDefault();
        e.stopPropagation();
        try {
          let t = await Promise.all(
            Array.from(e.clipboardData.files).map((e) =>
              fileToAttachment(e, {
                saveBlob: ChatStorage_y,
              }),
            ),
          );
          _((e) => [...e, ...t].filter(Boolean));
        } catch (error) {
          console.error("error while parsing files from clipboard:", error);
          let e = handleI18nMessage({
            i18n,
            message: error.message,
          });
          toast.error(
            k({
              id: "Uhcg5w",
              values: {
                errorMessage: e,
              },
            }),
          );
        }
      }
    };
  return (
    <div>
      {N.length ? (
        <div
          className={joinClassNames(
            "flex items-center justify-start gap-2 flex-wrap mb-2",
          )}
        >
          {N.map((e) => (
            <AttachmentAndImageViewer
              attachmentFile={e}
              onRemove={() => _(N.filter((t) => t.id !== e.id))}
              onPasteAsText={() =>
                ((e) => {
                  let t = e.text || "",
                    n = O.current,
                    s = n?.selectionStart,
                    a = n?.selectionEnd;
                  _(N.filter((t) => t.id !== e.id));
                  if (void 0 !== s && void 0 !== a) {
                    C(A.slice(0, s) + t + A.slice(a));
                    setTimeout(() => {
                      O.current?.focus();
                      O.current?.setSelectionRange(s, s + t.length);
                    }, 300);
                    return;
                  }
                  C(t);
                  setTimeout(() => {
                    O.current?.focus();
                    let e = O.current?.value.length || 0;
                    O.current?.setSelectionRange(e, e);
                    O.current?.scrollTo?.(0, O.current.scrollHeight);
                  }, 300);
                })(e)
              }
              key={e.id}
            />
          ))}
        </div>
      ) : null}
      <div className="flex items-end justify-center gap-2">
        <div className=" flex items-center justify-center h-[36px]">
          <UploadDocumentButtonView
            onAttachmentsParsed={(e) => {
              _((t) => [...t, ...e]);
            }}
          />
        </div>
        <ReactTextareaAutosizeReactTextareaAutosize
          data-element-id="simple-chat-message-input"
          className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl w-full resize-none max-h-[200px] sm:text-sm"
          ref={O}
          autoFocus={true}
          placeholder={k({
            id: "Dqo8sL",
          })}
          value={A}
          onChange={(e) => C(e.target.value)}
          disabled={disabled}
          onPaste={T}
          onKeyDown={(e) => {
            if (!("Enter" !== e.key || e.shiftKey)) {
              e.preventDefault();
              S();
            }
            "Escape" === e.key && 0 === A.length && onEscapeWithoutContent?.();
          }}
        />
        <ThemedButton
          data-element-id="simple-chat-send-button"
          className="h-[36px]"
          disabled={disabled}
          type="submit"
          onClick={() => {
            S();
          }}
        >
          <Trans id="JlFcis" />
        </ThemedButton>
        {showRegenerate ? (
          <ThemedButton
            data-element-id="simple-chat-regenerate-button"
            disabled={disabled}
            type="submit"
            onClick={onRegenerate}
            data-tooltip-id="global"
            data-tooltip-content={k({
              id: "6exX-8",
            })}
          >
            <RepeatIcon className="w-5 h-5" />
          </ThemedButton>
        ) : null}
      </div>
    </div>
  );
});
export {
  AttachmentContentBuildersApi,
  ChatStorageSection8,
  ChatUtilitiesApi,
  LoadingSpinnerApi,
};
export { UploadDocumentButtonView };
export { DocumentUploadAndTextInput };
