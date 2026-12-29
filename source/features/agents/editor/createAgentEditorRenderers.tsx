import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { SpacedDisclosure } from "../../../shared/ui/common/SpacedDisclosure.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { CollapsibleSectionSummary } from "../ui/CollapsibleSectionSummary.tsx";
import {
  EditorSectionCount,
  InstalledPluginCount,
  SectionToggleIcon,
} from "./createAgentEditorRenderersElements.tsx";
import type { Plugin } from "../../../shared/types";
import type { ReactNode } from "react";

interface CreateAgentEditorRenderersInput {
  setAssignedPlugins: (value: (previousState: any) => any) => void;
  assignedPlugins: Record<string, any>;
}

interface RenderSpacedDisclosureInput {
  sectionCode?: any;
  autoFocusedRef?: any;
  title?: ReactNode;
  isRequiredSection?: boolean;
  children?: ReactNode;
  isOpenByDefault?: boolean;
  indicator?: () => null;
}

export function createAgentEditorRenderers({
  setAssignedPlugins,
  assignedPlugins,
}: CreateAgentEditorRenderersInput) {
  const renderAssignedPlugin = (plugin: Plugin) => {
    const assignedPlugin = assignedPlugins[plugin.id];
    const enabled =
      !!assignedPlugin && (!assignedPlugin.uuid || assignedPlugin.uuid === plugin.uuid);
    return (
      <LabeledToggleSwitch
        data-element-id="agents-editor-plugin-checkbox"
        data-element-key={plugin.uuid || plugin.id}
        label={
          <span>
            <PluginIcon plugin={plugin} /> {plugin.title}
          </span>
        }
        enabled={enabled}
        setEnabled={(enabled) => {
          setAssignedPlugins((previousState) => {
            if (!enabled) {
              const result = {
                ...previousState,
              };
              delete result[plugin.id];
              return result;
            }
            return {
              ...previousState,
              [plugin.id]: {
                uuid: plugin.uuid,
                id: plugin.id,
                title: plugin.title,
                emoji: plugin.emoji,
                iconURL: plugin.iconURL,
              },
            };
          });
        }}
        locked={plugin.disabled === true}
        key={plugin.uuid || plugin.id}
      />
    );
  };
  const renderPluginChoice = ({ title, plugins }: { title?: ReactNode; plugins?: Plugin[] }) =>
    plugins?.length ? (
      <Stack space="2">
        <EditorSectionCount>
          {title}
          <InstalledPluginCount>({plugins.length})</InstalledPluginCount>
        </EditorSectionCount>
        <Stack space="2">{plugins.map(renderAssignedPlugin)}</Stack>
      </Stack>
    ) : null;
  const renderSpacedDisclosure = ({
    sectionCode,
    autoFocusedRef,
    title,
    isRequiredSection = false,
    children,
    isOpenByDefault = false,
    indicator = () => null,
  }: RenderSpacedDisclosureInput) => (
    <SpacedDisclosure
      data-element-id="agents-editor-section-item"
      data-element-key={sectionCode}
      open={isOpenByDefault}
    >
      <CollapsibleSectionSummary
        data-element-id="agents-editor-section-button"
        onClick={() => setTimeout(() => autoFocusedRef?.current?.focus(), 10)}
        scale="base"
      >
        <SectionToggleIcon />
        {title}
        {isRequiredSection ? (
          <Text tone="error" scale="sm">
            *
          </Text>
        ) : null}
        {indicator ? indicator() : null}
      </CollapsibleSectionSummary>
      <Box ps="7" pe="2">
        <Column pb="5" gap="5">
          {children}
        </Column>
      </Box>
    </SpacedDisclosure>
  );
  return {
    renderPluginChoice,
    agentEditorRenderers: renderSpacedDisclosure,
  };
}
