import { type PopoverTriggerProps, PopoverTrigger } from "../../../shared/ui/PopoverTrigger.tsx";
import { FolderOpenIcon } from "./FolderOpenIcon.tsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.tsx";

import { ProjectInfoSummary } from "./ProjectInfoSummary.tsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { MemoryDetailDialog } from "../../agents/MemoryDetailDialog.tsx";

import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { getMemoryTitleAndDescription } from "../../agents/memoryCommandRuntimeHelpers.ts";
import { useUserMemories } from "../../../services/sync/useUserMemories.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { Popover } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";

import { ChatTitleMenuItem } from "../ui/ChatTitleMenuItem.tsx";
import { ChatTitleText } from "../ui/ChatTitleText.tsx";
import { ItemsPopoverCard } from "../../../shared/ui/menus/ItemsPopoverCard.tsx";

import { PopoverEmptyNote } from "../../../shared/ui/text/PopoverEmptyNote.tsx";

import type { Folder } from "../../../shared/types";

interface ProjectInfoProps {
  folder: Folder;
  onEditFolderName: () => void;
  onNewChatInFolder: () => void;
  findCharacterByID: (assignedAgentID: string) => any;
  showSettingsAndDetails?: boolean;
  showMemories?: boolean;
}

export function ProjectInfo({
  folder,
  onEditFolderName,
  onNewChatInFolder,
  findCharacterByID,
  showSettingsAndDetails = true,
  showMemories = false,
}: ProjectInfoProps) {
  const { getModelInfo } = useInstalledModels();
  const chatRuntimeContext = useChatRuntimeContext();
  const isModelSettingsEnabled = isChatFeatureEnabled(
    "modelSettings",
    chatRuntimeContext.serverHostConfig?.chatFeatures,
  );
  const { getMemoriesByEntity } = useUserMemories();
  const [memory, setMemory] = useState<any>(null);
  const projectMemories = useMemo(
    () =>
      showMemories
        ? getMemoriesByEntity({
            entity: "project",
            entityID: folder?.id,
          }).map((memory) => ({
            memory,
            metadata: getMemoryTitleAndDescription(memory),
          }))
        : [],
    [folder?.id, getMemoriesByEntity, showMemories],
  );
  const settings = folder.settings || {};
  const systemMessage = settings.systemMessage || "";
  const model = isModelSettingsEnabled ? settings.model : null;
  const assignedAgentID = settings.assignedAgentID;
  const files = settings.files || [];
  const dynamicContextEndpoints = settings.dynamicContextEndpoints || [];
  const modelInfo = model ? getModelInfo(model) : null;
  const character = assignedAgentID ? findCharacterByID(assignedAgentID) : null;
  const projectInstructions =
    systemMessage ||
    model ||
    assignedAgentID ||
    files.length > 0 ||
    dynamicContextEndpoints.length > 0;
  const visibleMemories = showMemories ? projectMemories : [];
  const hasProjectContext = projectInstructions || visibleMemories.length > 0;
  return (
    <>
      <Popover className="relative">
        {({ open, close }) => (
          <>
            <ProjectInfoButton data-element-id="project-info-button">
              {open ? (
                <FolderOpenIcon
                  className="dark:text-slate-400 text-slate-500 h-5 w-5 flex-shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <FolderFilledIcon
                  className="dark:text-slate-400 text-slate-500 h-5 w-5 flex-shrink-0"
                  aria-hidden="true"
                />
              )}
              <ChatTitleText>
                {localizeExamplesFolderTitle(folder) || i18n._("Untitled Project")}
              </ChatTitleText>
            </ProjectInfoButton>
            <ItemsPopoverCard
              data-element-id="project-info-panel"
              anchor="bottom start"
              className="[--anchor-gap:4px] w-[320px]"
            >
              <div className="flex flex-col justify-center">
                {showSettingsAndDetails ? (
                  <ChatTitleMenuItem
                    icon={<EditPencilIcon className="w-[18px] h-[18px]" />}
                    data-element-id="project-info-settings-button"
                    onClick={() => {
                      close();
                      onEditFolderName?.();
                    }}
                  >
                    <Trans id="Project settings" />
                  </ChatTitleMenuItem>
                ) : null}
                <ChatTitleMenuItem
                  icon={<PlusIcon className="w-[18px] h-[18px]" />}
                  data-element-id="project-info-new-chat-button"
                  onClick={() => {
                    close();
                    onNewChatInFolder?.();
                  }}
                >
                  <Trans id="New chat in folder" />
                </ChatTitleMenuItem>
              </div>
              {showSettingsAndDetails ? (
                <>
                  <span className="my-2 w-full h-px flex bg-slate-200 dark:bg-slate-700" />
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-medium px-2 tracking-tight pt-2">
                    <Trans id="Details" />
                  </p>
                  {hasProjectContext ? (
                    <ProjectInfoSummary
                      systemMessage={systemMessage}
                      model={model}
                      modelInfo={modelInfo}
                      character={character}
                      files={files}
                      visibleMemories={visibleMemories}
                      setMemory={setMemory}
                      dynamicContextEndpoints={dynamicContextEndpoints}
                    />
                  ) : (
                    <PopoverEmptyNote>
                      <Trans id="No project settings configured" />
                    </PopoverEmptyNote>
                  )}
                </>
              ) : null}
            </ItemsPopoverCard>
          </>
        )}
      </Popover>
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(open) => {
          if (!open) {
            setMemory(null);
          }
        }}
      />
    </>
  );
}

function ProjectInfoButton(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      variant="toolbarLight"
      className="inline-flex items-center justify-center dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg transition-colors p-2 cursor-default focus-visible:outline-offset-2 gap-x-1.5"
      {...props}
    />
  );
}
