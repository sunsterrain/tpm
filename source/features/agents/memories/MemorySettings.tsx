import type { SetStateAction, ReactNode } from "react";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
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
      <MemoryScopeCard
        data-element-id="settings-memory-global-toggle"
        icon={<GlobeIcon className="w-6 h-6 shrink-0 text-green-500" aria-hidden="true" />}
        title={i18n._("Global memory")}
        explanation={i18n._("Included in every chat, including chats without an agent or project.")}
        picture="/assets/memory/global-memory.svg"
        pictureClassName="bg-blue-50/70 dark:bg-blue-500/10"
        enabled={settings.enableGlobal}
        setEnabled={(enableGlobal) => updateMemorySettings({ enableGlobal })}
      />
      <MemoryScopeCard
        data-element-id="settings-memory-agent-toggle"
        icon={
          <ChatbotIcon
            className="h-6 w-6 shrink-0 text-purple-600 dark:text-purple-400"
            aria-hidden="true"
          />
        }
        title={i18n._("Agent scoped memory")}
        explanation={i18n._(
          "Added alongside global memories only in chats with that agent. Each agent keeps its own memories.",
        )}
        picture="/assets/memory/agent-memory.svg"
        pictureClassName="bg-purple-50/70 dark:bg-purple-500/10"
        enabled={settings.enableAgent}
        setEnabled={(enableAgent) => updateMemorySettings({ enableAgent })}
      />
      <MemoryScopeCard
        data-element-id="settings-memory-project-toggle"
        icon={
          <FolderFilledIcon
            className="h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
        }
        title={i18n._("Project scoped memory")}
        explanation={i18n._(
          "Added alongside global memories only in chats within that project. Each project keeps its own memories.",
        )}
        picture="/assets/memory/project-memory.svg"
        pictureClassName="bg-amber-50/70 dark:bg-amber-500/10"
        enabled={settings.enableProject}
        setEnabled={(enableProject) => updateMemorySettings({ enableProject })}
      />
    </div>
  );
}

interface MemoryScopeCardProps {
  "data-element-id": string;
  icon: ReactNode;
  title: string;
  explanation: string;
  picture: string;
  pictureClassName: string;
  enabled: boolean;
  setEnabled: (enabled: SetStateAction<boolean>) => void;
}

/** One kind of memory: its switch, what it does, and a picture of where it is used. */
function MemoryScopeCard({
  "data-element-id": elementId,
  icon,
  title,
  explanation,
  picture,
  pictureClassName,
  enabled,
  setEnabled,
}: MemoryScopeCardProps) {
  return (
    <SettingsOutlineCard>
      <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr),20rem] gap-x-4 w-full">
        <ShrinkableStartBox>
          <ConfigurableToggleSwitch
            data-element-id={elementId}
            className="w-fit"
            allowShrink={true}
            size="small"
            labelClassName="text-base font-semibold min-w-[220px]"
            label={
              <div className="flex items-center gap-x-2 pe-2">
                {icon}
                <div>{title}</div>
              </div>
            }
            enabled={enabled}
            setEnabled={setEnabled}
          />
          <SettingExplanation>{explanation}</SettingExplanation>
        </ShrinkableStartBox>
        <div
          className={joinClassNames(
            "flex items-center justify-center w-full shrink-0 rounded-xl mt-4 px-2 sm:mt-0 h-36 sm:w-[20rem]",
            pictureClassName,
          )}
        >
          <ContainedImage src={picture} alt="" aria-hidden="true" />
        </div>
      </div>
    </SettingsOutlineCard>
  );
}
