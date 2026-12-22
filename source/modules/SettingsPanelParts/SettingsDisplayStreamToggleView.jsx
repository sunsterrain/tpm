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
import { FilledSelect } from "../components/common/FilledSelect.jsx";
export function SettingsDisplayStreamToggleView() {
  let [streaming, setStreaming] = useStreaming(true),
    [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true),
    [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] =
      useCustomNumberMessagesToLoad(DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD),
    [enableFloatingToolbar, setEnableFloatingToolbar] =
      useEnableFloatingToolbar(true),
    [floatingToolbarPosition, setFloatingToolbarPosition] =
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
            id: "3mDv0d",
          })}
          description={i18n._({
            id: "bW1s55",
          })}
          enabled={streaming}
          setEnabled={(streaming2) => {
            setStreaming(streaming2);
          }}
        />
        <ConfigurableToggleSwitch
          data-element-id="settings-display-enhanced-rendering-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "VpzoaI",
          })}
          description={i18n._({
            id: "9fh6AG",
          })}
          enabled={enhancedRendering}
          setEnabled={(enhancedRendering2) => {
            setEnhancedRendering(enhancedRendering2);
          }}
        />
        <ConfigurableToggleSwitch
          data-element-id="settings-display-lazy-rendering-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "NeAMob",
          })}
          description={i18n._({
            id: "vYFkPp",
          })}
          enabled={!!parseInt(customNumberMessagesToLoad)}
          setEnabled={(value) => {
            setCustomNumberMessagesToLoad(
              value ? DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD : 0,
            );
          }}
        />
        {parseInt(customNumberMessagesToLoad) ? (
          <IndentedColumn>
            <BodyText>
              <Trans id="50-Rqx" />
            </BodyText>
            <input
              data-element-id="settings-display-messages-to-load-input"
              type="number"
              min={1}
              className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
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
            id: "D9LXUc",
          })}
          description={i18n._({
            id: "vxMixG",
          })}
          enabled={enableFloatingToolbar}
          setEnabled={(enableFloatingToolbar2) => {
            setEnableFloatingToolbar(enableFloatingToolbar2);
          }}
        />
        {enableFloatingToolbar ? (
          <IndentedColumn>
            <BodyText>
              <Trans id="aVHK3q" />
            </BodyText>
            <FilledSelect
              data-element-id="settings-display-floating-toolbar-position-select"
              value={floatingToolbarPosition}
              onChange={(event) => {
                setFloatingToolbarPosition(event.target.value);
              }}
            >
              <option value="top">
                <Trans id="WWy8TN" />
              </option>
              <option value="bottom">
                <Trans id="zsiX7I" />
              </option>
            </FilledSelect>
          </IndentedColumn>
        ) : null}
      </Stack>
    </div>
  );
}
