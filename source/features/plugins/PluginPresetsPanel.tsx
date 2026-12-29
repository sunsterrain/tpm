import type { ReactNode } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Disclosure, DisclosurePanel } from "@headlessui/react";
import { PluginSectionToggle } from "./ui/PluginSectionToggle.tsx";
import { Trans } from "@lingui/react";
import { PluginPresetMenuItem } from "./PluginPresetMenuItem.tsx";
import { PluginMenuSection } from "./PluginMenuSection.tsx";
import { MenuEmptyNote } from "../../shared/ui/layout/MenuEmptyNote.tsx";
import type { Plugin } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PluginPresetsPanelProps {
  pluginPresets: any[];
  matchingPluginPresets: any[];
  getPresetState: (preset: any) => any;
  activatePlugins: boolean;
  applyPreset: (preset: any) => void;
  setPreset: Dispatch<SetStateAction<{ title: string; pluginUUIDs: string[] } | null>>;
  enabledPlugins: Plugin[];
  renderPluginsNavPluginMenuItem: (plugin: Plugin, index: number, array: Plugin[]) => ReactNode;
  otherPlugins: Plugin[];
  mcpPlugins: Plugin[];
  skillPlugins: Plugin[];
  providerPlugins: Plugin[];
  searchKeyword: string;
  plugins: Plugin[];
}

export function PluginPresetsPanel({
  pluginPresets,
  matchingPluginPresets,
  getPresetState,
  activatePlugins,
  applyPreset,
  setPreset,
  enabledPlugins,
  renderPluginsNavPluginMenuItem,
  otherPlugins,
  mcpPlugins,
  skillPlugins,
  providerPlugins,
  searchKeyword,
  plugins,
}: PluginPresetsPanelProps) {
  return (
    <Stack overflow="yAuto" scrollbar grow>
      {pluginPresets.length > 0 ? (
        <Disclosure defaultOpen={true}>
          {({ open }) => (
            <>
              <PluginSectionToggle
                variant="menu"
                data-element-id="plugins-nav-presets-section-button"
                title={<Trans id="_TEOcd" /* Presets */ />}
                count={matchingPluginPresets.length}
                open={open}
              />
              <DisclosurePanel role="group">
                {matchingPluginPresets.map((preset) => {
                  const { members, active, disabledReason } = getPresetState(preset);
                  return (
                    <PluginPresetMenuItem
                      preset={preset}
                      members={members}
                      active={active}
                      disabled={!activatePlugins || !!disabledReason}
                      disabledReason={disabledReason}
                      onApply={applyPreset}
                      onEdit={setPreset}
                      key={preset.id}
                    />
                  );
                })}
              </DisclosurePanel>
            </>
          )}
        </Disclosure>
      ) : null}
      {enabledPlugins.length > 0 ? (
        <PluginMenuSection
          elementId="plugins-nav-enabled-section-button"
          title={<Trans id="RxzN1M" /* Enabled */ />}
          plugins={enabledPlugins}
          renderPlugin={renderPluginsNavPluginMenuItem}
        />
      ) : null}
      {otherPlugins.length > 0 ? (
        <PluginMenuSection
          elementId="plugins-nav-plugins-section-button"
          title={<Trans id="ohUJJM" /* Plugins */ />}
          plugins={otherPlugins}
          renderPlugin={renderPluginsNavPluginMenuItem}
        />
      ) : null}
      {mcpPlugins.length > 0 ? (
        <PluginMenuSection
          elementId="plugins-nav-mcp-section-button"
          title={<Trans id="nA8kxD" /* MCP */ />}
          plugins={mcpPlugins}
          renderPlugin={renderPluginsNavPluginMenuItem}
        />
      ) : null}
      {skillPlugins.length > 0 ? (
        <PluginMenuSection
          elementId="plugins-nav-skills-section-button"
          title={<Trans id="PCSkw2" /* Skills */ />}
          plugins={skillPlugins}
          renderPlugin={renderPluginsNavPluginMenuItem}
        />
      ) : null}
      {providerPlugins.length > 0 ? (
        <PluginMenuSection
          elementId="plugins-nav-model-tools-section-button"
          title={<Trans id="7vG7kF" /* Model tools */ />}
          plugins={providerPlugins}
          renderPlugin={renderPluginsNavPluginMenuItem}
        />
      ) : null}
      {searchKeyword && plugins.length === 0 && matchingPluginPresets.length === 0 ? (
        <MenuEmptyNote py="4">
          <Trans
            id="a7C1a-"
            /* No plugins found for "{searchKeyword}" */ values={{
              searchKeyword,
            }}
          />
        </MenuEmptyNote>
      ) : null}
    </Stack>
  );
}
