import { UserFilledIcon } from "./icons/UserFilledIcon.jsx";
import { TabBar } from "./ui/TabBar.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { GlobeIcon } from "./icons/GlobeIcon.jsx";
import "react/jsx-runtime";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"],
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"],
};
import "./ui/ConfigurableToggleSwitch.jsx";
import { FolderFilledIcon } from "./agents/MemoryDetailDialog.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./agents/MemoryCommandRuntime.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "./agents/MemoryCommandRuntime.jsx";
import { LocalState } from "./LocalState.jsx";
import { AppDialog } from "./Dialog.jsx";
import "./ui/ConfirmationButton.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import * as DateFnsPackage from "date-fns";
const DateFnsImport = {
  f: DateFnsPackage["formatDistanceToNow"],
};
import "./agents/UserCharactersHook.jsx";
import { useUserMemories } from "./Session.jsx";
import * as React from "react";
import "./ui/SearchInput.jsx";
import { PrefixedSelectApi as PrefixedSelectApiImport } from "./ui/PrefixedSelect.jsx";
import "./chat/ExamplesFolderLocalization.jsx";
import { BookmarkRibbonIcon } from "./icons/BookmarkRibbonIcon.jsx";
let MemoriesApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
MemoryCommandRuntimeApiImport;
let useMemorySettings = LocalState("useMemorySettings");
import { SettingsMemoryGlobalToggleView } from "./MemoriesParts/SettingsMemoryGlobalToggleView.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var DateFns = DateFnsImport;
var PrefixedSelectApi = PrefixedSelectApiImport;
let useDeletedMemoryIDs = LocalState("useDeletedMemoryIDs");
let useFolderList = LocalState("useFolderList");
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
    ? LinguiCore.f._({
        id: "2GT3Hf",
      })
    : value === "agent"
      ? LinguiCore.f._({
          id: "iEQQyu",
        })
      : value === "project"
        ? LinguiCore.f._({
            id: "e0NrBM",
          })
        : value;
