import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { MemoryDetailDialog } from "../../agents/MemoryDetailDialog.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { PlusIcon } from "../../../services/storage/ChatStorage.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.js";
import { getMemoryTitleAndDescription } from "../../agents/memoryCommandRuntimeHelpers.js";
import { useUserMemories } from "../../../services/sync/useUserMemories.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { Popover } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Text } from "../../../shared/ui/Text.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { ChatTitleMenuItem } from "../../../shared/ui/buttons/ChatTitleMenuItem.jsx";
import { ChatTitleText } from "../../../shared/ui/text/ChatTitleText.jsx";
import { ItemsPopoverCard } from "../../../shared/ui/menus/ItemsPopoverCard.jsx";
import { OverflowCountChip } from "../../../shared/ui/text/OverflowCountChip.jsx";
import { PopoverEmptyNote } from "../../../shared/ui/text/PopoverEmptyNote.jsx";
import { PopoverItemButton } from "../../../shared/ui/buttons/PopoverItemButton.jsx";
import { ProjectItemChip } from "../../../shared/ui/text/ProjectItemChip.jsx";
import { SmallSectionHeading } from "../../../shared/ui/layout/SmallSectionHeading.jsx";
import {
  DetailsText,
  ProjectFolderIcon,
  ProjectFolderOpenIcon,
  ProjectInfoButton,
  ProjectInfoDivider,
  ProjectInfoHint,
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
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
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
  const model = isChatFeatureEnabledResult ? settings.model : null;
  const assignedAgentID = settings.assignedAgentID;
  const files = settings.files || [];
  const dynamicContextEndpoints = settings.dynamicContextEndpoints || [];
  const modelInfo = model ? getModelInfo(model) : null;
  const character = assignedAgentID ? findCharacterByID(assignedAgentID) : null;
  const systemMessage2 =
    systemMessage ||
    model ||
    assignedAgentID ||
    files.length > 0 ||
    dynamicContextEndpoints.length > 0;
  const items = showMemories ? projectMemories : [];
  const _ = systemMessage2 || items.length > 0;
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
                    data-element-id="project-info-settings-button"
                    onClick={() => {
                      close();
                      onEditFolderName?.();
                    }}
                  >
                    <EditPencilIcon className="w-[18px] h-[18px]" />
                    <span>
                      <Trans id="jXsah0" /* Project settings */ />
                    </span>
                  </ChatTitleMenuItem>
                ) : null}
                <ChatTitleMenuItem
                  data-element-id="project-info-new-chat-button"
                  onClick={() => {
                    close();
                    onNewChatInFolder?.();
                  }}
                >
                  <PlusIcon className="w-[18px] h-[18px]" />
                  <span>
                    <Trans id="j7PcTp" /* New chat in folder */ />
                  </span>
                </ChatTitleMenuItem>
              </Column>
              {showSettingsAndDetails ? (
                <>
                  <ProjectInfoDivider />
                  <DetailsText>
                    <Trans id="URmyfc" /* Details */ />
                  </DetailsText>
                  {_ ? (
                    <Column gap="3" padding="2">
                      {systemMessage ? (
                        <Column cursor="default" gap="1.5">
                          <Text scale="xs" weight="semibold" tone="label">
                            <Trans
                              id="XC1WDF" /* Project context & instructions */
                            />
                          </Text>
                          <ProjectInfoHint>
                            <span className="line-clamp-3">
                              {systemMessage}
                            </span>
                          </ProjectInfoHint>
                        </Column>
                      ) : null}
                      {model ? (
                        <Column gap="1.5">
                          <Text scale="xs" weight="semibold" tone="label">
                            <Trans id="473JrP" /* Starting model */ />
                          </Text>
                          <Row gap="2" tone="label" textSize="xs">
                            <ModelAndProviderIcons model={model} size="size4" />
                            <Text truncate>{modelInfo?.title || model}</Text>
                          </Row>
                        </Column>
                      ) : null}
                      {character ? (
                        <Column gap="1.5">
                          <Text scale="xs" weight="semibold" tone="label">
                            <Trans id="c8gY9W" /* Assigned AI agent */ />
                          </Text>
                          <Row gap="2" tone="label" textSize="xs">
                            <ResolvedImageAndCharacterAvatar
                              character={character}
                              size="size4"
                            />
                            <Text truncate>
                              {character.title ||
                                character.name ||
                                i18n._({
                                  id: "NXcIL1" /* Unnamed agent */,
                                })}
                            </Text>
                          </Row>
                        </Column>
                      ) : null}
                      {files.length > 0 ? (
                        <div>
                          <SmallSectionHeading>
                            <Text scale="xs" weight="semibold" tone="label">
                              <Trans id="IK1rrU" /* Project documents */ />
                            </Text>
                            <Text tone="faint">({files.length})</Text>
                          </SmallSectionHeading>
                          <WrappingRow gap="1">
                            {files.slice(0, 3).map((file, index) => (
                              <ProjectItemChip key={file.id || index}>
                                {file.metadata?.name ||
                                  file.title ||
                                  i18n._({
                                    id: "9RmWt0" /* Unnamed file */,
                                  })}
                              </ProjectItemChip>
                            ))}
                            {files.length > 3 ? (
                              <OverflowCountChip px="1">
                                +{files.length - 3}
                              </OverflowCountChip>
                            ) : null}
                          </WrappingRow>
                        </div>
                      ) : null}
                      {items.length > 0 ? (
                        <div>
                          <SmallSectionHeading>
                            <span>
                              <Trans id="QCEzof" /* Memories */ />
                            </span>
                            <Text tone="faint">({items.length})</Text>
                          </SmallSectionHeading>
                          <Stack
                            as="ul"
                            data-element-id="project-info-memory-list"
                            scrollbar
                            className="max-h-[7.5rem]"
                            overflow="yAuto"
                          >
                            {items.map(({ memory, metadata }) => (
                              <li
                                data-element-id="project-info-memory-item"
                                data-element-key={memory.id}
                                key={memory.id}
                              >
                                <PopoverItemButton
                                  data-element-id="project-info-memory-button"
                                  type="button"
                                  title={metadata.title}
                                  onClick={() => setMemory(memory)}
                                >
                                  {metadata.title}
                                </PopoverItemButton>
                              </li>
                            ))}
                          </Stack>
                        </div>
                      ) : null}
                      {dynamicContextEndpoints.length > 0 ? (
                        <div>
                          <SmallSectionHeading>
                            <Text scale="xs" weight="semibold" tone="label">
                              <Trans id="tonI3H" /* Dynamic context */ />
                            </Text>
                            <Text tone="faint">
                              ({dynamicContextEndpoints.length})
                            </Text>
                          </SmallSectionHeading>
                          <WrappingRow gap="1">
                            {dynamicContextEndpoints
                              .slice(0, 3)
                              .map((dynamicContextEndpoint, index) => (
                                <ProjectItemChip
                                  key={dynamicContextEndpoint.id || index}
                                >
                                  {dynamicContextEndpoint.name ||
                                    i18n._({
                                      id: "mz1DOd" /* Unnamed endpoint */,
                                    })}
                                </ProjectItemChip>
                              ))}
                            {dynamicContextEndpoints.length > 3 ? (
                              <OverflowCountChip px="2">
                                +{dynamicContextEndpoints.length - 3}
                              </OverflowCountChip>
                            ) : null}
                          </WrappingRow>
                        </div>
                      ) : null}
                    </Column>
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
