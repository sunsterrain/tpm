import { PluginsEditorSectionToggleButton } from "../editor/PluginsEditorSectionToggleButton.tsx";
import { SectionChevron } from "./SectionChevron.tsx";
import { SettingCountBadge } from "./SettingCountBadge.tsx";
import type { ReactNode } from "react";

export function SettingsSectionSummary({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <PluginsEditorSectionToggleButton>
      <SectionChevron />
      <span>{title}</span>
      <SettingCountBadge theme="default-light">{children}</SettingCountBadge>
    </PluginsEditorSectionToggleButton>
  );
}
