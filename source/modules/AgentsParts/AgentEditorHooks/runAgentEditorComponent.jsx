import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { SpacedDisclosure } from "../../components/common/SpacedDisclosure.jsx";
import { AgentsView2 } from "../../Agents.jsx";
export function runAgentEditorComponent({ setState12, state12 }) {
  let Component = (props) => {
    let state12Entry = state12[props.id],
      enabled8 =
        !!state12Entry &&
        (!state12Entry.uuid || state12Entry.uuid === props.uuid);
    return (
      <LabeledToggleSwitch
        data-element-id="agents-editor-plugin-checkbox"
        data-element-key={props.uuid || props.id}
        label={
          <span>
            <PluginIcon plugin={props} /> {props.title}
          </span>
        }
        enabled={enabled8}
        setEnabled={(value) => {
          setState12((previousState12) => {
            if (!value) {
              let result = {
                ...previousState12,
              };
              delete result[props.id];
              return result;
            }
            return {
              ...previousState12,
              [props.id]: {
                uuid: props.uuid,
                id: props.id,
                title: props.title,
                emoji: props.emoji,
                iconURL: props.iconURL,
              },
            };
          });
        }}
        locked={props.disabled === true}
        key={props.uuid || props.id}
      />
    );
  };
  let Component2 = ({ title, plugins }) =>
    plugins?.length ? (
      <Stack space="2">
        <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {title}
          <Text
            className="ms-1"
            weight="medium"
            extraClassName="normal-case tracking-normal"
            tone="faintGray"
          >
            ({plugins.length})
          </Text>
        </div>
        <Stack space="2">{plugins.map(Component)}</Stack>
      </Stack>
    ) : null;
  let callback12 = ({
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
      <summary
        data-element-id="agents-editor-section-button"
        onClick={() => setTimeout(() => autoFocusedRef?.current?.focus(), 10)}
        className={
          "cursor-default w-full hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-2 py-2 flex items-center gap-1 text-base font-bold [&[data-state=open]>svg]:rotate-90 transition-all"
        }
      >
        <AgentsView2 className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
        {title}
        {isRequiredSection ? (
          <Text tone="error" scale="sm">
            *
          </Text>
        ) : null}
        {indicator ? indicator() : null}
      </summary>
      <div className="ps-7 pe-2">
        <Column pb="5" gap="5">
          {children}
        </Column>
      </div>
    </SpacedDisclosure>
  );
  return {
    Component2,
    callback12,
  };
}
