import {
  MemoryColumn,
  MemoriesIntroduction,
  EmptyMemoriesColumn,
  MemoryBookmarkTile,
  GiveYourAiAMemoryHeading,
  MemoriesExplanation,
} from "./MemoriesElements.tsx";
import { ResponsiveTitleBar } from "../../shared/ui/layout/ResponsiveTitleBar.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { MemorySettings } from "./memories/MemorySettings.tsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.tsx";
import { MemoryBrowser } from "./memories/MemoryBrowser.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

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
    <MemoryColumn>
      <ResponsiveTitleBar>
        <div>
          <Heading scale="xl3" weight="bold">
            <Trans id="v8o-Rn" /* Memory */ />
          </Heading>
          <MemoriesIntroduction>
            <Trans id="0x5sXY" /* Review the facts and notes AI remembers across your chats. */ />
          </MemoriesIntroduction>
        </div>
        <ThemedButton
          data-element-id="memory-guide-button"
          onClick={() => setIsOpen(true)}
          theme="blue"
          nowrap
        >
          <span>
            <Trans id="8AULTO" /* How it works */ />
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
      <Box
        fullWidth
        mt="6"
        growWide
        layout={isSavedTabHidden ? "row" : undefined}
        maxWidth={isSavedTabHidden ? undefined : "800px"}
      >
        {selectedTab.id === "settings" ? (
          <MemorySettings />
        ) : isMemoryOff ? (
          <EmptyMemoriesColumn>
            <MemoryBookmarkTile>
              <BookmarkRibbonIcon size="10" />
            </MemoryBookmarkTile>
            <GiveYourAiAMemoryHeading>
              <Trans id="xxjzWm" /* Give your AI a memory */ />
            </GiveYourAiAMemoryHeading>
            <MemoriesExplanation>
              <Trans
                id="PCtX1b" /* AI models identify relevant facts and notes throughout your conversations and save them to... */
              />
            </MemoriesExplanation>
            <ThemedButton data-element-id="memory-enable-button" mt="5" onClick={enableMemories}>
              <Trans id="Vhf_iw" /* Enable memory */ />
            </ThemedButton>
          </EmptyMemoriesColumn>
        ) : (
          <MemoryBrowser />
        )}
      </Box>
    </MemoryColumn>
  );
}
