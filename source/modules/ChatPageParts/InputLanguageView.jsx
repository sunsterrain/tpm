import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Highlight } from "../ChatPage.jsx";
import { ImageContentBlock } from "../chat/ImageContentBlock.jsx";
import { Trans } from "@lingui/react";
export function InputLanguageView({ input: input2, language }) {
  let s = "python" === language ? input2.packages : input2.libraries,
    a = Array.isArray(s) ? s.filter((e) => "string" == typeof e) : [],
    n = Array.isArray(input2.attachmentIDs)
      ? input2.attachmentIDs.filter((e) => "string" == typeof e)
      : [],
    i = `${String(input2.code.split("\n").length).length + 2}ch`,
    r = "text-gray-500 dark:text-gray-400";
  return (
    <div className="min-w-0">
      <div className="space-y-3 px-4 py-3 text-xs">
        {"string" == typeof input2.task_description &&
        input2.task_description.trim() ? (
          <p className="break-words text-sm leading-6 text-gray-900 dark:text-gray-100">
            {input2.task_description}
          </p>
        ) : null}
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2">
          {n.length ? (
            <ReactJsxRuntime.Fragment>
              <dt className={r}>
                <Trans id="sER-bs" />
              </dt>
              <dd className="flex min-w-0 flex-wrap gap-1.5">
                {n.map((e) => (
                  <ImageContentBlock attachmentID={e} inline={true} key={e} />
                ))}
              </dd>
            </ReactJsxRuntime.Fragment>
          ) : null}
          {a.length ? (
            <ReactJsxRuntime.Fragment>
              <dt className={r}>
                {"python" === language ? (
                  <Trans id="IzOaIb" />
                ) : (
                  <Trans id="o2Ucvk" />
                )}
              </dt>
              <dd className="flex min-w-0 flex-wrap gap-1.5">
                {a.map((e) => (
                  <code
                    className="max-w-full break-all rounded bg-gray-100 px-1.5 py-0.5 text-gray-700 dark:bg-gray-800 dark:text-gray-200"
                    key={e}
                  >
                    {e}
                  </code>
                ))}
              </dd>
            </ReactJsxRuntime.Fragment>
          ) : null}
          {"string" == typeof input2.session_id && input2.session_id ? (
            <ReactJsxRuntime.Fragment>
              <dt className={r}>
                <Trans id="CqO9qC" />
              </dt>
              <dd className="min-w-0 break-all font-mono text-gray-700 dark:text-gray-200">
                {input2.session_id}
              </dd>
            </ReactJsxRuntime.Fragment>
          ) : null}
        </dl>
      </div>
      <div className="flex items-center justify-between border-t border-gray-200 px-4 py-1 dark:border-gray-700">
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
          {"python" === language ? "Python" : "JavaScript"}
        </span>
        <CopyContentButton content={input2.code} />
      </div>
      <div
        className="max-h-96 overflow-auto bg-gray-50 dark:bg-gray-900/50"
        dir="ltr"
      >
        <Highlight.U
          language={language}
          showLineNumbers={true}
          wrapLongLines={true}
          lineNumberStyle={{
            minWidth: i,
            textIndent: 0,
          }}
          lineProps={{
            style: {
              display: "block",
              paddingLeft: i,
              textIndent: `-${i}`,
              overflowWrap: "anywhere",
            },
          }}
          customStyle={{
            margin: 0,
            padding: "1rem",
            borderRadius: 0,
            background: "transparent",
            fontSize: "0.75rem",
            lineHeight: "1.6",
          }}
        >
          {input2.code}
        </Highlight.U>
      </div>
    </div>
  );
}
