import { tooltip } from "../../shared/ui/tooltip.ts";
import { GemIcon } from "../../shared/icons/GemIcon.tsx";
import { AlertTriangleIcon } from "../../shared/icons/AlertTriangleIcon.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import {
  DataLostWarningRow,
  LicensePlanCardFrame,
  PlanSection,
  UpgradeGemIcon,
} from "./LicensePlanCardElements.tsx";
import type { LicensePayload } from "../../shared/types";
import type { MouseEventHandler } from "react";

interface LicensePlanCardProps {
  licensePayload: LicensePayload;
  cloudTokenPayload: Record<string, any> | null;
  onUpgradeClick: MouseEventHandler<HTMLButtonElement>;
}

export function LicensePlanCard({
  licensePayload,
  cloudTokenPayload,
  onUpgradeClick,
}: LicensePlanCardProps) {
  return (
    <div>
      <PlanSection>
        <Row justify="start" gap="2">
          {licensePayload?.payload?.plan ? (
            <Stack truncate>
              <CapitalizedText>{licensePayload?.payload?.plan || "free"}</CapitalizedText>{" "}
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
                <LicensePlanCardFrame
                  icon={<GemIcon size="3.5" shown="inline" ms="-1" />}
                  data-element-id="license-user-upgrade-button"
                  onClick={onUpgradeClick}
                >
                  <Trans id="kwkhPe" /* Upgrade */ />
                </LicensePlanCardFrame>
              ) : (
                <UpgradeGemIcon />
              )}
            </>
          ) : null}
        </Row>
        {cloudTokenPayload?.user ? null : (
          <DataLostWarningRow
            {...tooltip(
              i18n._({
                id: "F9qZ24" /* Your data is stored locally on this device and not synced to the cloud. You will lose all... */,
              }),
            )}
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
