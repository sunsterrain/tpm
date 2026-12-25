import { PluginsEditorSectionToggleButton } from "../editor/PluginsEditorSectionToggleButton.jsx";
import { SectionChevron } from "./SectionChevron.jsx";
import { SettingCountBadge } from "./SettingCountBadge.jsx";

export function SettingsSectionSummary({ title, children }) {
  return (
    <PluginsEditorSectionToggleButton>
      <SectionChevron />
      <span>{title}</span>
      <SettingCountBadge theme="default-light">{children}</SettingCountBadge>
    </PluginsEditorSectionToggleButton>
  );
}
