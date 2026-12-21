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
import { OptionMenuButton } from "../components/buttons/MenuButtons.jsx";
import { FaintSlateText } from "../components/text/Text.jsx";
import { ProjectInfoMemoryList } from "../components/layout/ProjectInfoMemoryList.jsx";
import { ProjectInfoMemoryButton } from "../components/buttons/ProjectInfoMemoryButton.jsx";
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
              <span className="dark:text-white text-slate-900 text-sm truncate max-w-[200px] [unicode-bidi:plaintext]">
                {localizeExamplesFolderTitle(folder) ||
                  i18n._({
                    id: "-8C1tw",
                  })}
              </span>
            </PopoverButton>
            <PopoverPanel
              data-element-id="project-info-panel"
              anchor="bottom start"
              className="z-[60] w-[320px] text-sm p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none"
            >
              <div className="flex flex-col justify-center">
                {showSettingsAndDetails ? (
                  <OptionMenuButton
                    data-element-id="project-info-settings-button"
                    onClick={() => {
                      close();
                      onEditFolderName?.();
                    }}
                  >
                    <EditPencilIcon className="w-[18px] h-[18px]" />
                    <span>
                      <Trans id="jXsah0" />
                    </span>
                  </OptionMenuButton>
                ) : null}
                <OptionMenuButton
                  data-element-id="project-info-new-chat-button"
                  onClick={() => {
                    close();
                    onNewChatInFolder?.();
                  }}
                >
                  <PlusIcon className="w-[18px] h-[18px]" />
                  <span>
                    <Trans id="j7PcTp" />
                  </span>
                </OptionMenuButton>
              </div>
              {showSettingsAndDetails ? (
                <ReactJsxRuntime.Fragment>
                  <span className="my-2 w-full h-px flex bg-slate-200 dark:bg-slate-700" />
                  <p className="px-2 pt-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-medium">
                    <Trans id="URmyfc" />
                  </p>
                  {_ ? (
                    <div className="flex flex-col gap-3 p-2">
                      {systemMessage ? (
                        <div className="cursor-default flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            <Trans id="XC1WDF" />
                          </span>
                          <div className="text-slate-700 dark:text-slate-300 text-xs bg-slate-100 dark:bg-white/15 rounded-lg p-2">
                            <span className="line-clamp-3">
                              {systemMessage}
                            </span>
                          </div>
                        </div>
                      ) : null}
                      {model ? (
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            <Trans id="473JrP" />
                          </span>
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 text-xs">
                            <ModelAndProviderIcons model={model} size="size4" />
                            <span className="truncate">
                              {value2?.title || model}
                            </span>
                          </div>
                        </div>
                      ) : null}
                      {character ? (
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            <Trans id="c8gY9W" />
                          </span>
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 text-xs">
                            <ResolvedImageAndCharacterAvatar
                              character={character}
                              size="size4"
                            />
                            <span className="truncate">
                              {character.title ||
                                character.name ||
                                i18n._({
                                  id: "NXcIL1",
                                })}
                            </span>
                          </div>
                        </div>
                      ) : null}
                      {files.length > 0 ? (
                        <div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              <Trans id="IK1rrU" />
                            </span>
                            <FaintSlateText>({files.length})</FaintSlateText>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {files.slice(0, 3).map((item, index) => (
                              <span
                                className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-600 dark:text-slate-400 truncate max-w-[285px]"
                                key={item.id || index}
                              >
                                {item.metadata?.name ||
                                  item.title ||
                                  i18n._({
                                    id: "9RmWt0",
                                  })}
                              </span>
                            ))}
                            {files.length > 3 ? (
                              <span className="inline-flex items-center px-1 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-500 dark:text-slate-400">
                                +{files.length - 3}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                      {items.length > 0 ? (
                        <div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            <span>
                              <Trans id="QCEzof" />
                            </span>
                            <FaintSlateText>({items.length})</FaintSlateText>
                          </div>
                          <ProjectInfoMemoryList>
                            {items.map(({ memory: memory2, metadata }) => (
                              <li
                                data-element-id="project-info-memory-item"
                                data-element-key={memory2.id}
                                key={memory2.id}
                              >
                                <ProjectInfoMemoryButton
                                  type="button"
                                  title={metadata.title}
                                  onClick={() => setMemory(memory2)}
                                >
                                  {metadata.title}
                                </ProjectInfoMemoryButton>
                              </li>
                            ))}
                          </ProjectInfoMemoryList>
                        </div>
                      ) : null}
                      {dynamicContextEndpoints.length > 0 ? (
                        <div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              <Trans id="tonI3H" />
                            </span>
                            <FaintSlateText>
                              ({dynamicContextEndpoints.length})
                            </FaintSlateText>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {dynamicContextEndpoints
                              .slice(0, 3)
                              .map((item, index) => (
                                <span
                                  className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-600 dark:text-slate-400 truncate max-w-[285px]"
                                  key={item.id || index}
                                >
                                  {item.name ||
                                    i18n._({
                                      id: "mz1DOd",
                                    })}
                                </span>
                              ))}
                            {dynamicContextEndpoints.length > 3 ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-500 dark:text-slate-400">
                                +{dynamicContextEndpoints.length - 3}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <p className="italic px-2 py-6 text-sm text-slate-500 dark:text-slate-400 text-center">
                      <Trans id="notA-r" />
                    </p>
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
