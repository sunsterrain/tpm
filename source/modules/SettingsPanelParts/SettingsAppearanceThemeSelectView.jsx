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
import { FilledSelect } from "../components/forms/Selects.jsx";
import { Row3 } from "../components/layout/Row.jsx";
import { SettingsAppearanceSidebarColorButton } from "../components/buttons/SettingsAppearanceSidebarColorButton.jsx";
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
      <div className="grid grid-cols-2 items-center justify-start gap-2">
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="rg8lHb" />
        </div>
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
            <div className="font-semibold text-sm text-slate-900 dark:text-white">
              <Trans id="NZBPIj" />
            </div>
            <Row3>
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
                <div className="flex items-center gap-2 shrink-0">
                  <SettingsAppearanceSidebarColorButton
                    onClick={() => {
                      onClickChangeSidebarColor();
                    }}
                    style={{
                      background: hueToColor({
                        hue: sidebarColorHue,
                        level: 20,
                      }),
                    }}
                  />
                </div>
              )}
            </Row3>
          </ReactJsxRuntime.Fragment>
        )}
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="qqeojV" />
        </div>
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
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="q3il6U" />
        </div>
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
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="OkoORa" />
        </div>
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
      </div>
    </div>
  );
}
