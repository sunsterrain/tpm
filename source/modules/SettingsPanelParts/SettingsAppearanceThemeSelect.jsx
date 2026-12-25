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
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../ChatUtilities.jsx";
import { useTheme } from "../Theme.jsx";
import { Trans } from "@lingui/react";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { SemiboldBodyText } from "../components/common/SemiboldBodyText.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
export function SettingsAppearanceThemeSelect({
  isOrg = false,
  onClickChangeSidebarColor,
}) {
  const { themeMode, setThemeMode } = useTheme();
  const [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  const [resolvedSidebarTheme, setResolvedSidebarTheme] =
    useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const [compactSidebarLine, setCompactSidebarLine] =
    useCompactSidebarLine(false);
  const [fontSize, setFontSize] = useFontSize("small");
  const [contentWidth, setContentWidth] = useContentWidth(
    DEFAULT_CONTENT_WIDTH,
  );
  return (
    <div>
      <ResponsiveGrid columns={2} gap={2} align="center" justify="start">
        <SemiboldBodyText>
          <Trans id="rg8lHb" /* App theme */ />
        </SemiboldBodyText>
        <SelectField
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
            <Trans id="1njn7W" /* Light */ />
          </option>
          <option value="dark">
            <Trans id="pvnfJD" /* Dark */ />
          </option>
          <option value="system">
            <Trans id="D-NlUC" /* System */ />
          </option>
        </SelectField>
        {isOrg ? null : (
          <>
            <SemiboldBodyText>
              <Trans id="NZBPIj" /* Sidebar theme */ />
            </SemiboldBodyText>
            <Row gap="3">
              <SelectField
                data-element-id="settings-appearance-sidebar-theme-select"
                variant="insetSelect"
                scale="selectTall"
                rounded="lg"
                layout="plain"
                value={resolvedSidebarTheme}
                onChange={(event) => {
                  setResolvedSidebarTheme(event.target.value);
                }}
              >
                <option value={FOLLOW_APP_THEME}>
                  <Trans id="2ClEZq" /* Follow app theme */ />
                </option>
                <option value="always-dark">
                  <Trans id="WLnQil" /* Always dark */ />
                </option>
              </SelectField>
              {isOrg ? null : (
                <Row gap="2" noShrink>
                  <Button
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
                    ringLine="gray"
                    box="10"
                    rounded="lg"
                    layout="block"
                    className="border-0 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600"
                  />
                </Row>
              )}
            </Row>
          </>
        )}
        <SemiboldBodyText>
          <Trans id="qqeojV" /* Sidebar style */ />
        </SemiboldBodyText>
        <SelectField
          data-element-id="settings-appearance-sidebar-density-select"
          variant="insetSelect"
          scale="selectTall"
          rounded="lg"
          layout="plain"
          value={compactSidebarLine ? "1" : ""}
          onChange={(event) => {
            setCompactSidebarLine(event.target.value === "1");
          }}
        >
          <option value={""}>
            <Trans id="ovBPCi" /* Default */ />
          </option>
          <option value="1">
            <Trans id="9S4Fiy" /* Compact */ />
          </option>
        </SelectField>
        <SemiboldBodyText>
          <Trans id="q3il6U" /* Font size */ />
        </SemiboldBodyText>
        <SelectField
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
            <Trans id="4Revpc" /* Small */ />
          </option>
          <option value="medium">
            <Trans id="agPptk" /* Medium */ />
          </option>
          <option value="large">
            <Trans id="k7rCa_" /* Large */ />
          </option>
          <option value="extra">
            <Trans id="vp6Yr4" /* Extra Large */ />
          </option>
          <option value="2extra">
            <Trans id="tIa0nY" /* Extra Extra Large */ />
          </option>
        </SelectField>
        <SemiboldBodyText>
          <Trans id="OkoORa" /* Chat content width */ />
        </SemiboldBodyText>
        <SelectField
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
            <Trans id="TJBHlP" /* Standard */ />
          </option>
          <option value="1000">
            <Trans id="eXdID6" /* Wide (1000px) */ />
          </option>
          <option value="9999">
            <Trans id="OwIqiD" /* Full screen */ />
          </option>
        </SelectField>
      </ResponsiveGrid>
    </div>
  );
}
