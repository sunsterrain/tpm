import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import {
  useStreaming,
  useEnhancedRendering,
  useCustomNumberMessagesToLoad,
  useEnableFloatingToolbar,
  useFloatingToolbarPosition,
} from "../SettingsPanel.jsx";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { IndentedColumn } from "../components/common/IndentedColumn.jsx";
import { BodyText } from "../components/common/BodyText.jsx";
import { Field } from "../components/ui/Field.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
export function SettingsDisplayStreamToggle() {
  const [streaming, setStreaming] = useStreaming(true);
  const [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true);
  const [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] =
    useCustomNumberMessagesToLoad(DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD);
  const [enableFloatingToolbar, setEnableFloatingToolbar] =
    useEnableFloatingToolbar(true);
  const [floatingToolbarPosition, setFloatingToolbarPosition] =
    useFloatingToolbarPosition("top");
  return (
    <div>
      <Stack space="4">
        <ConfigurableToggleSwitch
          data-element-id="settings-display-stream-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "3mDv0d" /* Stream AI responses word by word (typing animation) */,
          })}
          description={i18n._({
            id: "bW1s55" /* Cost estimation will be less accurate when stream response is enabled. */,
          })}
          enabled={streaming}
          setEnabled={(streaming) => {
            setStreaming(streaming);
          }}
        />
        <ConfigurableToggleSwitch
          data-element-id="settings-display-enhanced-rendering-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "VpzoaI" /* Enhanced Rendering Capabilities */,
          })}
          description={i18n._({
            id: "9fh6AG" /* Let the AI know about the app's extra rendering features, such as Mermaid diagrams, so it... */,
          })}
          enabled={enhancedRendering}
          setEnabled={(enhancedRendering) => {
            setEnhancedRendering(enhancedRendering);
          }}
        />
        <ConfigurableToggleSwitch
          data-element-id="settings-display-lazy-rendering-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "NeAMob" /* Optimize message rendering for long chats */,
          })}
          description={i18n._({
            id: "vYFkPp" /* Enable lazy rendering and pagination for long chats, improving app performance. */,
          })}
          enabled={!!parseInt(customNumberMessagesToLoad)}
          setEnabled={(enabled) => {
            setCustomNumberMessagesToLoad(
              enabled ? DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD : 0,
            );
          }}
        />
        {parseInt(customNumberMessagesToLoad) ? (
          <IndentedColumn>
            <BodyText>
              <Trans id="50-Rqx" /* Number of messages to show per page */ />
            </BodyText>
            <Field
              data-element-id="settings-display-messages-to-load-input"
              type="number"
              min={1}
              variant="insetSelect"
              scale="selectTall"
              rounded="lg"
              layout="plain"
              value={customNumberMessagesToLoad}
              onChange={(event) => {
                setCustomNumberMessagesToLoad(event.target.value);
              }}
            />
          </IndentedColumn>
        ) : null}
        <ConfigurableToggleSwitch
          data-element-id="settings-display-floating-toolbar-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "D9LXUc" /* Enable floating toolbar on text selection */,
          })}
          description={i18n._({
            id: "vxMixG" /* Displays a floating toolbar with additional actions when text is selected in the conversat... */,
          })}
          enabled={enableFloatingToolbar}
          setEnabled={(enableFloatingToolbar) => {
            setEnableFloatingToolbar(enableFloatingToolbar);
          }}
        />
        {enableFloatingToolbar ? (
          <IndentedColumn>
            <BodyText>
              <Trans id="aVHK3q" /* Toolbar position */ />
            </BodyText>
            <SelectField
              data-element-id="settings-display-floating-toolbar-position-select"
              variant="insetSelect"
              scale="selectTall"
              rounded="lg"
              layout="plain"
              value={floatingToolbarPosition}
              onChange={(event) => {
                setFloatingToolbarPosition(event.target.value);
              }}
            >
              <option value="top">
                <Trans id="WWy8TN" /* Top */ />
              </option>
              <option value="bottom">
                <Trans id="zsiX7I" /* Bottom */ />
              </option>
            </SelectField>
          </IndentedColumn>
        ) : null}
      </Stack>
    </div>
  );
}
