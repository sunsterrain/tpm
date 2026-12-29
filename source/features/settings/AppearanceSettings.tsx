import { Text } from "../../shared/ui/Text.tsx";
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
import { Row } from "../../shared/ui/Row.tsx";
import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";
import { TwoColumnSetting } from "./ui/TwoColumnSetting.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

function SettingsAppearanceSidebarColorButton(props: ButtonProps) {
  return (
    <Button
      ringLine="gray"
      box="10"
      rounded="lg"
      layout="block"
      className="border-0 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600"
      {...props}
    />
  );
}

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
        <Text as="div" scale="sm" tone="strong" weight="semibold">
          <Trans id="rg8lHb" /* App theme */ />
        </Text>
        <InsetSelectField
          data-element-id="settings-appearance-theme-select"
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
        </InsetSelectField>
        {isOrg ? null : (
          <>
            <Text as="div" scale="sm" tone="strong" weight="semibold">
              <Trans id="NZBPIj" /* Sidebar theme */ />
            </Text>
            <Row gap="3">
              <InsetSelectField
                data-element-id="settings-appearance-sidebar-theme-select"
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
              </InsetSelectField>
              {isOrg ? null : (
                <Row gap="2" noShrink>
                  <SettingsAppearanceSidebarColorButton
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
                </Row>
              )}
            </Row>
          </>
        )}
        <Text as="div" scale="sm" tone="strong" weight="semibold">
          <Trans id="qqeojV" /* Sidebar style */ />
        </Text>
        <InsetSelectField
          data-element-id="settings-appearance-sidebar-density-select"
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
        </InsetSelectField>
        <Text as="div" scale="sm" tone="strong" weight="semibold">
          <Trans id="q3il6U" /* Font size */ />
        </Text>
        <InsetSelectField
          data-element-id="settings-appearance-font-size-select"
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
        </InsetSelectField>
        <Text as="div" scale="sm" tone="strong" weight="semibold">
          <Trans id="OkoORa" /* Chat content width */ />
        </Text>
        <InsetSelectField
          data-element-id="settings-appearance-content-width-select"
          value={contentWidth}
          onChange={(event) => {
            setContentWidth(Number(event.target.value) || DEFAULT_CONTENT_WIDTH);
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
        </InsetSelectField>
      </TwoColumnSetting>
    </div>
  );
}
