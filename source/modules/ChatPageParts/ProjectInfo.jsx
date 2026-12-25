import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { FolderOpenIcon } from "../ChatPage.jsx";
import {
  MemoryDetailDialog,
  FolderFilledIcon,
} from "../agents/MemoryDetailDialog.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { getMemoryTitleAndDescription } from "../agents/MemoryCommandRuntime.jsx";
import { useUserMemories } from "../Session.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { MenuItemButton } from "../components/ui/MenuItemButton.jsx";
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
            <PopoverButton
              data-element-id="project-info-button"
              className="dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/10 active:bg-slate-900/15 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 gap-x-1.5 cursor-default inline-flex items-center justify-center p-2 rounded-lg transition-colors"
            >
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
              <Text
                tone="strong"
                scale="sm"
                truncate
                className="max-w-[200px] [unicode-bidi:plaintext]"
              >
                {localizeExamplesFolderTitle(folder) ||
                  i18n._({
                    id: "-8C1tw" /* Untitled Project */,
                  })}
              </Text>
            </PopoverButton>
            <PopoverPanel
              data-element-id="project-info-panel"
              anchor="bottom start"
              className="z-[60] w-[320px] text-sm p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none"
            >
              <Column justify="center">
                {showSettingsAndDetails ? (
                  <MenuItemButton
                    data-element-id="project-info-settings-button"
                    mutedWhenDisabled
                    slateOutline
                    menuFocus
                    rounded="lg"
                    weight="normal"
                    layout="row"
                    scale="sm"
                    padding="slim"
                    align="start"
                    cursor="pointer"
                    truncate
                    antialiased
                    outlineOffset
                    grow
                    className="gap-x-2"
                    onClick={() => {
                      close();
                      onEditFolderName?.();
                    }}
                  >
                    <EditPencilIcon className="w-[18px] h-[18px]" />
                    <span>
                      <Trans id="jXsah0" /* Project settings */ />
                    </span>
                  </MenuItemButton>
                ) : null}
                <MenuItemButton
                  data-element-id="project-info-new-chat-button"
                  mutedWhenDisabled
                  slateOutline
                  menuFocus
                  rounded="lg"
                  weight="normal"
                  layout="row"
                  scale="sm"
                  padding="slim"
                  align="start"
                  cursor="pointer"
                  truncate
                  antialiased
                  outlineOffset
                  grow
                  className="gap-x-2"
                  onClick={() => {
                    close();
                    onNewChatInFolder?.();
                  }}
                >
                  <PlusIcon className="w-[18px] h-[18px]" />
                  <span>
                    <Trans id="j7PcTp" /* New chat in folder */ />
                  </span>
                </MenuItemButton>
              </Column>
              {showSettingsAndDetails ? (
                <>
                  <Text
                    my="2"
                    fullWidth
                    className="h-px"
                    flex
                    extraClassName="bg-slate-200 dark:bg-slate-700"
                  />
                  <Paragraph
                    tone="soft"
                    scale="xs"
                    weight="medium"
                    px="2"
                    className="pt-2 tracking-tight"
                  >
                    <Trans id="URmyfc" /* Details */ />
                  </Paragraph>
                  {_ ? (
                    <Column gap="3" padding="2">
                      {systemMessage ? (
                        <Column cursor="default" gap="1.5">
                          <Text
                            scale="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                          >
                            <Trans
                              id="XC1WDF" /* Project context & instructions */
                            />
                          </Text>
                          <div className="text-slate-700 dark:text-slate-300 text-xs bg-slate-100 dark:bg-white/15 rounded-lg p-2">
                            <span className="line-clamp-3">
                              {systemMessage}
                            </span>
                          </div>
                        </Column>
                      ) : null}
                      {model ? (
                        <Column gap="1.5">
                          <Text
                            scale="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                          >
                            <Trans id="473JrP" /* Starting model */ />
                          </Text>
                          <Row
                            gap="2"
                            className="text-slate-700 dark:text-slate-300"
                            textSize="xs"
                          >
                            <ModelAndProviderIcons model={model} size="size4" />
                            <Text truncate>{modelInfo?.title || model}</Text>
                          </Row>
                        </Column>
                      ) : null}
                      {character ? (
                        <Column gap="1.5">
                          <Text
                            scale="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                          >
                            <Trans id="c8gY9W" /* Assigned AI agent */ />
                          </Text>
                          <Row
                            gap="2"
                            className="text-slate-700 dark:text-slate-300"
                            textSize="xs"
                          >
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
                          <Row
                            gap="1"
                            textSize="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                            mb="1.5"
                          >
                            <Text
                              scale="xs"
                              weight="semibold"
                              className="text-slate-700 dark:text-slate-300"
                            >
                              <Trans id="IK1rrU" /* Project documents */ />
                            </Text>
                            <Text tone="faint">({files.length})</Text>
                          </Row>
                          <WrappingRow gap="1">
                            {files.slice(0, 3).map((file, index) => (
                              <Text
                                inlineBlock
                                px="2"
                                py="0.5"
                                rounded="md"
                                className="bg-slate-100 dark:bg-white/10"
                                scale="xs"
                                tone="body"
                                truncate
                                extraClassName="max-w-[285px]"
                                key={file.id || index}
                              >
                                {file.metadata?.name ||
                                  file.title ||
                                  i18n._({
                                    id: "9RmWt0" /* Unnamed file */,
                                  })}
                              </Text>
                            ))}
                            {files.length > 3 ? (
                              <Text
                                layout="inlineFlex"
                                className="items-center"
                                px="1"
                                py="0.5"
                                rounded="md"
                                extraClassName="bg-slate-100 dark:bg-white/10"
                                scale="xs"
                                tone="soft"
                              >
                                +{files.length - 3}
                              </Text>
                            ) : null}
                          </WrappingRow>
                        </div>
                      ) : null}
                      {items.length > 0 ? (
                        <div>
                          <Row
                            gap="1"
                            textSize="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                            mb="1.5"
                          >
                            <span>
                              <Trans id="QCEzof" /* Memories */ />
                            </span>
                            <Text tone="faint">({items.length})</Text>
                          </Row>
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
                                <Button
                                  data-element-id="project-info-memory-button"
                                  type="button"
                                  title={metadata.title}
                                  onClick={() => setMemory(memory)}
                                  className="block"
                                  fullWidth
                                  cursor="pointer"
                                  truncate
                                  rounded="md"
                                  padding="mini"
                                  align="start"
                                  scale="xs"
                                  extraClassName="leading-4 text-slate-700 hover:bg-slate-900/10 dark:text-slate-300 dark:hover:bg-white/10"
                                >
                                  {metadata.title}
                                </Button>
                              </li>
                            ))}
                          </Stack>
                        </div>
                      ) : null}
                      {dynamicContextEndpoints.length > 0 ? (
                        <div>
                          <Row
                            gap="1"
                            textSize="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                            mb="1.5"
                          >
                            <Text
                              scale="xs"
                              weight="semibold"
                              className="text-slate-700 dark:text-slate-300"
                            >
                              <Trans id="tonI3H" /* Dynamic context */ />
                            </Text>
                            <Text tone="faint">
                              ({dynamicContextEndpoints.length})
                            </Text>
                          </Row>
                          <WrappingRow gap="1">
                            {dynamicContextEndpoints
                              .slice(0, 3)
                              .map((dynamicContextEndpoint, index) => (
                                <Text
                                  inlineBlock
                                  px="2"
                                  py="0.5"
                                  rounded="md"
                                  className="bg-slate-100 dark:bg-white/10"
                                  scale="xs"
                                  tone="body"
                                  truncate
                                  extraClassName="max-w-[285px]"
                                  key={dynamicContextEndpoint.id || index}
                                >
                                  {dynamicContextEndpoint.name ||
                                    i18n._({
                                      id: "mz1DOd" /* Unnamed endpoint */,
                                    })}
                                </Text>
                              ))}
                            {dynamicContextEndpoints.length > 3 ? (
                              <Text
                                layout="inlineFlex"
                                className="items-center"
                                px="2"
                                py="0.5"
                                rounded="md"
                                extraClassName="bg-slate-100 dark:bg-white/10"
                                scale="xs"
                                tone="soft"
                              >
                                +{dynamicContextEndpoints.length - 3}
                              </Text>
                            ) : null}
                          </WrappingRow>
                        </div>
                      ) : null}
                    </Column>
                  ) : (
                    <Paragraph
                      italic
                      px="2"
                      py="6"
                      scale="sm"
                      tone="soft"
                      layout="center"
                    >
                      <Trans id="notA-r" /* No project settings configured */ />
                    </Paragraph>
                  )}
                </>
              ) : null}
            </PopoverPanel>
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
