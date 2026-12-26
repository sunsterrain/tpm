import { NavSecuritySection } from "../../account/NavSecuritySection.jsx";
import { Trans } from "@lingui/react";
import { UnsyncedChatsReminder } from "../../backup/UnsyncedChatsReminder.jsx";
import { OnboardingChecklist } from "../../workspace/OnboardingChecklist.jsx";
import { LockedApiKeysNotice } from "../../providers/LockedApiKeysNotice.jsx";
import { UpgradeOfferBadge } from "../../account/UpgradeOfferBadge.jsx";
import { DemoInstanceLabel } from "./ChatSidebarElements.jsx";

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
}) {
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
