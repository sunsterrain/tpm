import type { ComponentProps, SetStateAction } from "react";

import { GlobeIcon } from "../../../shared/icons/GlobeIcon.tsx";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.tsx";
import { useMemorySettings } from "../agentPreferences.ts";
import { DEFAULT_MEMORY_SETTINGS } from "../MemoryCommandRuntime.ts";
import { i18n } from "@lingui/core";

import { ShrinkableStartBox } from "../ui/ShrinkableStartBox.tsx";
import { ContainedImage } from "../ui/ContainedImage.tsx";
import { SettingExplanation } from "../ui/SettingExplanation.tsx";
import { SettingsOutlineCard } from "../ui/SettingsOutlineCard.tsx";

import { ChatbotIcon } from "../../../shared/icons/ChatbotIcon.tsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.tsx";

function GlobalMemoryPicture(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center w-full shrink-0 rounded-xl mt-4 px-2 sm:mt-0 h-36 sm:w-[20rem] bg-blue-50/70 dark:bg-blue-500/10"
      {...props}
    />
  );
}

function AgentMemoryPicture(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center w-full shrink-0 rounded-xl mt-4 px-2 sm:mt-0 h-36 sm:w-[20rem] bg-purple-50/70 dark:bg-purple-500/10"
      {...props}
    />
  );
}

function ProjectMemoryPicture(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center w-full shrink-0 rounded-xl mt-4 px-2 sm:mt-0 h-36 sm:w-[20rem] bg-amber-50/70 dark:bg-amber-500/10"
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
    <div className="space-y-4">
      <SettingsOutlineCard>
        <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr),20rem] gap-x-4 w-full">
          <ShrinkableStartBox>
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-global-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <div className="flex items-center gap-x-2 pe-2">
                  <GlobeIcon className="w-6 h-6 shrink-0 text-green-500" aria-hidden="true" />
                  <div>{i18n._("Global memory")}</div>
                </div>
              }
              enabled={settings.enableGlobal}
              setEnabled={(enableGlobal) =>
                updateMemorySettings({
                  enableGlobal,
                })
              }
            />
            <SettingExplanation>
              {i18n._("Included in every chat, including chats without an agent or project.")}
            </SettingExplanation>
          </ShrinkableStartBox>
          <GlobalMemoryPicture>
            <ContainedImage src="/assets/memory/global-memory.svg" alt={""} aria-hidden="true" />
          </GlobalMemoryPicture>
        </div>
      </SettingsOutlineCard>
      <SettingsOutlineCard>
        <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr),20rem] gap-x-4 w-full">
          <ShrinkableStartBox>
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-agent-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <div className="flex items-center gap-x-2 pe-2">
                  <ChatbotIcon
                    className="h-6 w-6 shrink-0 text-purple-600 dark:text-purple-400"
                    aria-hidden="true"
                  />
                  <div>{i18n._("Agent scoped memory")}</div>
                </div>
              }
              enabled={settings.enableAgent}
              setEnabled={(enableAgent) =>
                updateMemorySettings({
                  enableAgent,
                })
              }
            />
            <SettingExplanation>
              {i18n._(
                "Added alongside global memories only in chats with that agent. Each agent keeps its own memories.",
              )}
            </SettingExplanation>
          </ShrinkableStartBox>
          <AgentMemoryPicture>
            <ContainedImage src="/assets/memory/agent-memory.svg" alt={""} aria-hidden="true" />
          </AgentMemoryPicture>
        </div>
      </SettingsOutlineCard>
      <SettingsOutlineCard>
        <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr),20rem] gap-x-4 w-full">
          <ShrinkableStartBox>
            <ConfigurableToggleSwitch
              data-element-id="settings-memory-project-toggle"
              className="w-fit"
              allowShrink={true}
              size="small"
              labelClassName="text-base font-semibold min-w-[220px]"
              label={
                <div className="flex items-center gap-x-2 pe-2">
                  <FolderFilledIcon
                    className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>{i18n._("Project scoped memory")}</div>
                </div>
              }
              enabled={settings.enableProject}
              setEnabled={(enableProject) =>
                updateMemorySettings({
                  enableProject,
                })
              }
            />
            <SettingExplanation>
              {i18n._(
                "Added alongside global memories only in chats within that project. Each project keeps its own memories.",
              )}
            </SettingExplanation>
          </ShrinkableStartBox>
          <ProjectMemoryPicture>
            <ContainedImage src="/assets/memory/project-memory.svg" alt={""} aria-hidden="true" />
          </ProjectMemoryPicture>
        </div>
      </SettingsOutlineCard>
    </div>
  );
}
