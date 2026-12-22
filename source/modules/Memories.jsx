import { UserFilledIcon } from "./icons/UserFilledIcon.jsx";
import { TabBar } from "./ui/TabBar.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { GlobeIcon } from "./icons/GlobeIcon.jsx";
import "react/jsx-runtime";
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
import * as React from "react";
import "./ui/SearchInput.jsx";
import "./ui/PrefixedSelect.jsx";
import "./chat/ExamplesFolderLocalization.jsx";
import { BookmarkRibbonIcon } from "./icons/BookmarkRibbonIcon.jsx";
let MemoriesApi;
let useMemorySettings = createPersistedState("useMemorySettings");
import { SettingsMemoryGlobalToggleView } from "./MemoriesParts/SettingsMemoryGlobalToggleView.jsx";
let useDeletedMemoryIDs = createPersistedState("useDeletedMemoryIDs");
let useFolderList = createPersistedState("useFolderList");
let MEMORY_SCOPE_GLOBAL = "global";
let MEMORY_SCOPE_AGENT = "agent";
let MEMORY_SCOPE_PROJECT = "project";
let memoryScopeStyles = {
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
let getMemoryScopeLabel = (value) =>
  value === "global"
    ? i18n._({
        id: "2GT3Hf",
      })
    : value === "agent"
      ? i18n._({
          id: "iEQQyu",
        })
      : value === "project"
        ? i18n._({
            id: "e0NrBM",
          })
        : value;
import { MemorySearchInputView } from "./MemoriesParts/MemorySearchInputView.jsx";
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
let useMemorySettings2 = createPersistedState("useMemorySettings");
function Memories() {
  let tabList = React.useMemo(
      () => [
        {
          id: "saved",
          label: i18n._({
            id: "4MnNRi",
          }),
        },
        {
          id: "settings",
          label: i18n._({
            id: "Tz0i8g",
          }),
        },
      ],
      [],
    ),
    [selectedTab, setSelectedTab] = React.useState(tabList[0]),
    [isOpen, setIsOpen] = React.useState(false),
    [memorySettings2, setMemorySettings2] = useMemorySettings2({
      ...DEFAULT_MEMORY_SETTINGS,
    }),
    { userMemories } = useUserMemories(),
    options = {
      ...DEFAULT_MEMORY_SETTINGS,
      ...(memorySettings2 || {}),
    },
    enableGlobal =
      options.enableGlobal || options.enableAgent || options.enableProject,
    isMissing = !enableGlobal && !userMemories?.length,
    matches = isMissing && selectedTab.id === "saved",
    handleClick = () => {
      setMemorySettings2((previousMemorySettings2) => ({
        ...DEFAULT_MEMORY_SETTINGS,
        ...(previousMemorySettings2 || {}),
        enableGlobal: true,
        enableAgent: true,
        enableProject: true,
      }));
      setSelectedTab(tabList.find((item) => item.id === "settings"));
    };
  return (
    <ScreenScroller>
      <Column fullWidth className="min-h-full" px="6" pt="6" pb="6">
        <Column align="start" justify="between" gap="2" fullWidth responsiveRow>
          <div>
            <Heading scale="xl3" weight="bold">
              <Trans id="v8o-Rn" />
            </Heading>
            <div className="text-gray-500 text-sm mt-2 max-w-2xl">
              <Trans id="0x5sXY" />
            </div>
          </div>
          <ThemedButton
            data-element-id="memory-guide-button"
            onClick={() => setIsOpen(true)}
            theme="blue"
            className="whitespace-nowrap"
          >
            <span>
              <Trans id="8AULTO" />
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
        <div
          className={
            matches
              ? "w-full mt-6 flex-grow flex"
              : "w-full max-w-[800px] mt-6 flex-grow"
          }
        >
          {selectedTab.id === "settings" ? (
            <SettingsMemoryGlobalToggleView />
          ) : isMissing ? (
            <Column
              fullWidth
              className="flex-grow"
              align="center"
              justify="center"
              textAlign="center"
              px="4"
              py="10"
            >
              <div className="w-20 h-20 rounded-3xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <BookmarkRibbonIcon className="w-10 h-10" />
              </div>
              <Heading level={3} mt="5" scale="xl" weight="semibold">
                <Trans id="xxjzWm" />
              </Heading>
              <Paragraph mt="2" className="max-w-lg" scale="sm" tone="body">
                <Trans id="PCtX1b" />
              </Paragraph>
              <ThemedButton
                data-element-id="memory-enable-button"
                className="mt-5"
                onClick={handleClick}
              >
                <Trans id="Vhf_iw" />
              </ThemedButton>
            </Column>
          ) : (
            <MemorySearchInputView />
          )}
        </div>
      </Column>
      <AppDialog
        data-element-id="memory-guide-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        max2={true}
      >
        <ContainerBox space="6" antialiased spaceAt600="8">
          <Stack textAlign="center" weight="semibold" className="text-2xl">
            <Trans id="WB5-dc" />
          </Stack>
          <Stack
            rounded="2xl"
            className="bg-slate-50"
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
                className="bg-blue-600"
                padding="1.5"
                extraClassName="text-white"
              >
                <BookmarkRibbonIcon className="w-4 h-4" />
              </Stack>
              <Stack minZero space="1.5">
                <Paragraph scale="lg" weight="semibold">
                  <Trans id="mtJyb2" />
                </Paragraph>
                <Paragraph className="max-w-4xl" tone="body">
                  <Trans id="bBae9-" />
                </Paragraph>
              </Stack>
            </Row>
          </Stack>
          <Stack space="3" textSize="base" spaceAt600="4">
            <Paragraph scale="lg" weight="semibold">
              <Trans id="lVnbh6" />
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
              <div className="rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5">
                <ContainedCardImage
                  src="/assets/memory/global-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <FeatureBlurb title={<Trans id="MqHdML" />}>
                  <Trans id="XrtzXD" />
                </FeatureBlurb>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5">
                <ContainedCardImage
                  src="/assets/memory/agent-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <FeatureBlurb title={<Trans id="Ly46Ke" />}>
                  <Trans id="5YWVdq" />
                </FeatureBlurb>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5">
                <ContainedCardImage
                  src="/assets/memory/project-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <FeatureBlurb title={<Trans id="S57Hbx" />}>
                  <Trans id="K9eg3N" />
                </FeatureBlurb>
              </div>
            </ResponsiveGrid>
          </Stack>
          <Stack
            rounded="2xl"
            className="bg-slate-50"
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
                  <Trans id="i2Hs-t" />
                </Paragraph>
                <Paragraph tone="body">
                  <Trans id="vn-1xP" />
                </Paragraph>
              </Stack>
            </Row>
          </Stack>
          {enableGlobal ? null : (
            <div className="border-t border-slate-200 pt-5 text-center dark:border-slate-700 @[600px]:pt-6">
              <ThemedButton
                data-element-id="memory-guide-enable-button"
                onClick={() => {
                  handleClick();
                  setIsOpen(false);
                }}
              >
                <Trans id="Vhf_iw" />
              </ThemedButton>
            </div>
          )}
        </ContainerBox>
      </AppDialog>
    </ScreenScroller>
  );
}
MemoriesApi = {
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
