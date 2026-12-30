import type { ReactNode, Dispatch, SetStateAction } from "react";

import { Trans } from "@lingui/react";
import { PluginPresetMenuItem } from "./PluginPresetMenuItem.tsx";
import { PluginSection } from "./PluginSection.tsx";

import type { Plugin } from "../../shared/types";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface PluginPresetsPanelProps {
  pluginPresets: any[];
  matchingPluginPresets: any[];
  getPresetState: (preset: any) => any;
  activatePlugins: boolean;
  applyPreset: (preset: any) => void;
  setPreset: Dispatch<SetStateAction<{ title: string; pluginUUIDs: string[] } | null>>;
  searchKeyword: string;
  plugins: Plugin[];
  children: ReactNode;
}

export function PluginPresetsPanel({
  pluginPresets,
  matchingPluginPresets,
  getPresetState,
  activatePlugins,
  applyPreset,
  setPreset,
  searchKeyword,
  plugins,
  children,
}: PluginPresetsPanelProps) {
  return (
    <div className="overflow-y-auto custom-scrollbar flex-1">
      {pluginPresets.length > 0 ? (
        <PluginSection
          variant="menu"
          elementId="plugins-nav-presets-section-button"
          title={<Trans id="Presets" />}
          count={matchingPluginPresets.length}
          panelRole="group"
        >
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
        </PluginSection>
      ) : null}
      {children}
      {searchKeyword && plugins.length === 0 && matchingPluginPresets.length === 0 ? (
        <HelpText as="div" className="py-4 text-center">
          <Trans
            id={'No plugins found for "{searchKeyword}"'}
            values={{
              searchKeyword,
            }}
          />
        </HelpText>
      ) : null}
    </div>
  );
}
