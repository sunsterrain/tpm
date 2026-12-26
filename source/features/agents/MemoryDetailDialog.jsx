import { FolderFilledIcon } from "../../shared/icons/FolderFilledIcon.jsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { GlobeIcon } from "../../shared/icons/GlobeIcon.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { formatDistanceToNow } from "date-fns";
import { useUserCharacters } from "./useUserCharacters.js";
import { useMemo } from "react";
import { getMemoryTitleAndDescription } from "./memoryCommandRuntimeHelpers.js";
import { localizeExamplesFolderTitle } from "../chat/history/ExamplesFolderLocalization.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { MemoryTagChip } from "./ui/MemoryTagChip.jsx";
import {
  MemoryDetailText,
  MemoryDialogBody,
  MemoryDialogTitle,
  MemoryUpdatedRow,
} from "./MemoryDetailDialogElements.jsx";
import { useFolderList } from "../chat/history/chatListPreferences.js";

const SCOPE_DETAILS = {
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

function getUpdatedLabel(updatedAt) {
  if (!updatedAt) return "";
  const date = new Date(updatedAt);
  return Number.isNaN(date.getTime())
    ? ""
    : formatDistanceToNow(date, {
        addSuffix: true,
      });
}

export function MemoryDetailDialog({ memory, open, setOpen }) {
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
    const memoryFolder = (folderList || []).find((folder) => folder?.id === memory.entityID);
    scopeName =
      localizeExamplesFolderTitle(memoryFolder) ||
      memoryFolder?.id ||
      i18n._({
        id: "Ef7StM" /* Unknown */,
      });
  }
  return (
    <AppDialog data-element-id="memory-detail-dialog" open={open} setOpen={setOpen} size="lg">
      <Row align="start" gap="3">
        <CenteredRow noShrink rounded="xl" className={`h-10 w-10 ${option.className}`}>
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
