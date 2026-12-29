import { Box } from "../../shared/ui/Box.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { ImageContentBlock } from "../chat/conversation/ImageContentBlock.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Highlight } from "../chat/conversation/Highlight.tsx";
import { ToolboxChipList } from "./ui/ToolboxChipList.tsx";
import { CodeText } from "../../shared/ui/CodeText.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function FilesSection(props: StackProps) {
  return <Stack space="3" px="4" py="3" textSize="xs" {...props} />;
}

function ToolboxTaskDescription(props: TextProps) {
  return <Paragraph tone="grayStrongSoft" scale="sm" leading="6" breakWords {...props} />;
}

function ToolboxSessionDetails(props: ComponentProps<"dl">) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2" {...props} />
  );
}

function ToolboxCodeChip(props: TextProps) {
  return (
    <CodeText
      tone="grayBody"
      fill="grayLight"
      rounded="base"
      px="1.5"
      py="0.5"
      maxWidth="full"
      breakAll
      {...props}
    />
  );
}

function ToolboxSessionValue(props: ComponentProps<"dd">) {
  return <dd className="min-w-0 break-all font-mono text-gray-700 dark:text-gray-200" {...props} />;
}

function ToolboxCodeHeader(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      borderTop
      line="light"
      px="4"
      py="1"
      extraClassName="dark:border-gray-700"
      {...props}
    />
  );
}

function ToolboxCodeArea(props: StackProps) {
  return (
    <Box overflow="auto" fill="grayFaint" className="max-h-96 dark:bg-gray-900/50" {...props} />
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
                {filteredAttachmentIDs.map((attachmentID: string) => (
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
