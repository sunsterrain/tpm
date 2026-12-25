import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { SpacedDisclosure } from "../../components/common/SpacedDisclosure.jsx";
import { AgentsView2 } from "../../Agents.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { SummaryLine } from "../../components/ui/SummaryLine.jsx";
export function createAgentEditorRenderers({
  setState12: setState,
  agentEditorState,
}) {
  const Component = (plugin) => {
    const agentEditorStateEntry = agentEditorState[plugin.id];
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
          setState((previousState) => {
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
        <Box tone="grayMuted" caps textSize="xs" weight="semibold">
          {title}
          <Text
            ms="1"
            weight="medium"
            extraClassName="normal-case tracking-normal"
            tone="faintGray"
          >
            ({plugins.length})
          </Text>
        </Box>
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
      <SummaryLine
        data-element-id="agents-editor-section-button"
        onClick={() => setTimeout(() => autoFocusedRef?.current?.focus(), 10)}
        layout="row"
        hoverFill="grayStrongDim"
        scale="base"
        weight="bold"
        gap="1"
        rounded="md"
        px="2"
        py="2"
        fullWidth
        transition="all"
        cursor="default"
        turnsIcon
      >
        <AgentsView2 className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
        {title}
        {isRequiredSection ? (
          <Text tone="error" scale="sm">
            *
          </Text>
        ) : null}
        {indicator ? indicator() : null}
      </SummaryLine>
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
