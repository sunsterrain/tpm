import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { FolderOpenIcon } from "../ChatPage.jsx";
import { MemoryDetailDialog } from "../agents/MemoryDetailDialog.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { FolderFilledIcon } from "../agents/MemoryDetailDialog.jsx";
import { getMemoryTitleAndDescription } from "../agents/MemoryCommandRuntime.jsx";
import { useUserMemories } from "../Session.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ProjectInfo({
  folder,
  onEditFolderName,
  onNewChatInFolder,
  findCharacterByID,
  showSettingsAndDetails = true,
  showMemories = false,
}) {
  let { getModelInfo } = InstalledModelsHook(),
    chatRuntimeContext = useChatRuntimeContext(),
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "modelSettings",
      chatRuntimeContext.serverHostConfig?.chatFeatures,
    ),
    { getMemoriesByEntity } = useUserMemories(),
    [memory, setMemory] = React.useState(null),
    value = React.useMemo(
      () =>
        showMemories
          ? getMemoriesByEntity({
              entity: "project",
              entityID: folder?.id,
            }).map((item) => ({
              memory: item,
              metadata: getMemoryTitleAndDescription(item),
            }))
          : [],
      [folder?.id, getMemoriesByEntity, showMemories],
    ),
    settings = folder.settings || {},
    systemMessage = settings.systemMessage || "",
    model = isChatFeatureEnabledResult ? settings.model : null,
    assignedAgentID = settings.assignedAgentID,
    files = settings.files || [],
    dynamicContextEndpoints = settings.dynamicContextEndpoints || [],
    value2 = model ? getModelInfo(model) : null,
    character = assignedAgentID ? findCharacterByID(assignedAgentID) : null,
    value3 =
      systemMessage ||
      model ||
      assignedAgentID ||
      files.length > 0 ||
      dynamicContextEndpoints.length > 0,
    items = showMemories ? value : [],
    _ = value3 || items.length > 0;
  return (
    <ReactJsxRuntime.Fragment>
      <Popover className="relative">
        {({ open, close }) => (
          <ReactJsxRuntime.Fragment>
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
                    id: "-8C1tw",
                  })}
              </Text>
            </PopoverButton>
            <PopoverPanel
              data-element-id="project-info-panel"
              anchor="bottom start"
              className="z-[60] w-[320px] text-sm p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none"
            >
              <Stack layout="column" justify="center">
                {showSettingsAndDetails ? (
                  <Button
                    data-element-id="project-info-settings-button"
                    variant="menu"
                    mutedWhenDisabled
                    slateOutline
                    menuFocus
                    rounded="lg"
                    weight="normal"
                    layout="row"
                    fullWidth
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
                      <Trans id="jXsah0" />
                    </span>
                  </Button>
                ) : null}
                <Button
                  data-element-id="project-info-new-chat-button"
                  variant="menu"
                  mutedWhenDisabled
                  slateOutline
                  menuFocus
                  rounded="lg"
                  weight="normal"
                  layout="row"
                  fullWidth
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
                    <Trans id="j7PcTp" />
                  </span>
                </Button>
              </Stack>
              {showSettingsAndDetails ? (
                <ReactJsxRuntime.Fragment>
                  <Text
                    my="2"
                    fullWidth
                    className="h-px"
                    flex
                    extraClassName="bg-slate-200 dark:bg-slate-700"
                  />
                  <Text
                    as="p"
                    tone="soft"
                    scale="xs"
                    weight="medium"
                    px="2"
                    className="pt-2 tracking-tight"
                  >
                    <Trans id="URmyfc" />
                  </Text>
                  {_ ? (
                    <Stack layout="column" gap="3" padding="2">
                      {systemMessage ? (
                        <Stack cursor="default" layout="column" gap="1.5">
                          <Text
                            scale="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                          >
                            <Trans id="XC1WDF" />
                          </Text>
                          <div className="text-slate-700 dark:text-slate-300 text-xs bg-slate-100 dark:bg-white/15 rounded-lg p-2">
                            <span className="line-clamp-3">
                              {systemMessage}
                            </span>
                          </div>
                        </Stack>
                      ) : null}
                      {model ? (
                        <Stack layout="column" gap="1.5">
                          <Text
                            scale="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                          >
                            <Trans id="473JrP" />
                          </Text>
                          <Stack
                            layout="row"
                            align="center"
                            gap="2"
                            className="text-slate-700 dark:text-slate-300"
                            textSize="xs"
                          >
                            <ModelAndProviderIcons model={model} size="size4" />
                            <Text truncate>{value2?.title || model}</Text>
                          </Stack>
                        </Stack>
                      ) : null}
                      {character ? (
                        <Stack layout="column" gap="1.5">
                          <Text
                            scale="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                          >
                            <Trans id="c8gY9W" />
                          </Text>
                          <Stack
                            layout="row"
                            align="center"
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
                                  id: "NXcIL1",
                                })}
                            </Text>
                          </Stack>
                        </Stack>
                      ) : null}
                      {files.length > 0 ? (
                        <div>
                          <Stack
                            layout="row"
                            align="center"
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
                              <Trans id="IK1rrU" />
                            </Text>
                            <Text tone="faint">({files.length})</Text>
                          </Stack>
                          <Stack layout="wrap" gap="1">
                            {files.slice(0, 3).map((item, index) => (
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
                                key={item.id || index}
                              >
                                {item.metadata?.name ||
                                  item.title ||
                                  i18n._({
                                    id: "9RmWt0",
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
                          </Stack>
                        </div>
                      ) : null}
                      {items.length > 0 ? (
                        <div>
                          <Stack
                            layout="row"
                            align="center"
                            gap="1"
                            textSize="xs"
                            weight="semibold"
                            className="text-slate-700 dark:text-slate-300"
                            mb="1.5"
                          >
                            <span>
                              <Trans id="QCEzof" />
                            </span>
                            <Text tone="faint">({items.length})</Text>
                          </Stack>
                          <Stack
                            as="ul"
                            data-element-id="project-info-memory-list"
                            scrollbar
                            className="max-h-[7.5rem]"
                            overflow="yAuto"
                          >
                            {items.map(({ memory: memory2, metadata }) => (
                              <li
                                data-element-id="project-info-memory-item"
                                data-element-key={memory2.id}
                                key={memory2.id}
                              >
                                <Button
                                  data-element-id="project-info-memory-button"
                                  type="button"
                                  title={metadata.title}
                                  onClick={() => setMemory(memory2)}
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
                          <Stack
                            layout="row"
                            align="center"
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
                              <Trans id="tonI3H" />
                            </Text>
                            <Text tone="faint">
                              ({dynamicContextEndpoints.length})
                            </Text>
                          </Stack>
                          <Stack layout="wrap" gap="1">
                            {dynamicContextEndpoints
                              .slice(0, 3)
                              .map((item, index) => (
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
                                  key={item.id || index}
                                >
                                  {item.name ||
                                    i18n._({
                                      id: "mz1DOd",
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
                          </Stack>
                        </div>
                      ) : null}
                    </Stack>
                  ) : (
                    <Text
                      as="p"
                      italic
                      px="2"
                      py="6"
                      scale="sm"
                      tone="soft"
                      layout="center"
                    >
                      <Trans id="notA-r" />
                    </Text>
                  )}
                </ReactJsxRuntime.Fragment>
              ) : null}
            </PopoverPanel>
          </ReactJsxRuntime.Fragment>
        )}
      </Popover>
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(value4) => {
          value4 || setMemory(null);
        }}
      />
    </ReactJsxRuntime.Fragment>
  );
}
