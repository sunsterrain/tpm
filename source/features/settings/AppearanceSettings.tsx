import {
  useSidebarColorHue,
  useCompactSidebarLine,
  useFontSize,
  useContentWidth,
} from "./appearancePreferences.ts";
import {
  FOLLOW_APP_THEME,
  DEFAULT_CONTENT_WIDTH,
} from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "./useResolvedSidebarTheme.ts";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../../shared/utils/colors.ts";
import { useTheme } from "../../application/useTheme.ts";
import { Trans } from "@lingui/react";

import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";
import { TwoColumnSetting } from "./ui/TwoColumnSetting.tsx";
import { Button } from "../../shared/ui/Button.tsx";

export function AppearanceSettings({
  isOrg = false,
  onClickChangeSidebarColor,
}: {
  isOrg?: boolean;
  onClickChangeSidebarColor: () => void;
}) {
  const { themeMode, setThemeMode } = useTheme();
  const [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  const [resolvedSidebarTheme, setResolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const [compactSidebarLine, setCompactSidebarLine] = useCompactSidebarLine(false);
  const [fontSize, setFontSize] = useFontSize("small");
  const [contentWidth, setContentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  return (
    <div>
      <TwoColumnSetting>
        <div className="text-sm text-slate-900 dark:text-white font-semibold">
          <Trans id="App theme" />
        </div>
        <InsetSelectField
          data-element-id="settings-appearance-theme-select"
          value={themeMode}
          onChange={(event) => {
            setThemeMode(event.target.value);
          }}
        >
          <option value="light">
            <Trans id="Light" />
          </option>
          <option value="dark">
            <Trans id="Dark" />
          </option>
          <option value="system">
            <Trans id="System" />
          </option>
        </InsetSelectField>
        {isOrg ? null : (
          <>
            <div className="text-sm text-slate-900 dark:text-white font-semibold">
              <Trans id="Sidebar theme" />
            </div>
            <div className="flex items-center gap-3">
              <InsetSelectField
                data-element-id="settings-appearance-sidebar-theme-select"
                value={resolvedSidebarTheme}
                onChange={(event) => {
                  setResolvedSidebarTheme(event.target.value);
                }}
              >
                <option value={FOLLOW_APP_THEME}>
                  <Trans id="Follow app theme" />
                </option>
                <option value="always-dark">
                  <Trans id="Always dark" />
                </option>
              </InsetSelectField>
              {isOrg ? null : (
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    className="ring-1 ring-inset ring-gray-300 h-10 w-10 rounded-lg block border-0 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600"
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
                  />
                </div>
              )}
            </div>
          </>
        )}
        <div className="text-sm text-slate-900 dark:text-white font-semibold">
          <Trans id="Sidebar style" />
        </div>
        <InsetSelectField
          data-element-id="settings-appearance-sidebar-density-select"
          value={compactSidebarLine ? "1" : ""}
          onChange={(event) => {
            setCompactSidebarLine(event.target.value === "1");
          }}
        >
          <option value={""}>
            <Trans id="Default" />
          </option>
          <option value="1">
            <Trans id="Compact" />
          </option>
        </InsetSelectField>
        <div className="text-sm text-slate-900 dark:text-white font-semibold">
          <Trans id="Font size" />
        </div>
        <InsetSelectField
          data-element-id="settings-appearance-font-size-select"
          value={fontSize}
          onChange={(event) => {
            setFontSize(event.target.value.toLowerCase());
          }}
        >
          <option value="small">
            <Trans id="Small" />
          </option>
          <option value="medium">
            <Trans id="Medium" />
          </option>
          <option value="large">
            <Trans id="Large" />
          </option>
          <option value="extra">
            <Trans id="Extra Large" />
          </option>
          <option value="2extra">
            <Trans id="Extra Extra Large" />
          </option>
        </InsetSelectField>
        <div className="text-sm text-slate-900 dark:text-white font-semibold">
          <Trans id="Chat content width" />
        </div>
        <InsetSelectField
          data-element-id="settings-appearance-content-width-select"
          value={contentWidth}
          onChange={(event) => {
            setContentWidth(Number(event.target.value) || DEFAULT_CONTENT_WIDTH);
          }}
        >
          <option value="0">
            <Trans id="Standard" />
          </option>
          <option value="1000">
            <Trans id="Wide (1000px)" />
          </option>
          <option value="9999">
            <Trans id="Full screen" />
          </option>
        </InsetSelectField>
      </TwoColumnSetting>
    </div>
  );
}
