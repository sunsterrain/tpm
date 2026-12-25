import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import "../ChatPage.jsx";
import { ImageContentBlock } from "../chat/ImageContentBlock.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";

import { Text } from "../components/ui/Text.jsx";
import { Highlight as SharedHighlight } from "../Highlight.jsx";

import { ToolboxChipList } from "../components/common/ToolboxChipList.jsx";
import {
  FilesSection,
  ToolboxCodeArea,
  ToolboxCodeChip,
  ToolboxCodeHeader,
  ToolboxSessionDetails,
  ToolboxSessionValue,
  ToolboxTaskDescription,
} from "./ToolboxCodeInputElements.jsx";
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
  const minWidth = `${String(input.code.split("\n").length).length + 2}ch`;
  const dtClassName = "text-gray-500 dark:text-gray-400";
  return (
    <Stack minZero>
      <FilesSection>
        {typeof input.task_description == "string" &&
        input.task_description.trim() ? (
          <ToolboxTaskDescription>
            {input.task_description}
          </ToolboxTaskDescription>
        ) : null}
        <ToolboxSessionDetails>
          {filteredAttachmentIDs.length ? (
            <>
              <dt className={dtClassName}>
                <Trans id="sER-bs" /* Files */ />
              </dt>
              <ToolboxChipList>
                {filteredAttachmentIDs.map((attachmentID) => (
                  <ImageContentBlock
                    attachmentID={attachmentID}
                    inline={true}
                    key={attachmentID}
                  />
                ))}
              </ToolboxChipList>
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
              <ToolboxChipList>
                {items.map((item) => (
                  <ToolboxCodeChip key={item}>{item}</ToolboxCodeChip>
                ))}
              </ToolboxChipList>
            </>
          ) : null}
          {typeof input.session_id == "string" && input.session_id ? (
            <>
              <dt className={dtClassName}>
                <Trans id="CqO9qC" /* Session */ />
              </dt>
              <ToolboxSessionValue>{input.session_id}</ToolboxSessionValue>
            </>
          ) : null}
        </ToolboxSessionDetails>
      </FilesSection>
      <ToolboxCodeHeader>
        <Text scale="xs" weight="medium" tone="grayMuted">
          {language === "python" ? "Python" : "JavaScript"}
        </Text>
        <CopyContentButton content={input.code} />
      </ToolboxCodeHeader>
      <ToolboxCodeArea dir="ltr">
        <SharedHighlight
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
        </SharedHighlight>
      </ToolboxCodeArea>
    </Stack>
  );
}
