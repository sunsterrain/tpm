import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { CloudSyncBillingPortalLink } from "../CloudSyncPaddleSubscriptionItemElements.jsx";
import { ExternalLinkIcon } from "../../../shared/icons/ReactIconsSevenGlyphPack.js";

/** Links to the billing portal once its address has loaded. */
export function BillingPortalDialog({ billingPortalURL, setBillingPortalURL }) {
  return (
    <AppDialog
      data-element-id="cloud-sync-billing-portal-dialog"
      open={!!billingPortalURL}
      setOpen={(open) => {
        if (!open) {
          setBillingPortalURL(null);
        }
      }}
      title={CoreI18n._({
        id: "xKhPkt" /* Billing Portal Ready */,
      })}
      wide={true}
    >
      <Stack mt="3" space="4">
        <Paragraph tone="grayLight" scale="sm">
          <Trans
            id="whph3w" /* Visit the billing portal to view past invoices, update payment method, or tax ID. */
          />
        </Paragraph>
        <CloudSyncBillingPortalLink
          data-element-id="cloud-sync-billing-portal-link"
          href={billingPortalURL || "#"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>
            <Trans id="psul7F" /* Open Billing Portal */ />
          </span>
          <ExternalLinkIcon className="h-4 w-4" />
        </CloudSyncBillingPortalLink>
      </Stack>
    </AppDialog>
  );
}
