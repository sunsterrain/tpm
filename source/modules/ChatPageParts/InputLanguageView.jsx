import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Highlight } from "../ChatPage.jsx";
import { ImageContentBlock } from "../chat/ImageContentBlock.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function InputLanguageView({ input: input2, language }) {
  let value = "python" === language ? input2.packages : input2.libraries,
    items = Array.isArray(value)
      ? value.filter((item) => "string" == typeof item)
      : [],
    items2 = Array.isArray(input2.attachmentIDs)
      ? input2.attachmentIDs.filter(
          (attachmentID) => "string" == typeof attachmentID,
        )
      : [],
    text = `${String(input2.code.split("\n").length).length + 2}ch`,
    text2 = "text-gray-500 dark:text-gray-400";
  return (
    <Stack minZero>
      <Stack space="3" px="4" py="3" textSize="xs">
        {"string" == typeof input2.task_description &&
        input2.task_description.trim() ? (
          <p className="break-words text-sm leading-6 text-gray-900 dark:text-gray-100">
            {input2.task_description}
          </p>
        ) : null}
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2">
          {items2.length ? (
            <ReactJsxRuntime.Fragment>
              <dt className={text2}>
                <Trans id="sER-bs" />
              </dt>
              <dd className="flex min-w-0 flex-wrap gap-1.5">
                {items2.map((item) => (
                  <ImageContentBlock
                    attachmentID={item}
                    inline={true}
                    key={item}
                  />
                ))}
              </dd>
            </ReactJsxRuntime.Fragment>
          ) : null}
          {items.length ? (
            <ReactJsxRuntime.Fragment>
              <dt className={text2}>
                {"python" === language ? (
                  <Trans id="IzOaIb" />
                ) : (
                  <Trans id="o2Ucvk" />
                )}
              </dt>
              <dd className="flex min-w-0 flex-wrap gap-1.5">
                {items.map((item) => (
                  <code
                    className="max-w-full break-all rounded bg-gray-100 px-1.5 py-0.5 text-gray-700 dark:bg-gray-800 dark:text-gray-200"
                    key={item}
                  >
                    {item}
                  </code>
                ))}
              </dd>
            </ReactJsxRuntime.Fragment>
          ) : null}
          {"string" == typeof input2.session_id && input2.session_id ? (
            <ReactJsxRuntime.Fragment>
              <dt className={text2}>
                <Trans id="CqO9qC" />
              </dt>
              <dd className="min-w-0 break-all font-mono text-gray-700 dark:text-gray-200">
                {input2.session_id}
              </dd>
            </ReactJsxRuntime.Fragment>
          ) : null}
        </dl>
      </Stack>
      <Stack
        layout="row"
        align="center"
        justify="between"
        borderTop
        className="border-gray-200"
        px="4"
        py="1"
        extraClassName="dark:border-gray-700"
      >
        <Text scale="xs" weight="medium" tone="grayMuted">
          {"python" === language ? "Python" : "JavaScript"}
        </Text>
        <CopyContentButton content={input2.code} />
      </Stack>
      <div
        className="max-h-96 overflow-auto bg-gray-50 dark:bg-gray-900/50"
        dir="ltr"
      >
        <Highlight.U
          language={language}
          showLineNumbers={true}
          wrapLongLines={true}
          lineNumberStyle={{
            minWidth: text,
            textIndent: 0,
          }}
          lineProps={{
            style: {
              display: "block",
              paddingLeft: text,
              textIndent: `-${text}`,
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
    </Stack>
  );
}
