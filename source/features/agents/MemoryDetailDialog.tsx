import { FolderFilledIcon } from "../../shared/icons/FolderFilledIcon.tsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";
import { GlobeIcon } from "../../shared/icons/GlobeIcon.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { formatDistanceToNow } from "date-fns";
import { useUserCharacters } from "./useUserCharacters.ts";
import { useMemo } from "react";
import { getMemoryTitleAndDescription } from "./memoryCommandRuntimeHelpers.ts";
import { localizeExamplesFolderTitle } from "../chat/history/ExamplesFolderLocalization.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { MemoryTagChip } from "./ui/MemoryTagChip.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import { useFolderList } from "../chat/history/chatListPreferences.ts";
import type { Folder } from "../../shared/types";
import type { Dispatch, SetStateAction, ComponentProps } from "react";

function MemoryDialogTitle(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      level={3}
      scale="lg"
      weight="semibold"
      className="leading-snug"
      tone="strong"
      {...props}
    />
  );
}

function MemoryUpdatedRow(props: StackProps) {
  return <WrappingRow mt="2" align="center" gapX="2" gapY="1" {...props} />;
}

function MemoryDialogBody(props: StackProps) {
  return (
    <Stack
      rounded="xl"
      mt="4"
      px="4"
      py="3"
      overflow="yAuto"
      scrollbar
      fill="mist"
      className="max-h-[50vh]"
      {...props}
    />
  );
}

function MemoryDetailText(props: TextProps) {
  return <Paragraph tone="ink" scale="sm" leading="relaxed" preLine {...props} />;
}

const SCOPE_DETAILS: Record<string, any> = {
  global: {
    Icon: GlobeIcon,
    className: "bg-green-50 text-green-500 dark:bg-green-500/10",
  },
  agent: {
    Icon: ChatbotIcon,
    className: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
  project: {
    Icon: FolderFilledIcon,
    className: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
};

function getUpdatedLabel(updatedAt: string | number | Date) {
  if (!updatedAt) return "";
  const date = new Date(updatedAt);
  return Number.isNaN(date.getTime())
    ? ""
    : formatDistanceToNow(date, {
        addSuffix: true,
      });
}

interface MemoryDetailDialogProps {
  memory: any;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export function MemoryDetailDialog({ memory, open, setOpen }: MemoryDetailDialogProps) {
  const memoryTitleAndDescription = useMemo(() => getMemoryTitleAndDescription(memory), [memory]);
  const [userCharacters] = useUserCharacters(null);
  const [folderList] = useFolderList([]);
  const chatRuntimeContext = useChatRuntimeContext();
  const systemCharacters = chatRuntimeContext?.serverHostConfig?.systemCharacters || [];
  const updatedLabel = getUpdatedLabel(memory?.updatedAt);
  const option = SCOPE_DETAILS[memory?.scope] || SCOPE_DETAILS.global;
  const Icon = option.Icon;
  let scopeName = "";
  if (memory?.scope === "global")
    scopeName = i18n._({
      id: "2GT3Hf" /* Global */,
    });
  else if (memory?.scope === "agent") {
    const memoryAgent = [...(userCharacters || []), ...systemCharacters].find(
      (item) => item?.id === memory.entityID,
    );
    scopeName =
      memoryAgent?.title ||
      memoryAgent?.id ||
      i18n._({
        id: "Ef7StM" /* Unknown */,
      });
  } else if (memory?.scope === "project") {
    const memoryFolder = (folderList || []).find(
      (folder: Folder) => folder?.id === memory.entityID,
    );
    scopeName =
      localizeExamplesFolderTitle(memoryFolder!) ||
      memoryFolder?.id ||
      i18n._({
        id: "Ef7StM" /* Unknown */,
      });
  }
  return (
    <AppDialog data-element-id="memory-detail-dialog" open={open} setOpen={setOpen} size="lg">
      <Row align="start" gap="3">
        <CenteredRow noShrink rounded="xl" box="10" className={option.className}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </CenteredRow>
        <Stack minZero grow>
          <MemoryDialogTitle>{memoryTitleAndDescription.title}</MemoryDialogTitle>
          <MemoryUpdatedRow>
            {scopeName ? <MemoryTagChip>{scopeName}</MemoryTagChip> : null}
            {updatedLabel ? (
              <Text scale="xs" tone="soft">
                <Trans
                  id="arb7Bd"
                  /* Updated {updatedLabel} */ values={{
                    updatedLabel,
                  }}
                />
              </Text>
            ) : null}
          </MemoryUpdatedRow>
        </Stack>
      </Row>
      <MemoryDialogBody>
        {memory ? <MemoryDetailText>{memory.detail}</MemoryDetailText> : null}
      </MemoryDialogBody>
    </AppDialog>
  );
}
