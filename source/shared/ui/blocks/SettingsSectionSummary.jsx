import { PluginsEditorSectionToggleButton } from "../../../features/plugins/editor/PluginsEditorSectionToggleButton.jsx";
import { SectionChevron } from "../icons/SectionChevron.jsx";
import { SettingCountBadge } from "../common/SettingCountBadge.jsx";

export function SettingsSectionSummary({ title, children }) {
  return (
    <PluginsEditorSectionToggleButton>
      <SectionChevron />
      <span>{title}</span>
      <SettingCountBadge theme="default-light">{children}</SettingCountBadge>
    </PluginsEditorSectionToggleButton>
  );
}
