import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { trackVercelEvent } from "./accountHelpers.js";
import { MailIcon } from "../../shared/icons/MailIcon.jsx";
import { Trans } from "@lingui/react";
import { XLogoIcon } from "../../shared/icons/XLogoIcon.jsx";
import { LinkedInShareIcon } from "../../shared/icons/LinkedInShareIcon.jsx";

export function ReferralShareButtons({ buttonClassName, shareLinks }) {
  return (
    <ResponsiveGrid columns={3} gap={2} mt="3">
      <button
        data-element-id="referral-popup-share-email-button"
        type="button"
        className={buttonClassName}
        onClick={() => {
          trackVercelEvent("referral-link-shared", {
            channel: "email",
          });
          window.open(shareLinks.email, "_blank", "noopener,noreferrer");
        }}
      >
        <MailIcon className="w-3.5 h-3.5" />
        <span>
          <Trans id="O3oNi5" /* Email */ />
        </span>
      </button>
      <button
        data-element-id="referral-popup-share-x-button"
        type="button"
        className={buttonClassName}
        onClick={() => {
          trackVercelEvent("referral-link-shared", {
            channel: "x",
          });
          window.open(shareLinks.x, "_blank", "noopener,noreferrer");
        }}
      >
        <XLogoIcon className="w-3.5 h-3.5" />
        <span>
          <Trans id="0gv-T2" /* X */ />
        </span>
      </button>
      <button
        data-element-id="referral-popup-share-linkedin-button"
        type="button"
        className={buttonClassName}
        onClick={() => {
          trackVercelEvent("referral-link-shared", {
            channel: "linkedin",
          });
          window.open(shareLinks.linkedin, "_blank", "noopener,noreferrer");
        }}
      >
        <LinkedInShareIcon className="w-3.5 h-3.5" />
        <span>
          <Trans id="gggTBm" /* LinkedIn */ />
        </span>
      </button>
    </ResponsiveGrid>
  );
}
