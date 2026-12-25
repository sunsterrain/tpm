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
import { Column } from "./components/ui/Column.jsx";
import { Row } from "./components/ui/Row.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { Paragraph } from "./components/ui/Paragraph.jsx";
import { ContainerBox } from "./components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "./components/ui/ResponsiveGrid.jsx";
import { ContainedCardImage } from "./components/common/ContainedCardImage.jsx";
import { FeatureBlurb } from "./components/blocks/FeatureBlurb.jsx";
import { Box } from "./components/ui/Box.jsx";
const useMemorySettings2 = createPersistedState("useMemorySettings");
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
  const [memorySettings, setMemorySettings] = useMemorySettings2({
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
      <Column fullWidth className="min-h-full" px="6" pt="6" pb="6">
        <Column align="start" justify="between" gap="2" fullWidth responsiveRow>
          <div>
            <Heading scale="xl3" weight="bold">
              <Trans id="v8o-Rn" /* Memory */ />
            </Heading>
            <Box textSize="sm" mt="2" tone="captionGray" maxWidth="2xl">
              <Trans
                id="0x5sXY" /* Review the facts and notes AI remembers across your chats. */
              />
            </Box>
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
        </Column>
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
            <Column
              fullWidth
              growWide
              align="center"
              justify="center"
              textAlign="center"
              px="4"
              py="10"
            >
              <Stack
                tone="link"
                fill="blue"
                layout="row"
                align="center"
                justify="center"
                rounded="3xl"
                w="20"
                className="h-20"
              >
                <BookmarkRibbonIcon className="w-10 h-10" />
              </Stack>
              <Heading level={3} mt="5" scale="xl" weight="semibold">
                <Trans id="xxjzWm" /* Give your AI a memory */ />
              </Heading>
              <Paragraph mt="2" maxWidth="lg" scale="sm" tone="body">
                <Trans
                  id="PCtX1b" /* AI models identify relevant facts and notes throughout your conversations and save them to... */
                />
              </Paragraph>
              <ThemedButton
                data-element-id="memory-enable-button"
                mt="5"
                onClick={handleClick}
              >
                <Trans id="Vhf_iw" /* Enable memory */ />
              </ThemedButton>
            </Column>
          ) : (
            <MemorySearchInput />
          )}
        </Box>
      </Column>
      <AppDialog
        data-element-id="memory-guide-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        max2={true}
      >
        <ContainerBox space="6" antialiased spaceAt600="8">
          <Stack textAlign="center" weight="semibold" textSize="2xl">
            <Trans id="WB5-dc" /* How memory works */ />
          </Stack>
          <Stack
            rounded="2xl"
            fill="slateFaint"
            padding="4"
            textSize="base"
            extraClassName="dark:bg-white/5"
            paddingAt600="5"
          >
            <Row align="start" gap="3">
              <Stack
                mt="0.5"
                noShrink
                rounded="full"
                fill="accent"
                padding="1.5"
                extraClassName="text-white"
              >
                <BookmarkRibbonIcon className="w-4 h-4" />
              </Stack>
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
          </Stack>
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
              <Box
                line="slate"
                padding="4"
                rounded="xl"
                gapAt380="4"
                paddingAt600="5"
                bordered
                className="@[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[600px]:block"
              >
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
              </Box>
              <Box
                line="slate"
                padding="4"
                rounded="xl"
                gapAt380="4"
                paddingAt600="5"
                bordered
                className="@[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[600px]:block"
              >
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
              </Box>
              <Box
                line="slate"
                padding="4"
                rounded="xl"
                gapAt380="4"
                paddingAt600="5"
                bordered
                className="@[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[600px]:block"
              >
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
              </Box>
            </ResponsiveGrid>
          </Stack>
          <Stack
            rounded="2xl"
            fill="slateFaint"
            padding="4"
            textSize="base"
            extraClassName="dark:bg-white/5"
            paddingAt600="5"
          >
            <Row align="start" gap="3">
              <Stack
                mt="0.5"
                noShrink
                rounded="full"
                className="bg-emerald-600"
                padding="1.5"
                extraClassName="text-white"
              >
                <UserFilledIcon className="h-4 w-4" aria-hidden="true" />
              </Stack>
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
          </Stack>
          {enableGlobal ? null : (
            <Box
              line="slate"
              textAlign="center"
              pt="5"
              borderTop
              className="@[600px]:pt-6"
            >
              <ThemedButton
                data-element-id="memory-guide-enable-button"
                onClick={() => {
                  handleClick();
                  setIsOpen(false);
                }}
              >
                <Trans id="Vhf_iw" /* Enable memory */ />
              </ThemedButton>
            </Box>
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
