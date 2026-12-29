import type {
  ComponentProps,
  ElementType,
  Dispatch,
  MouseEventHandler,
  SetStateAction,
} from "react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import type { LicensePayload } from "../../shared/types";

import { Trans } from "@lingui/react";

import { capitalize } from "../chat/conversation/messageText.ts";
import { UpgradeLicenseButton } from "../account/UpgradeLicenseButton.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";

interface PurchasedLicensePanelProps {
  isPaidLicensePlan: boolean;
  licenseKey: string;
  onChangeLicenseKey: MouseEventHandler<HTMLButtonElement>;
  licensePayload: LicensePayload | null | undefined;
  setIsBuyingAnother: Dispatch<SetStateAction<boolean>>;
  initializeCheckout: () => void;
}

export function PurchasedLicensePanel({
  isPaidLicensePlan,
  licenseKey,
  onChangeLicenseKey,
  licensePayload,
  setIsBuyingAnother,
  initializeCheckout,
}: PurchasedLicensePanelProps) {
  return (
    <UpgradeToPremiumSection as="section">
      <div className="space-y-2 text-sm text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold">
          {isPaidLicensePlan ? (
            <Trans id="Upgrade to Premium" />
          ) : (
            <Trans id="Thank you for your purchase" />
          )}
        </h2>
        <div className="text-slate-600 dark:text-slate-300 space-x-1">
          <Trans
            id="Your license key is: <0>***{0}</0> "
            values={{
              0: licenseKey.slice(-4),
            }}
            components={{
              0: <code />,
            }}
          />
          <LinkButton
            variant="linkSoft"
            className="font-semibold transition-all inline-block"
            data-element-id="pricing-change-license-key-button"
            onClick={onChangeLicenseKey}
          >
            (<Trans id="Change" />)
          </LinkButton>
        </div>
      </div>
      {licensePayload ? (
        <div className="space-y-4">
          <div>
            <Trans
              id="You are on the <0>{0}</0> plan"
              values={{
                0: capitalize(licensePayload?.payload?.plan || "?"),
              }}
              components={{
                0: <b className="text-green-600 dark:text-green-400" />,
              }}
            />
          </div>
          {isPaidLicensePlan ? (
            <UpgradeLicenseButton
              // @ts-expect-error passed by the site, not used by the button
              licensePayload={licensePayload}
            />
          ) : null}
        </div>
      ) : null}
      <ThemedButton
        data-element-id="buy-another-license-button"
        theme={isPaidLicensePlan ? "slate" : "blue"}
        onClick={() => {
          setIsBuyingAnother(true);
          setTimeout(() => {
            initializeCheckout();
          }, 500);
        }}
        className="!text-sm"
      >
        <Trans id="Buy another license" />
        <ArrowRightIcon className="w-4 h-4" />
      </ThemedButton>
    </UpgradeToPremiumSection>
  );
}

function UpgradeToPremiumSection({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="text-center space-y-2 border-b border-slate-900/10 pb-12 pt-8 border-dashed dark:border-white/10"
      {...props}
    />
  );
}
