import { GemIcon } from "../../shared/icons/GemIcon.jsx";
import { AlertTriangleIcon } from "../../shared/icons/ReactIconsThreeGlyphPack.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import {
  DataLostWarningRow,
  LicenseUserUpgradeButtonFrame,
  PlanSection,
  UpgradeGemIcon,
} from "./LicenseUserUpgradeButtonElements.jsx";

export function LicenseUserUpgradeButton({
  licensePayload,
  cloudTokenPayload,
  onUpgradeClick,
}) {
  return (
    <div>
      <PlanSection>
        <Row justify="start" gap="2">
          {licensePayload?.payload?.plan ? (
            <Stack truncate>
              <CapitalizedText>
                {licensePayload?.payload?.plan || "free"}
              </CapitalizedText>{" "}
              <Trans id="GdgCoi" /* Plan */ />{" "}
            </Stack>
          ) : (
            <div>
              <Trans id="O1wAlQ" /* Guest */ />
            </div>
          )}
          {licensePayload?.payload?.plan ? (
            <>
              {licensePayload?.payload?.plan !== "premium" ? (
                <LicenseUserUpgradeButtonFrame
                  data-element-id="license-user-upgrade-button"
                  onClick={onUpgradeClick}
                >
                  <GemIcon className="w-3.5 h-3.5 inline -ms-1" />
                  <span>
                    <Trans id="kwkhPe" /* Upgrade */ />
                  </span>
                </LicenseUserUpgradeButtonFrame>
              ) : (
                <UpgradeGemIcon />
              )}
            </>
          ) : null}
        </Row>
        {cloudTokenPayload?.user ? null : (
          <DataLostWarningRow
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "F9qZ24" /* Your data is stored locally on this device and not synced to the cloud. You will lose all... */,
            })}
          >
            <AlertTriangleIcon className="w-3 h-3 inline -ms-1" />
            <span>
              <Trans id="xFL27l" /* Data Lost Warning */ />
            </span>
          </DataLostWarningRow>
        )}
      </PlanSection>
      {cloudTokenPayload?.user ? (
        <Box textSize="xs" tone="whiteFaint" breakAll>
          {cloudTokenPayload?.user?.email}
        </Box>
      ) : (
        <Box textSize="xs" tone="whiteFaint">
          <Trans id="rpu3w-" /* Login to sync your data across devices */ />
        </Box>
      )}
    </div>
  );
}
