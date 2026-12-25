// The clickable title of a collapsible settings section: a chevron, the name and a count badge.

import { PluginsEditorSectionToggleButton } from "../Plugins/PluginsEditorSectionToggleButton.jsx";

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
