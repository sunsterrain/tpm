import { tooltip } from "../../shared/ui/tooltip.ts";
import { GemIcon } from "../../shared/icons/GemIcon.tsx";
import { AlertTriangleIcon } from "../../shared/icons/AlertTriangleIcon.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { LicensePayload } from "../../shared/types";
import type { MouseEventHandler, ComponentProps } from "react";

function PlanSection(props: StackProps) {
  return (
    <Stack
      tone="whiteSoft"
      weight="semibold"
      layout="inline"
      align="center"
      justify="start"
      gap="2"
      wrapItems
      {...props}
    />
  );
}

function LicensePlanCardFrame(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      layout="rowCenter"
      gap="1"
      transition="colors"
      scale="xs"
      padding="chip"
      cursor="default"
      className="bg-green-700 py-0.5 hover:bg-green-600"
      {...props}
    />
  );
}

function UpgradeGemIcon(props: ComponentProps<typeof GemIcon>) {
  return <GemIcon className="w-3.5 h-3.5 inline text-green-500 -ms-1" {...props} />;
}

function DataLostWarningRow(props: StackProps) {
  return (
    <CenteredRow
      textSize="xs"
      weight="semibold"
      className="bg-red-700"
      rounded="md"
      px="2"
      py="0.5"
      cursor="default"
      extraClassName="hover:bg-red-600 transition-colors"
      gap="1"
      truncate
      {...props}
    />
  );
}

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
