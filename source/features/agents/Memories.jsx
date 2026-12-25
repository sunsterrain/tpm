import { UserFilledIcon } from "../../shared/icons/UserFilledIcon.jsx";
import { TabBar } from "../../shared/ui/TabBar.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { DEFAULT_MEMORY_SETTINGS } from "./MemoryCommandRuntime.js";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useUserMemories } from "../../services/sync/useUserMemories.js";
import { useMemo, useState } from "react";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.jsx";
import { SettingsMemoryGlobalToggle } from "./memories/SettingsMemoryGlobalToggle.jsx";
import { MemorySearchInput } from "./memories/MemorySearchInput.jsx";
import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ContainedCardImage } from "../../shared/ui/common/ContainedCardImage.jsx";
import { FeatureBlurb } from "../../shared/ui/blocks/FeatureBlurb.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { MemoryExplanationCard } from "../../shared/ui/layout/MemoryExplanationCard.jsx";
import { MemoryScopeBadge } from "../../shared/ui/layout/MemoryScopeBadge.jsx";
import { ResponsiveInfoCard } from "../../shared/ui/layout/ResponsiveInfoCard.jsx";
import { ResponsiveTitleBar } from "../../shared/ui/layout/ResponsiveTitleBar.jsx";
import {
  EnableMemoryCard,
  GiveYourAiAMemoryColumn,
  GiveYourAiAMemoryHeading,
  MemoriesExplanation,
  MemoriesIntroduction,
  MemoryBookmarkTile,
  MemoryColumn,
} from "./MemoriesElements.jsx";
import { useMemorySettings } from "./agentPreferences.js";

