import { type ComponentProps, type Dispatch, type SetStateAction, useMemo } from "react";
import { FolderFilledIcon } from "../../shared/icons/FolderFilledIcon.tsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";
import { GlobeIcon } from "../../shared/icons/GlobeIcon.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { formatDistanceToNow } from "date-fns";
import { useUserCharacters } from "./useUserCharacters.ts";
import { getMemoryTitleAndDescription } from "./memoryCommandRuntimeHelpers.ts";
import { localizeExamplesFolderTitle } from "../chat/history/ExamplesFolderLocalization.ts";

import { MemoryTagChip } from "./ui/MemoryTagChip.tsx";

import { useFolderList } from "../chat/history/chatListPreferences.ts";
import type { Folder } from "../../shared/types";

function MemoryDialogBody(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-xl mt-4 px-4 py-3 overflow-y-auto custom-scrollbar bg-slate-50 dark:bg-white/5 max-h-[50vh]"
      {...props}
    />
  );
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
  if (memory?.scope === "global") scopeName = i18n._("Global");
  else if (memory?.scope === "agent") {
    const memoryAgent = [...(userCharacters || []), ...systemCharacters].find(
      (item) => item?.id === memory.entityID,
    );
    scopeName = memoryAgent?.title || memoryAgent?.id || i18n._("Unknown");
  } else if (memory?.scope === "project") {
    const memoryFolder = (folderList || []).find(
      (folder: Folder) => folder?.id === memory.entityID,
    );
    scopeName = localizeExamplesFolderTitle(memoryFolder!) || memoryFolder?.id || i18n._("Unknown");
  }
  return (
    <AppDialog data-element-id="memory-detail-dialog" open={open} setOpen={setOpen} size="lg">
      <div className="flex items-start gap-3">
        <div
          className={`flex items-center justify-center shrink-0 rounded-xl h-10 w-10 ${option.className ?? ""}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-white">
            {memoryTitleAndDescription.title}
          </h3>
          <div className="flex flex-wrap mt-2 items-center gap-x-2 gap-y-1">
            {scopeName ? <MemoryTagChip>{scopeName}</MemoryTagChip> : null}
            {updatedLabel ? (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                <Trans
                  id="Updated {updatedLabel}"
                  values={{
                    updatedLabel,
                  }}
                />
              </span>
            ) : null}
          </div>
        </div>
      </div>
      <MemoryDialogBody>
        {memory ? (
          <p className="text-slate-800 dark:text-slate-200 text-sm leading-relaxed whitespace-pre-line">
            {memory.detail}
          </p>
        ) : null}
      </MemoryDialogBody>
    </AppDialog>
  );
}
