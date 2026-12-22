import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import "../ChatPage.jsx";
import { ImageContentBlock } from "../chat/ImageContentBlock.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Highlight as SharedHighlight } from "../Highlight.jsx";
export function ToolboxCodeInput({ input, language }) {
  const packages = language === "python" ? input.packages : input.libraries;
  const items = Array.isArray(packages)
    ? packages.filter((item) => typeof item == "string")
    : [];
  const filteredAttachmentIDs = Array.isArray(input.attachmentIDs)
    ? input.attachmentIDs.filter(
        (attachmentID) => typeof attachmentID == "string",
      )
    : [];
  const text = `${String(input.code.split("\n").length).length + 2}ch`;
  const dtClassName = "text-gray-500 dark:text-gray-400";
  return (
    <Stack minZero>
      <Stack space="3" px="4" py="3" textSize="xs">
        {typeof input.task_description == "string" &&
        input.task_description.trim() ? (
          <p className="break-words text-sm leading-6 text-gray-900 dark:text-gray-100">
            {input.task_description}
          </p>
        ) : null}
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2">
          {filteredAttachmentIDs.length ? (
            <>
              <dt className={dtClassName}>
                <Trans id="sER-bs" /* Files */ />
              </dt>
              <dd className="flex min-w-0 flex-wrap gap-1.5">
                {filteredAttachmentIDs.map((attachmentID) => (
                  <ImageContentBlock
                    attachmentID={attachmentID}
                    inline={true}
                    key={attachmentID}
                  />
                ))}
              </dd>
            </>
          ) : null}
          {items.length ? (
            <>
              <dt className={dtClassName}>
                {language === "python" ? (
                  <Trans id="IzOaIb" /* Packages */ />
                ) : (
                  <Trans id="o2Ucvk" /* Libraries */ />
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
            </>
          ) : null}
          {typeof input.session_id == "string" && input.session_id ? (
            <>
              <dt className={dtClassName}>
                <Trans id="CqO9qC" /* Session */ />
              </dt>
              <dd className="min-w-0 break-all font-mono text-gray-700 dark:text-gray-200">
                {input.session_id}
              </dd>
            </>
          ) : null}
        </dl>
      </Stack>
      <SplitRow
        borderTop
        className="border-gray-200"
        px="4"
        py="1"
        extraClassName="dark:border-gray-700"
      >
        <Text scale="xs" weight="medium" tone="grayMuted">
          {language === "python" ? "Python" : "JavaScript"}
        </Text>
        <CopyContentButton content={input.code} />
      </SplitRow>
      <div
        className="max-h-96 overflow-auto bg-gray-50 dark:bg-gray-900/50"
        dir="ltr"
      >
        <SharedHighlight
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
          {input.code}
        </SharedHighlight>
      </div>
    </Stack>
  );
}
