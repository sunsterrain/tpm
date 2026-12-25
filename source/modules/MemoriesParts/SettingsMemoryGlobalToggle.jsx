import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useMemorySettings } from "../Memories.jsx";

import { DEFAULT_MEMORY_SETTINGS } from "../agents/MemoryCommandRuntime.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";

import { Row } from "../components/ui/Row.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { ShrinkableStartBox } from "../components/common/ShrinkableStartBox.jsx";
import { ContainedImage } from "../components/common/ContainedImage.jsx";
import { SettingExplanation } from "../components/layout/SettingExplanation.jsx";
import { SettingsOutlineCard } from "../components/layout/SettingsOutlineCard.jsx";
import {
  AgentMemoryIcon,
  AgentMemoryPicture,
  GlobalMemoryPicture,
  ProjectMemoryIcon,
  ProjectMemoryPicture,
} from "./SettingsMemoryGlobalToggleElements.jsx";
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
            <SettingExplanation>
              {i18n._({
                id: "Rx6gcY" /* Included in every chat, including chats without an agent or project. */,
              })}
            </SettingExplanation>
          </ShrinkableStartBox>
          <GlobalMemoryPicture>
            <ContainedImage
              src="/assets/memory/global-memory.svg"
              alt={""}
              aria-hidden="true"
            />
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
              enabled={options.enableAgent}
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
            <ContainedImage
              src="/assets/memory/agent-memory.svg"
              alt={""}
              aria-hidden="true"
            />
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
              enabled={options.enableProject}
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
            <ContainedImage
              src="/assets/memory/project-memory.svg"
              alt={""}
              aria-hidden="true"
            />
          </ProjectMemoryPicture>
        </ResponsiveGrid>
      </SettingsOutlineCard>
    </Stack>
  );
}
