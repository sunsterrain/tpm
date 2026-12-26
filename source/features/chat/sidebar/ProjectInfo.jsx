import { ProjectInfoSummary } from "./ProjectInfoSummary.jsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { MemoryDetailDialog } from "../../agents/MemoryDetailDialog.jsx";

import { PlusIcon } from "../../../shared/icons/PlusIcon.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { getMemoryTitleAndDescription } from "../../agents/memoryCommandRuntimeHelpers.ts";
import { useUserMemories } from "../../../services/sync/useUserMemories.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { Popover } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";

import { Column } from "../../../shared/ui/Column.jsx";

import { ChatTitleMenuItem } from "../ui/ChatTitleMenuItem.jsx";
import { ChatTitleText } from "../ui/ChatTitleText.jsx";
import { ItemsPopoverCard } from "../../../shared/ui/menus/ItemsPopoverCard.jsx";

import { PopoverEmptyNote } from "../../../shared/ui/text/PopoverEmptyNote.jsx";

import {
  DetailsText,
  ProjectFolderIcon,
  ProjectFolderOpenIcon,
  ProjectInfoButton,
  ProjectInfoDivider,
} from "./ProjectInfoElements.jsx";

export function ProjectInfo({
  folder,
  onEditFolderName,
  onNewChatInFolder,
  findCharacterByID,
  showSettingsAndDetails = true,
  showMemories = false,
}) {
  const { getModelInfo } = useInstalledModels();
  const chatRuntimeContext = useChatRuntimeContext();
  const isModelSettingsEnabled = isChatFeatureEnabled(
    "modelSettings",
    chatRuntimeContext.serverHostConfig?.chatFeatures,
  );
  const { getMemoriesByEntity } = useUserMemories();
  const [memory, setMemory] = useState(null);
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
                <ProjectFolderOpenIcon aria-hidden="true" />
              ) : (
                <ProjectFolderIcon aria-hidden="true" />
              )}
              <ChatTitleText>
                {localizeExamplesFolderTitle(folder) ||
                  i18n._({
                    id: "-8C1tw" /* Untitled Project */,
                  })}
              </ChatTitleText>
            </ProjectInfoButton>
            <ItemsPopoverCard
              data-element-id="project-info-panel"
              anchor="bottom start"
              anchorGap="4"
              className="w-[320px]"
            >
              <Column justify="center">
                {showSettingsAndDetails ? (
                  <ChatTitleMenuItem
                    icon={<EditPencilIcon className="w-[18px] h-[18px]" />}
                    data-element-id="project-info-settings-button"
                    onClick={() => {
                      close();
                      onEditFolderName?.();
                    }}
                  >
                    <Trans id="jXsah0" /* Project settings */ />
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
                  <Trans id="j7PcTp" /* New chat in folder */ />
                </ChatTitleMenuItem>
              </Column>
              {showSettingsAndDetails ? (
                <>
                  <ProjectInfoDivider />
                  <DetailsText>
                    <Trans id="URmyfc" /* Details */ />
                  </DetailsText>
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
                      <Trans id="notA-r" /* No project settings configured */ />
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
