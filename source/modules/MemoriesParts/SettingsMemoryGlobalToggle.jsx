import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useMemorySettings } from "../Memories.jsx";
import { FolderFilledIcon } from "../agents/MemoryDetailDialog.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../agents/MemoryCommandRuntime.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { ShrinkableStartBox } from "../components/common/ShrinkableStartBox.jsx";
import { ContainedImage } from "../components/common/ContainedImage.jsx";
export function SettingsMemoryGlobalToggle() {
  const [memorySettings, setMemorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const options = {
    ...DEFAULT_MEMORY_SETTINGS,
    ...(memorySettings || {}),
  };
  const updateMemorySettings = (changes) => {
    setMemorySettings((previousMemorySettings) => ({
      ...DEFAULT_MEMORY_SETTINGS,
      ...(previousMemorySettings || {}),
      ...changes,
    }));
  };
  return (
    <Stack space="4">
      <Stack
        rounded="2xl"
        bordered
        className="border-slate-200"
        padding="4"
        extraClassName="dark:border-slate-700"
        paddingSm="5"
      >
        <ResponsiveGrid
          columns={{
            base: "[minmax(0,1fr)]",
            sm: "[minmax(0,1fr),20rem]",
          }}
          gapX={4}
          fullWidth
        >
          <ShrinkableStartBox>
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-global-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <Row gapX="2" className="pe-2">
                  <GlobeIcon
                    className="h-6 w-6 shrink-0 text-green-500"
                    aria-hidden="true"
                  />
                  <div>
                    {i18n._({
                      id: "MqHdML" /* Global memory */,
                    })}
                  </div>
                </Row>
              }
              enabled={options.enableGlobal}
              setEnabled={(enableGlobal) =>
                updateMemorySettings({
                  enableGlobal,
                })
              }
            />
            <Stack
              mt="2"
              textSize="sm"
              weight="normal"
              className="text-slate-600 dark:text-slate-400"
            >
              {i18n._({
                id: "Rx6gcY" /* Included in every chat, including chats without an agent or project. */,
              })}
            </Stack>
          </ShrinkableStartBox>
          <CenteredRow
            fullWidth
            noShrink
            rounded="xl"
            mt="4"
            px="2"
            mtSm="0"
            className="h-36 sm:w-[20rem] bg-blue-50/70 dark:bg-blue-500/10"
          >
            <ContainedImage
              src="/assets/memory/global-memory.svg"
              alt={""}
              aria-hidden="true"
            />
          </CenteredRow>
        </ResponsiveGrid>
      </Stack>
      <Stack
        rounded="2xl"
        bordered
        className="border-slate-200"
        padding="4"
        extraClassName="dark:border-slate-700"
        paddingSm="5"
      >
        <ResponsiveGrid
          columns={{
            base: "[minmax(0,1fr)]",
            sm: "[minmax(0,1fr),20rem]",
          }}
          gapX={4}
          fullWidth
        >
          <ShrinkableStartBox>
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-agent-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <Row gapX="2" className="pe-2">
                  <ChatbotIcon
                    className="h-6 w-6 shrink-0 text-purple-600 dark:text-purple-400"
                    aria-hidden="true"
                  />
                  <div>
                    {i18n._({
                      id: "Ly46Ke" /* Agent scoped memory */,
                    })}
                  </div>
                </Row>
              }
              enabled={options.enableAgent}
              setEnabled={(enableAgent) =>
                updateMemorySettings({
                  enableAgent,
                })
              }
            />
            <Stack
              mt="2"
              textSize="sm"
              weight="normal"
              className="text-slate-600 dark:text-slate-400"
            >
              {i18n._({
                id: "Ha1Lvj" /* Added alongside global memories only in chats with that agent. Each agent keeps its own me... */,
              })}
            </Stack>
          </ShrinkableStartBox>
          <CenteredRow
            fullWidth
            noShrink
            rounded="xl"
            mt="4"
            px="2"
            mtSm="0"
            className="h-36 sm:w-[20rem] bg-purple-50/70 dark:bg-purple-500/10"
          >
            <ContainedImage
              src="/assets/memory/agent-memory.svg"
              alt={""}
              aria-hidden="true"
            />
          </CenteredRow>
        </ResponsiveGrid>
      </Stack>
      <Stack
        rounded="2xl"
        bordered
        className="border-slate-200"
        padding="4"
        extraClassName="dark:border-slate-700"
        paddingSm="5"
      >
        <ResponsiveGrid
          columns={{
            base: "[minmax(0,1fr)]",
            sm: "[minmax(0,1fr),20rem]",
          }}
          gapX={4}
          fullWidth
        >
          <ShrinkableStartBox>
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-project-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <Row gapX="2" className="pe-2">
                  <FolderFilledIcon
                    className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    {i18n._({
                      id: "S57Hbx" /* Project scoped memory */,
                    })}
                  </div>
                </Row>
              }
              enabled={options.enableProject}
              setEnabled={(enableProject) =>
                updateMemorySettings({
                  enableProject,
                })
              }
            />
            <Stack
              mt="2"
              textSize="sm"
              weight="normal"
              className="text-slate-600 dark:text-slate-400"
            >
              {i18n._({
                id: "EN3KdA" /* Added alongside global memories only in chats within that project. Each project keeps its... */,
              })}
            </Stack>
          </ShrinkableStartBox>
          <CenteredRow
            fullWidth
            noShrink
            rounded="xl"
            mt="4"
            px="2"
            mtSm="0"
            className="h-36 sm:w-[20rem] bg-amber-50/70 dark:bg-amber-500/10"
          >
            <ContainedImage
              src="/assets/memory/project-memory.svg"
              alt={""}
              aria-hidden="true"
            />
          </CenteredRow>
        </ResponsiveGrid>
      </Stack>
    </Stack>
  );
}