import { MemorySearchInputView } from "./MemoriesParts/MemorySearchInputView.jsx";
import { ScreenScroller } from "./components/common/ScreenScroller.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Text } from "./components/ui/Text.jsx";
import { ContainerBox } from "./components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "./components/ui/ResponsiveGrid.jsx";
import { ContainedCardImage } from "./components/common/ContainedCardImage.jsx";
let useMemorySettings2 = LocalState("useMemorySettings");
function Memories() {
  let tabList = React.useMemo(
      () => [
        {
          id: "saved",
          label: LinguiCore.f._({
            id: "4MnNRi",
          }),
        },
        {
          id: "settings",
          label: LinguiCore.f._({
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
      <Stack
        fullWidth
        className="min-h-full"
        layout="column"
        px="6"
        pt="6"
        pb="6"
      >
        <Stack
          layout="column"
          align="start"
          justify="between"
          gap="2"
          fullWidth
          responsiveRow
        >
          <div>
            <Text as="h2" scale="xl3" weight="bold">
              <LinguiReact.O id="v8o-Rn" />
            </Text>
            <div className="text-gray-500 text-sm mt-2 max-w-2xl">
              <LinguiReact.O id="0x5sXY" />
            </div>
          </div>
          <ThemedButton
            data-element-id="memory-guide-button"
            onClick={() => setIsOpen(true)}
            theme="blue"
            className="whitespace-nowrap"
          >
            <span>
              <LinguiReact.O id="8AULTO" />
            </span>
          </ThemedButton>
        </Stack>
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
            <Stack
              fullWidth
              className="flex-grow"
              layout="column"
              align="center"
              justify="center"
              textAlign="center"
              px="4"
              py="10"
            >
              <div className="w-20 h-20 rounded-3xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <BookmarkRibbonIcon className="w-10 h-10" />
              </div>
              <Text as="h3" mt="5" scale="xl" weight="semibold">
                <LinguiReact.O id="xxjzWm" />
              </Text>
              <Text as="p" mt="2" className="max-w-lg" scale="sm" tone="body">
                <LinguiReact.O id="PCtX1b" />
              </Text>
              <ThemedButton
                data-element-id="memory-enable-button"
                className="mt-5"
                onClick={handleClick}
              >
                <LinguiReact.O id="Vhf_iw" />
              </ThemedButton>
            </Stack>
          ) : (
            <MemorySearchInputView />
          )}
        </div>
      </Stack>
      <AppDialog
        data-element-id="memory-guide-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        max2={true}
      >
        <ContainerBox space="6" antialiased spaceAt600="8">
          <Stack textAlign="center" weight="semibold" className="text-2xl">
            <LinguiReact.O id="WB5-dc" />
          </Stack>
          <Stack
            rounded="2xl"
            className="bg-slate-50"
            padding="4"
            textSize="base"
            extraClassName="dark:bg-white/5"
            paddingAt600="5"
          >
            <Stack layout="row" align="start" gap="3">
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
                <Text as="p" scale="lg" weight="semibold">
                  <LinguiReact.O id="mtJyb2" />
                </Text>
                <Text as="p" className="max-w-4xl" tone="body">
                  <LinguiReact.O id="bBae9-" />
                </Text>
              </Stack>
            </Stack>
          </Stack>
          <Stack space="3" textSize="base" spaceAt600="4">
            <Text as="p" scale="lg" weight="semibold">
              <LinguiReact.O id="lVnbh6" />
            </Text>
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
                <Stack minZero>
                  <Text
                    as="p"
                    mt="3"
                    weight="semibold"
                    className="@[380px]:mt-0 @[600px]:mt-3"
                  >
                    <LinguiReact.O id="MqHdML" />
                  </Text>
                  <Text as="p" mt="1" scale="sm" tone="body">
                    <LinguiReact.O id="XrtzXD" />
                  </Text>
                </Stack>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5">
                <ContainedCardImage
                  src="/assets/memory/agent-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <Stack minZero>
                  <Text
                    as="p"
                    mt="3"
                    weight="semibold"
                    className="@[380px]:mt-0 @[600px]:mt-3"
                  >
                    <LinguiReact.O id="Ly46Ke" />
                  </Text>
                  <Text as="p" mt="1" scale="sm" tone="body">
                    <LinguiReact.O id="5YWVdq" />
                  </Text>
                </Stack>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 @[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[380px]:gap-4 dark:border-slate-700 @[600px]:block @[600px]:p-5">
                <ContainedCardImage
                  src="/assets/memory/project-memory.svg"
                  alt={""}
                  aria-hidden="true"
                />
                <Stack minZero>
                  <Text
                    as="p"
                    mt="3"
                    weight="semibold"
                    className="@[380px]:mt-0 @[600px]:mt-3"
                  >
                    <LinguiReact.O id="S57Hbx" />
                  </Text>
                  <Text as="p" mt="1" scale="sm" tone="body">
                    <LinguiReact.O id="K9eg3N" />
                  </Text>
                </Stack>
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
            <Stack layout="row" align="start" gap="3">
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
                <Text as="p" scale="lg" weight="semibold">
                  <LinguiReact.O id="i2Hs-t" />
                </Text>
                <Text as="p" tone="body">
                  <LinguiReact.O id="vn-1xP" />
                </Text>
              </Stack>
            </Stack>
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
                <LinguiReact.O id="Vhf_iw" />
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
  LinguiCore,
  useDeletedMemoryIDs,
  useFolderList,
  ChatRuntimeContextApi,
  MEMORY_SCOPE_GLOBAL,
  MEMORY_SCOPE_AGENT,
  MEMORY_SCOPE_PROJECT,
  getMemoryScopeLabel,
  PrefixedSelectApi,
  DateFns,
  memoryScopeStyles,
  LinguiReact,
};
