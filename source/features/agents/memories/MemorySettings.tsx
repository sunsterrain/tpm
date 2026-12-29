import type { SetStateAction, ComponentProps } from "react";
import type { Agent } from "../../../shared/types";
import { GlobeIcon } from "../../../shared/icons/GlobeIcon.tsx";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.tsx";
import { useMemorySettings } from "../agentPreferences.ts";
import { DEFAULT_MEMORY_SETTINGS } from "../MemoryCommandRuntime.ts";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { ShrinkableStartBox } from "../ui/ShrinkableStartBox.tsx";
import { ContainedImage } from "../ui/ContainedImage.tsx";
import { SettingExplanation } from "../ui/SettingExplanation.tsx";
import { SettingsOutlineCard } from "../ui/SettingsOutlineCard.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { ChatbotIcon } from "../../../shared/icons/ChatbotIcon.tsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

function GlobalMemoryPicture(props: StackProps) {
  return (
    <CenteredRow
      fullWidth
      noShrink
      rounded="xl"
      mt="4"
      px="2"
      mtSm="0"
      className="h-36 sm:w-[20rem] bg-blue-50/70 dark:bg-blue-500/10"
      {...props}
    />
  );
}

function AgentMemoryIcon(props: ComponentProps<typeof ChatbotIcon>) {
  return (
    <ChatbotIcon className="h-6 w-6 shrink-0 text-purple-600 dark:text-purple-400" {...props} />
  );
}

function AgentMemoryPicture(props: StackProps) {
  return (
    <CenteredRow
      fullWidth
      noShrink
      rounded="xl"
      mt="4"
      px="2"
      mtSm="0"
      className="h-36 sm:w-[20rem] bg-purple-50/70 dark:bg-purple-500/10"
      {...props}
    />
  );
}

function ProjectMemoryIcon(props: ComponentProps<typeof FolderFilledIcon>) {
  return (
    <FolderFilledIcon className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" {...props} />
  );
}

function ProjectMemoryPicture(props: StackProps) {
  return (
    <CenteredRow
      fullWidth
      noShrink
      rounded="xl"
      mt="4"
      px="2"
      mtSm="0"
      className="h-36 sm:w-[20rem] bg-amber-50/70 dark:bg-amber-500/10"
      {...props}
    />
  );
}

export function MemorySettings() {
  const [memorySettings, setMemorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const settings = {
    ...DEFAULT_MEMORY_SETTINGS,
    ...(memorySettings || {}),
  };
  const updateMemorySettings = (
    changes:
      | { enableGlobal: SetStateAction<boolean> }
      | { enableAgent: SetStateAction<boolean> }
      | { enableProject: SetStateAction<boolean> },
  ) => {
    setMemorySettings((previousMemorySettings: any) => ({
      ...DEFAULT_MEMORY_SETTINGS,
      ...(previousMemorySettings || {}),
      ...changes,
    }));
  };
  return (
    <Stack space="4">
      <SettingsOutlineCard>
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
                <Row gapX="2" pe="2">
                  <GlobeIcon size="6" noShrink tone="green-500" aria-hidden="true" />
                  <div>
                    {i18n._({
                      id: "MqHdML" /* Global memory */,
                    })}
                  </div>
                </Row>
              }
              enabled={settings.enableGlobal}
              setEnabled={(enableGlobal) =>
                updateMemorySettings({
                  enableGlobal,
                })
              }
            />
            <SettingExplanation>
              {i18n._({
                id: "Rx6gcY" /* Included in every chat, including chats without an agent or project. */,
              })}
            </SettingExplanation>
          </ShrinkableStartBox>
          <GlobalMemoryPicture>
            <ContainedImage src="/assets/memory/global-memory.svg" alt={""} aria-hidden="true" />
          </GlobalMemoryPicture>
        </ResponsiveGrid>
      </SettingsOutlineCard>
      <SettingsOutlineCard>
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
                <Row gapX="2" pe="2">
                  <AgentMemoryIcon aria-hidden="true" />
                  <div>
                    {i18n._({
                      id: "Ly46Ke" /* Agent scoped memory */,
                    })}
                  </div>
                </Row>
              }
              enabled={settings.enableAgent}
              setEnabled={(enableAgent) =>
                updateMemorySettings({
                  enableAgent,
                })
              }
            />
            <SettingExplanation>
              {i18n._({
                id: "Ha1Lvj" /* Added alongside global memories only in chats with that agent. Each agent keeps its own me... */,
              })}
            </SettingExplanation>
          </ShrinkableStartBox>
          <AgentMemoryPicture>
            <ContainedImage src="/assets/memory/agent-memory.svg" alt={""} aria-hidden="true" />
          </AgentMemoryPicture>
        </ResponsiveGrid>
      </SettingsOutlineCard>
      <SettingsOutlineCard>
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
                <Row gapX="2" pe="2">
                  <ProjectMemoryIcon aria-hidden="true" />
                  <div>
                    {i18n._({
                      id: "S57Hbx" /* Project scoped memory */,
                    })}
                  </div>
                </Row>
              }
              enabled={settings.enableProject}
              setEnabled={(enableProject) =>
                updateMemorySettings({
                  enableProject,
                })
              }
            />
            <SettingExplanation>
              {i18n._({
                id: "EN3KdA" /* Added alongside global memories only in chats within that project. Each project keeps its... */,
              })}
            </SettingExplanation>
          </ShrinkableStartBox>
          <ProjectMemoryPicture>
            <ContainedImage src="/assets/memory/project-memory.svg" alt={""} aria-hidden="true" />
          </ProjectMemoryPicture>
        </ResponsiveGrid>
      </SettingsOutlineCard>
    </Stack>
  );
}
