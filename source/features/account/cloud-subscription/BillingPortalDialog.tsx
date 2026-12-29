import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import { CloudSyncBillingPortalLink } from "../PaddleSubscriptionCardElements.tsx";
import { ExternalLinkLineIcon } from "../../../shared/icons/libraryIcons.ts";

interface BillingPortalDialogProps {
  billingPortalURL: boolean;
  setBillingPortalURL: (value: null) => void;
}

/** Links to the billing portal once its address has loaded. */
export function BillingPortalDialog({
  billingPortalURL,
  setBillingPortalURL,
}: BillingPortalDialogProps) {
  return (
    <AppDialog
      data-element-id="cloud-sync-billing-portal-dialog"
      open={!!billingPortalURL}
      setOpen={(open: boolean) => {
        if (!open) {
          setBillingPortalURL(null);
        }
      }}
      title={CoreI18n._({
        id: "xKhPkt" /* Billing Portal Ready */,
      })}
      size="lg"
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
          <ExternalLinkLineIcon className="h-4 w-4" />
        </CloudSyncBillingPortalLink>
      </Stack>
    </AppDialog>
  );
}
