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
export function SettingsAppearanceThemeSelectView({
  isOrg = false,
  onClickChangeSidebarColor,
}) {
  let { themeMode, setThemeMode } = Theme(),
    [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE),
    [f, g] = SidebarThemeHook(FOLLOW_APP_THEME),
    [compactSidebarLine, setCompactSidebarLine] = useCompactSidebarLine(false),
    [fontSize, setFontSize] = useFontSize("small"),
    [contentWidth, setContentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
  return (
    <div>
      <div className="grid grid-cols-2 items-center justify-start gap-2">
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="rg8lHb" />
        </div>
        <select
          data-element-id="settings-appearance-theme-select"
          className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
          value={themeMode}
          onChange={(e) => {
            setThemeMode(e.target.value);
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
        </select>
        {isOrg ? null : (
          <ReactJsxRuntime.Fragment>
            <div className="font-semibold text-sm text-slate-900 dark:text-white">
              <Trans id="NZBPIj" />
            </div>
            <div className="flex items-center gap-3">
              <select
                data-element-id="settings-appearance-sidebar-theme-select"
                className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
                value={f}
                onChange={(e) => {
                  g(e.target.value);
                }}
              >
                <option value={FOLLOW_APP_THEME}>
                  <Trans id="2ClEZq" />
                </option>
                <option value="always-dark">
                  <Trans id="WLnQil" />
                </option>
              </select>
              {isOrg ? null : (
                <div className="flex items-center gap-2 shrink-0">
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
                </div>
              )}
            </div>
          </ReactJsxRuntime.Fragment>
        )}
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="qqeojV" />
        </div>
        <select
          data-element-id="settings-appearance-sidebar-density-select"
          className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
          value={compactSidebarLine ? "1" : ""}
          onChange={(e) => {
            setCompactSidebarLine("1" === e.target.value);
          }}
        >
          <option value={""}>
            <Trans id="ovBPCi" />
          </option>
          <option value="1">
            <Trans id="9S4Fiy" />
          </option>
        </select>
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="q3il6U" />
        </div>
        <select
          data-element-id="settings-appearance-font-size-select"
          className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
          value={fontSize}
          onChange={(e) => {
            setFontSize(e.target.value.toLowerCase());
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
        </select>
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="OkoORa" />
        </div>
        <select
          data-element-id="settings-appearance-content-width-select"
          className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
          value={contentWidth}
          onChange={(e) => {
            setContentWidth(Number(e.target.value) || DEFAULT_CONTENT_WIDTH);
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
        </select>
      </div>
    </div>
  );
}
