import { UserFilledIcon } from "./icons/UserFilledIcon.jsx";
import { TabBar } from "./ui/TabBar.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { GlobeIcon } from "./icons/GlobeIcon.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import "./ui/ConfigurableToggleSwitch.jsx";
import { FolderFilledIcon } from "./agents/MemoryDetailDialog.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "./agents/MemoryCommandRuntime.jsx";
import { createPersistedState } from "./LocalState.jsx";
import { AppDialog } from "./Dialog.jsx";
import "./ui/ConfirmationButton.jsx";
import "./chat/ChatRuntimeContext.jsx";
import "date-fns";
import "./agents/UserCharactersHook.jsx";
import { useUserMemories } from "./Session.jsx";
import { useMemo, useState } from "react";
import "./ui/SearchInput.jsx";
import "./ui/PrefixedSelect.jsx";
import "./chat/ExamplesFolderLocalization.jsx";
import { BookmarkRibbonIcon } from "./icons/BookmarkRibbonIcon.jsx";
const useMemorySettings = createPersistedState("useMemorySettings");
import { SettingsMemoryGlobalToggle } from "./MemoriesParts/SettingsMemoryGlobalToggle.jsx";
const useDeletedMemoryIDs = createPersistedState("useDeletedMemoryIDs");
const useFolderList = createPersistedState("useFolderList");
const MEMORY_SCOPE_GLOBAL = "global";
const MEMORY_SCOPE_AGENT = "agent";
const MEMORY_SCOPE_PROJECT = "project";
const memoryScopeStyles = {
  global: {
    Icon: GlobeIcon,
    className: "bg-green-50 text-green-500 dark:bg-green-500/10",
  },
  agent: {
    Icon: ChatbotIcon,
    className:
      "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
  project: {
    Icon: FolderFilledIcon,
    className:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
};
const getMemoryScopeLabel = (scope) =>
  scope === "global"
    ? i18n._({
        id: "2GT3Hf" /* Global */,
      })
    : scope === "agent"
      ? i18n._({
          id: "iEQQyu" /* Agent */,
        })
      : scope === "project"
        ? i18n._({
            id: "e0NrBM" /* Project */,
          })
        : scope;
import { MemorySearchInput } from "./MemoriesParts/MemorySearchInput.jsx";
import { ScreenScroller } from "./components/common/ScreenScroller.jsx";
import { Stack } from "./components/ui/Stack.jsx";

import { Row } from "./components/ui/Row.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { Paragraph } from "./components/ui/Paragraph.jsx";
import { ContainerBox } from "./components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "./components/ui/ResponsiveGrid.jsx";
import { ContainedCardImage } from "./components/common/ContainedCardImage.jsx";
import { FeatureBlurb } from "./components/blocks/FeatureBlurb.jsx";
import { Box } from "./components/ui/Box.jsx";
import { MemoryExplanationCard } from "./components/layout/MemoryExplanationCard.jsx";
import { MemoryScopeBadge } from "./components/layout/MemoryScopeBadge.jsx";
import { ResponsiveInfoCard } from "./components/layout/ResponsiveInfoCard.jsx";
import { ResponsiveTitleBar } from "./components/layout/ResponsiveTitleBar.jsx";
import {
  EnableMemoryCard,
  GiveYourAiAMemoryColumn,
  GiveYourAiAMemoryHeading,
  MemoriesExplanation,
  MemoriesIntroduction,
  MemoryBookmarkTile,
  MemoryColumn,
} from "./MemoriesElements.jsx";
const useStoredMemorySettings = createPersistedState("useMemorySettings");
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
  const [memorySettings, setMemorySettings] = useStoredMemorySettings({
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
const MemoriesApi = {
  default: Memories,
};
export { MemoriesApi };
export {
  useMemorySettings,
  useDeletedMemoryIDs,
  useFolderList,
  MEMORY_SCOPE_GLOBAL,
  MEMORY_SCOPE_AGENT,
  MEMORY_SCOPE_PROJECT,
  getMemoryScopeLabel,
  memoryScopeStyles,
};
