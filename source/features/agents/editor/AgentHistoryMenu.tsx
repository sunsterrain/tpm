import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { type MenuPanelProps, MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import { type ComponentProps, Fragment } from "react";
import { MenuItem, Menu } from "@headlessui/react";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";

import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { Trans } from "@lingui/react";
import { HistoryIcon } from "../../../shared/icons/libraryIcons.ts";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";

import { InlineMono } from "../ui/InlineMono.tsx";
import { formatDistanceToNow } from "date-fns";

export function AgentHistoryMenu({
  historyVersions,
  onSelectHistoryVersion,
}: {
  historyVersions: any[];
  onSelectHistoryVersion: any;
}) {
  return (
    <Menu as={Fragment}>
      <MenuTrigger
        className="flex items-center justify-center ring-1 ring-inset focus:z-10 rounded-md text-gray-400 bg-white p-2.5 ring-gray-300 hover:bg-gray-50"
        data-element-id="agents-editor-history-button"
      >
        <ScreenReaderText>
          <Trans id="Change history" />
        </ScreenReaderText>
        <HistoryIcon className="w-4 h-4 text-gray-400" />
      </MenuTrigger>
      <PopTransition>
        <AgentsEditorHistoryMenu
          data-element-id="agents-editor-history-menu"
          modal={false}
          anchor={{
            to: "bottom",
            gap: 8,
          }}
          className="w-[500px]"
        >
          <div className="py-1">
            <div className="antialiased text-sm font-semibold p-2">
              <Trans id="Change History" />
            </div>
            <div className="overflow-y-auto max-h-[200px]">
              {historyVersions.map((historyVersion, index) => {
                const versionNumber = historyVersions.length - index;
                const revertedFromID =
                  historyVersion.revertedFromID &&
                  historyVersions.find(
                    (candidate) => candidate.id === historyVersion.revertedFromID,
                  ) &&
                  historyVersions.length -
                    historyVersions.findIndex(
                      (candidate) => candidate.id === historyVersion.revertedFromID,
                    );
                return (
                  <ButtonMenuItem
                    onClick={() => onSelectHistoryVersion(historyVersion)}
                    disabled={!onSelectHistoryVersion || historyVersion.isDeleted}
                    key={historyVersion.id}
                  >
                    <AgentsEditorHistoryMenuItem
                      data-element-id="agents-editor-history-menu-item"
                      data-element-key={historyVersion.id}
                    >
                      <span className="text-gray-400 text-xs text-end font-mono dark:text-zinc-500 w-4">
                        {versionNumber}.
                      </span>
                      <p className="grow min-w-0">
                        {historyVersion.userName ? (
                          <>
                            <span className="text-gray-800 dark:text-gray-200 font-medium break-words">
                              {historyVersion.userName}
                            </span>{" "}
                            {historyVersion.isDeleted ? (
                              <span className="text-red-500">
                                <Trans id="deleted this agent" />
                              </span>
                            ) : revertedFromID ? (
                              <>
                                <Trans id="rolled back to version" />{" "}
                                <InlineMono>#{revertedFromID}</InlineMono>
                              </>
                            ) : (
                              <Trans id="made changes" />
                            )}
                          </>
                        ) : (
                          <>
                            {revertedFromID ? (
                              <>
                                <Trans id="Rolled back to version" />{" "}
                                <InlineMono>#{revertedFromID}</InlineMono>
                              </>
                            ) : (
                              <Trans id="Changes were made" />
                            )}
                          </>
                        )}
                        {index === 0 && (
                          <span className="ms-2 inline-block text-xs text-green-500 font-medium">
                            <Trans id="(Current version)" />
                          </span>
                        )}
                      </p>
                      <div className="flex items-center gap-2 ps-10 sm:ps-6 shrink-0">
                        <span className="text-xs whitespace-nowrap">
                          {formatDistanceToNow(new Date(historyVersion.createdAt), {
                            addSuffix: true,
                          })}
                        </span>
                        {onSelectHistoryVersion && (
                          <HistoryIcon className="w-3 h-3 text-gray-400" />
                        )}
                      </div>
                    </AgentsEditorHistoryMenuItem>
                  </ButtonMenuItem>
                );
              })}
            </div>
          </div>
        </AgentsEditorHistoryMenu>
      </PopTransition>
    </Menu>
  );
}

function AgentsEditorHistoryMenu(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames(
        "text-slate-900 dark:text-white rounded-xl p-2 [--anchor-gap:1px] absolute z-50",
        props.className,
      )}
    />
  );
}

function ButtonMenuItem(props: ComponentProps<typeof MenuItem>) {
  return (
    <MenuItem
      className="border-b border-gray-200 dark:border-zinc-700 pb-2 last:border-b-0 data-[focus]:bg-gray-100 dark:data-[focus]:bg-zinc-800 transition-colors cursor-pointer"
      {...props}
    />
  );
}

function AgentsEditorHistoryMenuItem(props: ButtonProps) {
  return (
    <Button
      className="text-sm flex gap-x-2 justify-between items-baseline gap-y-1 w-full text-start px-2 py-2"
      {...props}
    />
  );
}
