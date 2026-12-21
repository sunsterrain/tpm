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
export function ProjectInfo({
  folder,
  onEditFolderName,
  onNewChatInFolder,
  findCharacterByID,
  showSettingsAndDetails = true,
  showMemories = false,
}) {
  let { getModelInfo } = InstalledModelsHook(),
    l = useChatRuntimeContext(),
    o = isChatFeatureEnabled("modelSettings", l.serverHostConfig?.chatFeatures),
    { getMemoriesByEntity } = useUserMemories(),
    [memory, setMemory] = React.useState(null),
    m = React.useMemo(
      () =>
        showMemories
          ? getMemoriesByEntity({
              entity: "project",
              entityID: folder?.id,
            }).map((e) => ({
              memory: e,
              metadata: getMemoryTitleAndDescription(e),
            }))
          : [],
      [folder?.id, getMemoriesByEntity, showMemories],
    ),
    x = folder.settings || {},
    p = x.systemMessage || "",
    b = o ? x.model : null,
    assignedAgentID = x.assignedAgentID,
    v = x.files || [],
    w = x.dynamicContextEndpoints || [],
    y = b ? getModelInfo(b) : null,
    k = assignedAgentID ? findCharacterByID(assignedAgentID) : null,
    N = p || b || assignedAgentID || v.length > 0 || w.length > 0,
    C = showMemories ? m : [],
    _ = N || C.length > 0;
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
                  <button
                    data-element-id="project-info-settings-button"
                    className="text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"
                    onClick={() => {
                      close();
                      onEditFolderName?.();
                    }}
                  >
                    <EditPencilIcon className="w-[18px] h-[18px]" />
                    <span>
                      <Trans id="jXsah0" />
                    </span>
                  </button>
                ) : null}
                <button
                  data-element-id="project-info-new-chat-button"
                  className="text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"
                  onClick={() => {
                    close();
                    onNewChatInFolder?.();
                  }}
                >
                  <PlusIcon className="w-[18px] h-[18px]" />
                  <span>
                    <Trans id="j7PcTp" />
                  </span>
                </button>
              </div>
              {showSettingsAndDetails ? (
                <ReactJsxRuntime.Fragment>
                  <span className="my-2 w-full h-px flex bg-slate-200 dark:bg-slate-700" />
                  <p className="px-2 pt-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-medium">
                    <Trans id="URmyfc" />
                  </p>
                  {_ ? (
                    <div className="flex flex-col gap-3 p-2">
                      {p ? (
                        <div className="cursor-default flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            <Trans id="XC1WDF" />
                          </span>
                          <div className="text-slate-700 dark:text-slate-300 text-xs bg-slate-100 dark:bg-white/15 rounded-lg p-2">
                            <span className="line-clamp-3">{p}</span>
                          </div>
                        </div>
                      ) : null}
                      {b ? (
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            <Trans id="473JrP" />
                          </span>
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 text-xs">
                            <ModelAndProviderIcons model={b} size="size4" />
                            <span className="truncate">{y?.title || b}</span>
                          </div>
                        </div>
                      ) : null}
                      {k ? (
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            <Trans id="c8gY9W" />
                          </span>
                          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 text-xs">
                            <ResolvedImageAndCharacterAvatar
                              character={k}
                              size="size4"
                            />
                            <span className="truncate">
                              {k.title ||
                                k.name ||
                                i18n._({
                                  id: "NXcIL1",
                                })}
                            </span>
                          </div>
                        </div>
                      ) : null}
                      {v.length > 0 ? (
                        <div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              <Trans id="IK1rrU" />
                            </span>
                            <span className="text-slate-400 dark:text-slate-500">
                              ({v.length})
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {v.slice(0, 3).map((e, t) => (
                              <span
                                className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-600 dark:text-slate-400 truncate max-w-[285px]"
                                key={e.id || t}
                              >
                                {e.metadata?.name ||
                                  e.title ||
                                  i18n._({
                                    id: "9RmWt0",
                                  })}
                              </span>
                            ))}
                            {v.length > 3 ? (
                              <span className="inline-flex items-center px-1 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-500 dark:text-slate-400">
                                +{v.length - 3}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                      {C.length > 0 ? (
                        <div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            <span>
                              <Trans id="QCEzof" />
                            </span>
                            <span className="text-slate-400 dark:text-slate-500">
                              ({C.length})
                            </span>
                          </div>
                          <ul
                            data-element-id="project-info-memory-list"
                            className="custom-scrollbar max-h-[7.5rem] overflow-y-auto"
                          >
                            {C.map(({ memory: e, metadata }) => (
                              <li
                                data-element-id="project-info-memory-item"
                                data-element-key={e.id}
                                key={e.id}
                              >
                                <button
                                  data-element-id="project-info-memory-button"
                                  type="button"
                                  title={metadata.title}
                                  onClick={() => setMemory(e)}
                                  className="block w-full cursor-pointer truncate rounded-md px-2 py-1 text-start text-xs leading-4 text-slate-700 hover:bg-slate-900/10 dark:text-slate-300 dark:hover:bg-white/10"
                                >
                                  {metadata.title}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {w.length > 0 ? (
                        <div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              <Trans id="tonI3H" />
                            </span>
                            <span className="text-slate-400 dark:text-slate-500">
                              ({w.length})
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {w.slice(0, 3).map((e, t) => (
                              <span
                                className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-600 dark:text-slate-400 truncate max-w-[285px]"
                                key={e.id || t}
                              >
                                {e.name ||
                                  i18n._({
                                    id: "mz1DOd",
                                  })}
                              </span>
                            ))}
                            {w.length > 3 ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-500 dark:text-slate-400">
                                +{w.length - 3}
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
        setOpen={(e) => {
          e || setMemory(null);
        }}
      />
    </ReactJsxRuntime.Fragment>
  );
}
