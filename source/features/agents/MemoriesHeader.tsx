import type { ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";

import { ResponsiveTitleBar } from "../../shared/ui/layout/ResponsiveTitleBar.tsx";

import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";

import { MemorySettings } from "./memories/MemorySettings.tsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.tsx";
import { MemoryBrowser } from "./memories/MemoryBrowser.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface MemoriesHeaderProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isSavedTabHidden: boolean;
  tabList: { id: string; label: string }[];
  selectedTab: { id: string; label: string };
  setSelectedTab: Dispatch<SetStateAction<{ id: string; label: string }>>;
  isMemoryOff: boolean;
  enableMemories: (event: MouseEvent<any>) => void;
}

export function MemoriesHeader({
  setIsOpen,
  isSavedTabHidden,
  tabList,
  selectedTab,
  setSelectedTab,
  isMemoryOff,
  enableMemories,
}: MemoriesHeaderProps) {
  return (
    <div className="flex flex-col w-full min-h-full px-6 pt-6 pb-6">
      <ResponsiveTitleBar>
        <div>
          <h2 className="text-3xl font-bold">
            <Trans id="Memory" />
          </h2>
          <div className="text-sm mt-2 text-gray-500 max-w-2xl">
            <Trans id="Review the facts and notes AI remembers across your chats." />
          </div>
        </div>
        <ThemedButton
          data-element-id="memory-guide-button"
          onClick={() => setIsOpen(true)}
          theme="blue"
          className="whitespace-nowrap"
        >
          <span>
            <Trans id="How it works" />
          </span>
        </ThemedButton>
      </ResponsiveTitleBar>
      {isSavedTabHidden ? null : (
        <TabBar
          data-element-id="memory-tab"
          className="mt-4"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      )}
      <div
        className={`w-full mt-6 flex-grow ${isSavedTabHidden ? "flex" : ""} ${isSavedTabHidden ? "" : "max-w-[800px]"}`}
      >
        {selectedTab.id === "settings" ? (
          <MemorySettings />
        ) : isMemoryOff ? (
          <EmptyMemoriesColumn>
            <MemoryBookmarkTile>
              <BookmarkRibbonIcon className="w-10 h-10" />
            </MemoryBookmarkTile>
            <h3 className="mt-5 text-xl font-semibold">
              <Trans id="Give your AI a memory" />
            </h3>
            <HelpText className="mt-2 max-w-lg">
              <Trans id="AI models identify relevant facts and notes throughout your conversations and save them to the appropriate memory scope. You can also ask the model to remember specific information during a conversation." />
            </HelpText>
            <ThemedButton
              data-element-id="memory-enable-button"
              className="mt-5"
              onClick={enableMemories}
            >
              <Trans id="Enable memory" />
            </ThemedButton>
          </EmptyMemoriesColumn>
        ) : (
          <MemoryBrowser />
        )}
      </div>
    </div>
  );
}

function EmptyMemoriesColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col w-full flex-grow items-center justify-center text-center px-4 py-10"
      {...props}
    />
  );
}

function MemoryBookmarkTile(props: ComponentProps<"div">) {
  return (
    <div
      className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center rounded-3xl w-20 h-20"
      {...props}
    />
  );
}
