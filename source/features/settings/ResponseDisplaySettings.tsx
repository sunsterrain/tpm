import { CompactSettingToggle } from "../../shared/ui/CompactSettingToggle.tsx";

import { useStreaming } from "../models/modelPreferences.ts";
import {
  useEnableFloatingToolbar,
  useFloatingToolbarPosition,
} from "../canvas/canvasPreferences.ts";
import { useEnhancedRendering, useCustomNumberMessagesToLoad } from "../chat/chatPreferences.ts";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../chat/history/chatList.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { IndentedColumn } from "./ui/IndentedColumn.tsx";
import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";
import { TallInsetField } from "./ui/TallInsetField.tsx";

export function ResponseDisplaySettings() {
  const [streaming, setStreaming] = useStreaming(true);
  const [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true);
  const [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] = useCustomNumberMessagesToLoad(
    DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  );
  const [enableFloatingToolbar, setEnableFloatingToolbar] = useEnableFloatingToolbar(true);
  const [floatingToolbarPosition, setFloatingToolbarPosition] = useFloatingToolbarPosition("top");
  return (
    <div>
      <div className="space-y-4">
        <CompactSettingToggle
          data-element-id="settings-display-stream-toggle"
          label={i18n._("Stream AI responses word by word (typing animation)")}
          description={i18n._(
            "Cost estimation will be less accurate when stream response is enabled.",
          )}
          enabled={streaming}
          setEnabled={(streaming) => {
            setStreaming(streaming);
          }}
        />
        <CompactSettingToggle
          data-element-id="settings-display-enhanced-rendering-toggle"
          label={i18n._("Enhanced Rendering Capabilities")}
          description={i18n._(
            "Let the AI know about the app's extra rendering features, such as Mermaid diagrams, so it can use them in responses when helpful. Turn this off if you don't want them added to responses.",
          )}
          enabled={enhancedRendering}
          setEnabled={(enhancedRendering) => {
            setEnhancedRendering(enhancedRendering);
          }}
        />
        <CompactSettingToggle
          data-element-id="settings-display-lazy-rendering-toggle"
          label={i18n._("Optimize message rendering for long chats")}
          description={i18n._(
            "Enable lazy rendering and pagination for long chats, improving app performance.",
          )}
          enabled={!!parseInt(customNumberMessagesToLoad)}
          setEnabled={(enabled) => {
            setCustomNumberMessagesToLoad(enabled ? DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD : 0);
          }}
        />
        {parseInt(customNumberMessagesToLoad) ? (
          <IndentedColumn>
            <div className="text-sm text-slate-900 dark:text-white">
              <Trans id="Number of messages to show per page" />
            </div>
            <TallInsetField
              data-element-id="settings-display-messages-to-load-input"
              type="number"
              min={1}
              value={customNumberMessagesToLoad}
              onChange={(event) => {
                setCustomNumberMessagesToLoad(event.target.value);
              }}
            />
          </IndentedColumn>
        ) : null}
        <CompactSettingToggle
          data-element-id="settings-display-floating-toolbar-toggle"
          label={i18n._("Enable floating toolbar on text selection")}
          description={i18n._(
            "Displays a floating toolbar with additional actions when text is selected in the conversation.",
          )}
          enabled={enableFloatingToolbar}
          setEnabled={(enableFloatingToolbar) => {
            setEnableFloatingToolbar(enableFloatingToolbar);
          }}
        />
        {enableFloatingToolbar ? (
          <IndentedColumn>
            <div className="text-sm text-slate-900 dark:text-white">
              <Trans id="Toolbar position" />
            </div>
            <InsetSelectField
              data-element-id="settings-display-floating-toolbar-position-select"
              value={floatingToolbarPosition}
              onChange={(event) => {
                setFloatingToolbarPosition(event.target.value);
              }}
            >
              <option value="top">
                <Trans id="Top" />
              </option>
              <option value="bottom">
                <Trans id="Bottom" />
              </option>
            </InsetSelectField>
          </IndentedColumn>
        ) : null}
      </div>
    </div>
  );
}
