// The clickable title of a collapsible settings section: a chevron, the name and a count badge.
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { PluginsEditorSectionToggleButton } from "../Plugins/PluginsEditorSectionToggleButton.jsx";
import { ThemedBadge } from "../../ui/ThemedBadge.jsx";
export function SettingsSectionSummary({ title, children }) {
  return (
    <PluginsEditorSectionToggleButton>
      <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
      <span>{title}</span>
      <ThemedBadge
        theme="default-light"
        className="ms-1 dark:bg-white/10 dark:text-white"
      >
        {children}
      </ThemedBadge>
    </PluginsEditorSectionToggleButton>
  );
}
