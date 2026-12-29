import type { ComponentProps, MouseEventHandler } from "react";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { GemIcon } from "../../shared/icons/GemIcon.tsx";
import { AlertTriangleIcon } from "../../shared/icons/AlertTriangleIcon.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";

import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

import type { LicensePayload } from "../../shared/types";

function PlanSection(props: ComponentProps<"div">) {
  return (
    <div
      className="text-white/80 font-semibold inline-flex items-center justify-start gap-2 flex-wrap"
      {...props}
    />
  );
}

function LicensePlanCardFrame(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-semibold flex items-center justify-center gap-1 transition-colors text-xs px-2 cursor-default bg-green-700 py-0.5 hover:bg-green-600"
      {...props}
    />
  );
}

function DataLostWarningRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center text-xs font-semibold bg-red-700 rounded-md px-2 py-0.5 cursor-default hover:bg-red-600 transition-colors gap-1 truncate"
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
        <div className="flex items-center justify-start gap-2">
          {licensePayload?.payload?.plan ? (
            <div className="truncate">
              <CapitalizedText>{licensePayload?.payload?.plan || "free"}</CapitalizedText>{" "}
              <Trans id="Plan" />{" "}
            </div>
          ) : (
            <div>
              <Trans id="Guest" />
            </div>
          )}
          {licensePayload?.payload?.plan ? (
            <>
              {licensePayload?.payload?.plan !== "premium" ? (
                <LicensePlanCardFrame
                  icon={<GemIcon className="w-3.5 h-3.5 inline -ms-1" />}
                  data-element-id="license-user-upgrade-button"
                  onClick={onUpgradeClick}
                >
                  <Trans id="Upgrade" />
                </LicensePlanCardFrame>
              ) : (
                <GemIcon className="w-3.5 h-3.5 inline text-green-500 -ms-1" />
              )}
            </>
          ) : null}
        </div>
        {cloudTokenPayload?.user ? null : (
          <DataLostWarningRow
            {...tooltip(
              i18n._(
                "Your data is stored locally on this device and not synced to the cloud. You will lose all of your data and settings when your browser cache, storage, or cookies is cleared.",
              ),
            )}
          >
            <AlertTriangleIcon className="w-3 h-3 inline -ms-1" />
            <span>
              <Trans id="Data Lost Warning" />
            </span>
          </DataLostWarningRow>
        )}
      </PlanSection>
      {cloudTokenPayload?.user ? (
        <div className="text-xs text-white/50 break-all">{cloudTokenPayload?.user?.email}</div>
      ) : (
        <div className="text-xs text-white/50">
          <Trans id="Login to sync your data across devices" />
        </div>
      )}
    </div>
  );
}
