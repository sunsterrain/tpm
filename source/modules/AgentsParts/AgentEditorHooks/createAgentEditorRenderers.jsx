import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { SpacedDisclosure } from "../../components/common/SpacedDisclosure.jsx";

import { Box } from "../../components/ui/Box.jsx";

import { CollapsibleSectionSummary } from "../../components/text/CollapsibleSectionSummary.jsx";
import {
  EditorSectionCount,
  InstalledPluginCount,
  SectionToggleIcon,
} from "./createAgentEditorRenderersElements.jsx";
export function createAgentEditorRenderers({
  setAssignedPlugins,
  assignedPlugins,
}) {
  const Component = (plugin) => {
    const agentEditorStateEntry = assignedPlugins[plugin.id];
    const enabled =
      !!agentEditorStateEntry &&
      (!agentEditorStateEntry.uuid ||
        agentEditorStateEntry.uuid === plugin.uuid);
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
  const getStackNode = ({ title, plugins }) =>
    plugins?.length ? (
      <Stack space="2">
        <EditorSectionCount>
          {title}
          <InstalledPluginCount>({plugins.length})</InstalledPluginCount>
        </EditorSectionCount>
        <Stack space="2">{plugins.map(Component)}</Stack>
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
  }) => (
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
    component: getStackNode,
    agentEditorRenderers: renderSpacedDisclosure,
  };
}
