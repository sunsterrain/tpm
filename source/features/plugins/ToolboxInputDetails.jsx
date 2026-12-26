import { Box } from "../../shared/ui/Box.jsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.jsx";
import { ImageContentBlock } from "../chat/conversation/ImageContentBlock.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Highlight } from "../chat/conversation/Highlight.jsx";
import { ToolboxChipList } from "./ui/ToolboxChipList.jsx";
import {
  FilesSection,
  ToolboxCodeArea,
  ToolboxCodeChip,
  ToolboxCodeHeader,
  ToolboxSessionDetails,
  ToolboxSessionValue,
  ToolboxTaskDescription,
} from "./ToolboxInputDetailsElements.jsx";

export function ToolboxInputDetails({ input, language }) {
  const packages = language === "python" ? input.packages : input.libraries;
  const packageNames = Array.isArray(packages)
    ? packages.filter((item) => typeof item == "string")
    : [];
  const filteredAttachmentIDs = Array.isArray(input.attachmentIDs)
    ? input.attachmentIDs.filter((attachmentID) => typeof attachmentID == "string")
    : [];
  const minWidth = `${String(input.code.split("\n").length).length + 2}ch`;
  const dtClassName = "text-gray-500 dark:text-gray-400";
  return (
    <Stack minZero>
      <FilesSection>
        {typeof input.task_description == "string" && input.task_description.trim() ? (
          <ToolboxTaskDescription>{input.task_description}</ToolboxTaskDescription>
        ) : null}
        <ToolboxSessionDetails>
          {filteredAttachmentIDs.length ? (
            <>
              <Box as="dt" tone="grayMuted">
                <Trans id="sER-bs" /* Files */ />
              </Box>
              <ToolboxChipList>
                {filteredAttachmentIDs.map((attachmentID) => (
                  <ImageContentBlock attachmentID={attachmentID} inline={true} key={attachmentID} />
                ))}
              </ToolboxChipList>
            </>
          ) : null}
          {packageNames.length ? (
            <>
              <Box as="dt" tone="grayMuted">
                {language === "python" ? (
                  <Trans id="IzOaIb" /* Packages */ />
                ) : (
                  <Trans id="o2Ucvk" /* Libraries */ />
                )}
              </Box>
              <ToolboxChipList>
                {packageNames.map((item) => (
                  <ToolboxCodeChip key={item}>{item}</ToolboxCodeChip>
                ))}
              </ToolboxChipList>
            </>
          ) : null}
          {typeof input.session_id == "string" && input.session_id ? (
            <>
              <Box as="dt" tone="grayMuted">
                <Trans id="CqO9qC" /* Session */ />
              </Box>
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
      </ToolboxCodeArea>
    </Stack>
  );
}
