import type { ComponentProps } from "react";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { ImageContentBlock } from "../chat/conversation/ImageContentBlock.tsx";
import { Trans } from "@lingui/react";

import { Highlight } from "../chat/conversation/Highlight.tsx";
import { ToolboxChipList } from "./ui/ToolboxChipList.tsx";

function ToolboxCodeChip(props: ComponentProps<"code">) {
  return (
    <code
      className="text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded px-1.5 py-0.5 max-w-full break-all"
      {...props}
    />
  );
}

export function ToolboxInputDetails({ input, language }: { input: any; language: string }) {
  const packages = language === "python" ? input.packages : input.libraries;
  const packageNames = Array.isArray(packages)
    ? packages.filter((item) => typeof item == "string")
    : [];
  const filteredAttachmentIDs = Array.isArray(input.attachmentIDs)
    ? input.attachmentIDs.filter((attachmentID: string) => typeof attachmentID == "string")
    : [];
  const minWidth = `${String(input.code.split("\n").length).length + 2}ch`;
  const dtClassName = "text-gray-500 dark:text-gray-400";
  return (
    <div className="min-w-0">
      <div className="space-y-3 px-4 py-3 text-xs">
        {typeof input.task_description == "string" && input.task_description.trim() ? (
          <p className="text-gray-900 dark:text-gray-100 text-sm leading-6 break-words">
            {input.task_description}
          </p>
        ) : null}
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2">
          {filteredAttachmentIDs.length ? (
            <>
              <dt className="text-gray-500 dark:text-gray-400">
                <Trans id="Files" />
              </dt>
              <ToolboxChipList>
                {filteredAttachmentIDs.map((attachmentID: string) => (
                  <ImageContentBlock attachmentID={attachmentID} inline={true} key={attachmentID} />
                ))}
              </ToolboxChipList>
            </>
          ) : null}
          {packageNames.length ? (
            <>
              <dt className="text-gray-500 dark:text-gray-400">
                {language === "python" ? <Trans id="Packages" /> : <Trans id="Libraries" />}
              </dt>
              <ToolboxChipList>
                {packageNames.map((item) => (
                  <ToolboxCodeChip key={item}>{item}</ToolboxCodeChip>
                ))}
              </ToolboxChipList>
            </>
          ) : null}
          {typeof input.session_id == "string" && input.session_id ? (
            <>
              <dt className="text-gray-500 dark:text-gray-400">
                <Trans id="Session" />
              </dt>
              <dd className="min-w-0 break-all font-mono text-gray-700 dark:text-gray-200">
                {input.session_id}
              </dd>
            </>
          ) : null}
        </dl>
      </div>
      <div className="flex justify-between items-center border-t border-gray-200 px-4 py-1 dark:border-gray-700">
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
          {language === "python" ? "Python" : "JavaScript"}
        </span>
        <CopyContentButton content={input.code} />
      </div>
      <div className="overflow-auto bg-gray-50 max-h-96 dark:bg-gray-900/50" dir="ltr">
        <Highlight
          language={language}
          showLineNumbers={true}
          wrapLongLines={true}
          lineNumberStyle={{
            minWidth,
            textIndent: 0,
          }}
          lineProps={{
            style: {
              display: "block",
              paddingLeft: minWidth,
              textIndent: `-${minWidth}`,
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
        </Highlight>
      </div>
    </div>
  );
}
