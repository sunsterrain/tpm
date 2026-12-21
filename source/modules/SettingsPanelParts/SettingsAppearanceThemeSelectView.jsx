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
import { Field } from "../components/ui/Field.jsx";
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
      <Stack
        layout="grid"
        align="center"
        justify="start"
        gap="2"
        className="grid-cols-2"
      >
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="rg8lHb" />
        </div>
        <Field
          as="select"
          data-element-id="settings-appearance-theme-select"
          variant="insetSelect"
          scale="selectTall"
          rounded="lg"
          layout="plain"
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
        </Field>
        {isOrg ? null : (
          <ReactJsxRuntime.Fragment>
            <div className="font-semibold text-sm text-slate-900 dark:text-white">
              <Trans id="NZBPIj" />
            </div>
            <Stack layout="row" align="center" gap="3">
              <Field
                as="select"
                data-element-id="settings-appearance-sidebar-theme-select"
                variant="insetSelect"
                scale="selectTall"
                rounded="lg"
                layout="plain"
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
              </Field>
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
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="qqeojV" />
        </div>
        <Field
          as="select"
          data-element-id="settings-appearance-sidebar-density-select"
          variant="insetSelect"
          scale="selectTall"
          rounded="lg"
          layout="plain"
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
        </Field>
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="q3il6U" />
        </div>
        <Field
          as="select"
          data-element-id="settings-appearance-font-size-select"
          variant="insetSelect"
          scale="selectTall"
          rounded="lg"
          layout="plain"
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
        </Field>
        <div className="font-semibold text-sm text-slate-900 dark:text-white">
          <Trans id="OkoORa" />
        </div>
        <Field
          as="select"
          data-element-id="settings-appearance-content-width-select"
          variant="insetSelect"
          scale="selectTall"
          rounded="lg"
          layout="plain"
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
        </Field>
      </Stack>
    </div>
  );
}