function Memories() {
  const tabList = useMemo(
    () => [
      {
        id: "saved",
        label: i18n._({
          id: "4MnNRi" /* Saved Memories */,
        }),
      },
      {
        id: "settings",
        label: i18n._({
          id: "Tz0i8g" /* Settings */,
        }),
      },
    ],
    [],
  );
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [memorySettings, setMemorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const { userMemories } = useUserMemories();
  const options = {
    ...DEFAULT_MEMORY_SETTINGS,
    ...(memorySettings || {}),
  };
  const enableGlobal =
    options.enableGlobal || options.enableAgent || options.enableProject;
  const isMissing = !enableGlobal && !userMemories?.length;
  const matches = isMissing && selectedTab.id === "saved";
  const handleClick = () => {
    setMemorySettings((previousMemorySettings) => ({
      ...DEFAULT_MEMORY_SETTINGS,
      ...(previousMemorySettings || {}),
      enableGlobal: true,
      enableAgent: true,
      enableProject: true,
    }));
    setSelectedTab(tabList.find((tab) => tab.id === "settings"));
  };
  return (
    <ScreenScroller>
      <MemoryColumn>
        <ResponsiveTitleBar>
          <div>
            <Heading scale="xl3" weight="bold">
              <Trans id="v8o-Rn" /* Memory */ />
            </Heading>
            <MemoriesIntroduction>
              <Trans
                id="0x5sXY" /* Review the facts and notes AI remembers across your chats. */
              />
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
        {matches ? null : (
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
          className={matches ? "flex" : "max-w-[800px]"}
        >
          {selectedTab.id === "settings" ? (
            <SettingsMemoryGlobalToggle />
          ) : isMissing ? (
            <GiveYourAiAMemoryColumn>
              <MemoryBookmarkTile>
                <BookmarkRibbonIcon className="w-10 h-10" />
              </MemoryBookmarkTile>
              <GiveYourAiAMemoryHeading>
                <Trans id="xxjzWm" /* Give your AI a memory */ />
              </GiveYourAiAMemoryHeading>
              <MemoriesExplanation>
                <Trans
                  id="PCtX1b" /* AI models identify relevant facts and notes throughout your conversations and save them to... */
                />
              </MemoriesExplanation>
              <ThemedButton
                data-element-id="memory-enable-button"
                mt="5"
                onClick={handleClick}
              >
                <Trans id="Vhf_iw" /* Enable memory */ />
              </ThemedButton>
            </GiveYourAiAMemoryColumn>
          ) : (
            <MemorySearchInput />
          )}
        </Box>
      </MemoryColumn>
      <AppDialog
        data-element-id="memory-guide-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        fiveXlWide={true}
      >
        <ContainerBox space="6" antialiased spaceAt600="8">
          <Stack textAlign="center" weight="semibold" textSize="2xl">
            <Trans id="WB5-dc" /* How memory works */ />
          </Stack>
          <MemoryExplanationCard>
            <Row align="start" gap="3">
              <MemoryScopeBadge fill="accent">
                <BookmarkRibbonIcon className="w-4 h-4" />
              </MemoryScopeBadge>
              <Stack minZero space="1.5">
                <Paragraph scale="lg" weight="semibold">
                  <Trans id="mtJyb2" /* AI remembers useful details */ />
                </Paragraph>
                <Paragraph maxWidth="4xl" tone="body">
                  <Trans
                    id="bBae9-" /* AI models identify relevant facts and notes throughout your conversations and save them fo... */
                  />
                </Paragraph>
              </Stack>
            </Row>
          </MemoryExplanationCard>
          <Stack space="3" textSize="base" spaceAt600="4">
            <Paragraph scale="lg" weight="semibold">
              <Trans id="lVnbh6" /* Choose where memories are available */ />
            </Paragraph>
            <ResponsiveGrid
              columns={{
                base: 1,
                "@600": 3,
              }}
              gap={{
                base: 3,
                "@600": 4,
              }}
            >
              <ResponsiveInfoCard>
                <ContainedCardImage
                  src="/assets/memory/global-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <FeatureBlurb title={<Trans id="MqHdML" /* Global memory */ />}>
                  <Trans
                    id="XrtzXD" /* Shared across all chats, agents, and projects. */
                  />
                </FeatureBlurb>
              </ResponsiveInfoCard>
              <ResponsiveInfoCard>
                <ContainedCardImage
                  src="/assets/memory/agent-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <FeatureBlurb
                  title={<Trans id="Ly46Ke" /* Agent scoped memory */ />}
                >
                  <Trans
                    id="5YWVdq" /* Private to each agent for separate work histories. */
                  />
                </FeatureBlurb>
              </ResponsiveInfoCard>
              <ResponsiveInfoCard>
                <ContainedCardImage
                  src="/assets/memory/project-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <FeatureBlurb
                  title={<Trans id="S57Hbx" /* Project scoped memory */ />}
                >
                  <Trans
                    id="K9eg3N" /* Shared by every chat within the same project folder. */
                  />
                </FeatureBlurb>
              </ResponsiveInfoCard>
            </ResponsiveGrid>
          </Stack>
          <MemoryExplanationCard>
            <Row align="start" gap="3">
              <MemoryScopeBadge className="bg-emerald-600">
                <UserFilledIcon className="h-4 w-4" aria-hidden="true" />
              </MemoryScopeBadge>
              <Stack minZero space="1.5">
                <Paragraph scale="lg" weight="semibold">
                  <Trans id="i2Hs-t" /* You stay in control */ />
                </Paragraph>
                <Paragraph tone="body">
                  <Trans
                    id="vn-1xP" /* Review and delete saved memories at any time. Agent and project memory can also be disable... */
                  />
                </Paragraph>
              </Stack>
            </Row>
          </MemoryExplanationCard>
          {enableGlobal ? null : (
            <EnableMemoryCard>
              <ThemedButton
                data-element-id="memory-guide-enable-button"
                onClick={() => {
                  handleClick();
                  setIsOpen(false);
                }}
              >
                <Trans id="Vhf_iw" /* Enable memory */ />
              </ThemedButton>
            </EnableMemoryCard>
          )}
        </ContainerBox>
      </AppDialog>
    </ScreenScroller>
  );
}

export const MemoriesApi = {
  default: Memories,
};

export {
  MEMORY_SCOPE_GLOBAL,
  MEMORY_SCOPE_AGENT,
  MEMORY_SCOPE_PROJECT,
  memoryScopeStyles,
  getMemoryScopeLabel,
} from "./memoriesHelpers.js";
export { useMemorySettings, useDeletedMemoryIDs } from "./agentPreferences.js";
export { useFolderList } from "../chat/history/chatListPreferences.js";
