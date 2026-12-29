import { NavSecuritySection } from "../../account/NavSecuritySection.tsx";
import { Trans } from "@lingui/react";
import { UnsyncedChatsReminder } from "../../backup/UnsyncedChatsReminder.tsx";
import { OnboardingChecklist } from "../../workspace/OnboardingChecklist.tsx";
import { LockedApiKeysNotice } from "../../providers/LockedApiKeysNotice.tsx";
import { UpgradeOfferBadge } from "../../account/UpgradeOfferBadge.tsx";
import { DemoInstanceLabel } from "./ChatSidebarElements.tsx";
import type { HostConfig } from "../../../shared/types";
import type { MouseEventHandler } from "react";

interface SidebarFooterProps {
  cloudTokenPayload: any;
  onReviewUnsyncedChats: MouseEventHandler<HTMLButtonElement>;
  hostConfig: HostConfig;
  setOpenAPIKeysPopup: (value: boolean) => void;
  setOpenCloudLoginPopup: (value: boolean) => void;
  setOpenBuy: (value: boolean) => void;
  licenseVerified: boolean | null | undefined;
  setSidebarOpen: (value: boolean) => void;
  setOpenDecrypt: (value: boolean) => void;
  isWorkspaceBarHidden: boolean;
  setOpenSecurityPopup: (value: boolean) => void;
  resolvedSidebarTheme: string;
  licensePlan: any;
}

/** Reminders and notices at the bottom of the sidebar. */
export function SidebarFooter({
  cloudTokenPayload,
  onReviewUnsyncedChats,
  hostConfig,
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  setOpenBuy,
  licenseVerified,
  setSidebarOpen,
  setOpenDecrypt,
  isWorkspaceBarHidden,
  setOpenSecurityPopup,
  resolvedSidebarTheme,
  licensePlan,
}: SidebarFooterProps) {
  return (
    <>
      <UnsyncedChatsReminder
        cloudTokenPayload={cloudTokenPayload}
        onReview={onReviewUnsyncedChats}
      />
      {hostConfig.managed ? null : (
        <OnboardingChecklist
          setOpenAPIKeysPopup={setOpenAPIKeysPopup}
          setOpenCloudLoginPopup={setOpenCloudLoginPopup}
          setOpenBuy={setOpenBuy}
          licenseVerified={licenseVerified}
          setSidebarOpen={setSidebarOpen}
        />
      )}
      {hostConfig.metadata?.isDemoInstance ? (
        <DemoInstanceLabel>
          <Trans id="SCsFmd" /* Demo Instance */ />
        </DemoInstanceLabel>
      ) : null}
      <LockedApiKeysNotice setOpenDecrypt={setOpenDecrypt} />
      {isWorkspaceBarHidden && setOpenSecurityPopup ? (
        <NavSecuritySection
          hostConfig={hostConfig}
          isAlwaysDark={resolvedSidebarTheme === "always-dark"}
          onOpen={() => setOpenSecurityPopup(true)}
        />
      ) : null}
      <UpgradeOfferBadge
        hostConfig={hostConfig}
        licenseVerified={licenseVerified}
        licensePlan={licensePlan}
        setOpenBuy={setOpenBuy}
      />
    </>
  );
}
