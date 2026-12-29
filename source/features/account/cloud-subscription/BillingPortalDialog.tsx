import type { ComponentProps } from "react";

import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n as CoreI18n } from "@lingui/core";

import { Trans } from "@lingui/react";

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
      title={CoreI18n._("Billing Portal Ready")}
      size="lg"
    >
      <div className="mt-3 space-y-4">
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          <Trans id="Visit the billing portal to view past invoices, update payment method, or tax ID." />
        </p>
        <CloudSyncBillingPortalLink
          data-element-id="cloud-sync-billing-portal-link"
          href={billingPortalURL || "#"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>
            <Trans id="Open Billing Portal" />
          </span>
          <ExternalLinkLineIcon className="h-4 w-4" />
        </CloudSyncBillingPortalLink>
      </div>
    </AppDialog>
  );
}

function CloudSyncBillingPortalLink(props: Omit<ComponentProps<"a">, "href"> & { href?: any }) {
  return (
    <a
      className="inline-flex items-center justify-center text-blue-600 dark:text-blue-400 text-sm font-medium gap-2 rounded-md px-4 py-3 w-full bg-gray-50 border-gray-300 border transition-colors dark:border-zinc-700 dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800"
      {...props}
    />
  );
}
