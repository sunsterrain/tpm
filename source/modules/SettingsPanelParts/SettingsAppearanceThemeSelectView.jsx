import {
  useSidebarColorHue,
  useCompactSidebarLine,
  useFontSize,
  useContentWidth,
} from "../SettingsPanel.jsx";
import {
  FOLLOW_APP_THEME,
  DEFAULT_CONTENT_WIDTH,
} from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../ChatUtilities.jsx";
import { Theme } from "../Theme.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { SemiboldBodyText } from "../components/common/SemiboldBodyText.jsx";
import { FilledSelect } from "../components/common/FilledSelect.jsx";
export function SettingsAppearanceThemeSelectView({
  isOrg = false,
  onClickChangeSidebarColor,
}) {
  let { themeMode, setThemeMode } = Theme(),
    [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE),
    [value, callback] = SidebarThemeHook(FOLLOW_APP_THEME),
    [compactSidebarLine, setCompactSidebarLine] = useCompactSidebarLine(false),
    [fontSize, setFontSize] = useFontSize("small"),
    [contentWidth, setContentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  return (
    <div>
      <Stack layout="grid" columns="2" align="center" justify="start" gap="2">
        <SemiboldBodyText>
          <Trans id="rg8lHb" />
        </SemiboldBodyText>
        <FilledSelect
          data-element-id="settings-appearance-theme-select"
          value={themeMode}
          onChange={(event) => {
            setThemeMode(event.target.value);
          }}
        >
          <option value="light">
            <Trans id="1njn7W" />
          </option>
          <option value="dark">
            <Trans id="pvnfJD" />
          </option>
          <option value="system">
            <Trans id="D-NlUC" />
          </option>
        </FilledSelect>
        {isOrg ? null : (
          <ReactJsxRuntime.Fragment>
            <SemiboldBodyText>
              <Trans id="NZBPIj" />
            </SemiboldBodyText>
            <Stack layout="row" align="center" gap="3">
              <FilledSelect
                data-element-id="settings-appearance-sidebar-theme-select"
                value={value}
                onChange={(event) => {
                  callback(event.target.value);
                }}
              >
                <option value={FOLLOW_APP_THEME}>
                  <Trans id="2ClEZq" />
                </option>
                <option value="always-dark">
                  <Trans id="WLnQil" />
                </option>
              </FilledSelect>
              {isOrg ? null : (
                <Stack layout="row" align="center" gap="2" noShrink>
                  <button
                    data-element-id="settings-appearance-sidebar-color-button"
                    onClick={() => {
                      onClickChangeSidebarColor();
                    }}
                    style={{
                      background: hueToColor({
                        hue: sidebarColorHue,
                        level: 20,
                      }),
                    }}
                    className="w-10 h-10 block rounded-lg border-0 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600"
                  />
                </Stack>
              )}
            </Stack>
          </ReactJsxRuntime.Fragment>
        )}
        <SemiboldBodyText>
          <Trans id="qqeojV" />
        </SemiboldBodyText>
        <FilledSelect
          data-element-id="settings-appearance-sidebar-density-select"
          value={compactSidebarLine ? "1" : ""}
          onChange={(event) => {
            setCompactSidebarLine("1" === event.target.value);
          }}
        >
          <option value={""}>
            <Trans id="ovBPCi" />
          </option>
          <option value="1">
            <Trans id="9S4Fiy" />
          </option>
        </FilledSelect>
        <SemiboldBodyText>
          <Trans id="q3il6U" />
        </SemiboldBodyText>
        <FilledSelect
          data-element-id="settings-appearance-font-size-select"
          value={fontSize}
          onChange={(event) => {
            setFontSize(event.target.value.toLowerCase());
          }}
        >
          <option value="small">
            <Trans id="4Revpc" />
          </option>
          <option value="medium">
            <Trans id="agPptk" />
          </option>
          <option value="large">
            <Trans id="k7rCa_" />
          </option>
          <option value="extra">
            <Trans id="vp6Yr4" />
          </option>
          <option value="2extra">
            <Trans id="tIa0nY" />
          </option>
        </FilledSelect>
        <SemiboldBodyText>
          <Trans id="OkoORa" />
        </SemiboldBodyText>
        <FilledSelect
          data-element-id="settings-appearance-content-width-select"
          value={contentWidth}
          onChange={(event) => {
            setContentWidth(
              Number(event.target.value) || DEFAULT_CONTENT_WIDTH,
            );
          }}
        >
          <option value="0">
            <Trans id="TJBHlP" />
          </option>
          <option value="1000">
            <Trans id="eXdID6" />
          </option>
          <option value="9999">
            <Trans id="OwIqiD" />
          </option>
        </FilledSelect>
      </Stack>
    </div>
  );
}
