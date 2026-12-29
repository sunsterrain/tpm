import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { LicensePricing } from "../marketing/LicensePricing.tsx";
import { useState } from "react";
import { LandingHero } from "../marketing/LandingHero.tsx";
import { trackVercelEvent } from "./accountHelpers.ts";
import { LandingPage } from "../marketing/LandingPage.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import type { LicensePayload } from "../../shared/types";
import type { Dispatch, SetStateAction, ComponentProps } from "react";

function BuyLicenseIntro(props: ComponentProps<typeof ContainerBox>) {
  return <ContainerBox position="relative" antialiased textAlign="center" mx="auto" {...props} />;
}

interface BuyLicenseDialogViewProps {
  open: boolean;
  licensePayload?: LicensePayload;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setIsLicenseKeyDialogOpen: Dispatch<SetStateAction<boolean>>;
  showAlreadyHasLicense: boolean;
}

export function BuyLicenseDialogView({
  open,
  licensePayload,
  setOpen,
  setIsLicenseKeyDialogOpen,
  showAlreadyHasLicense,
}: BuyLicenseDialogViewProps) {
  return (
    <AppDialog
      data-element-id="buy-license-dialog"
      size="3xl"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      customZ="z-[110]"
      hideOverflow={false}
    >
      <LicensePricing
        showAlreadyHasLicense={showAlreadyHasLicense}
        licensePayload={licensePayload}
        onChangeLicenseKey={() => {
          setOpen(false);
          setTimeout(() => {
            setIsLicenseKeyDialogOpen(true);
          }, 500);
        }}
      />
    </AppDialog>
  );
}

interface BuyLicensePageProps {
  title?: boolean;
  description?: boolean;
  intro?: boolean;
  ctaText?: boolean;
  benefits?: boolean;
}

export function BuyLicensePage({
  title,
  description,
  intro,
  ctaText,
  benefits,
}: BuyLicensePageProps) {
  const [isBuyLicenseDialogOpen, setIsBuyLicenseDialogOpen] = useState(false);
  return (
    <BuyLicenseIntro>
      <LandingHero
        title={title}
        description={description}
        intro={intro}
        ctaText={ctaText}
        benefits={benefits}
        onBuyLicense={() => {
          trackVercelEvent("landing-get-lifetime-license-clicked");
          setIsBuyLicenseDialogOpen(true);
        }}
      />
      <LandingPage
        showFooter={false}
        withPopup={false}
        withHero={false}
        open={true}
        setOpen={() => {}}
        onTryNow={() => {}}
        setOpenBuy={() => {
          setIsBuyLicenseDialogOpen(true);
        }}
        showTryFreeButton={false}
        showFloatingTeamAd={false}
        ctaText={ctaText}
      />
      <BuyLicenseDialogView
        setIsLicenseKeyDialogOpen={() => {
          window.location.href = "/#show-license";
        }}
        open={isBuyLicenseDialogOpen}
        setOpen={setIsBuyLicenseDialogOpen}
        showAlreadyHasLicense={true}
      />
    </BuyLicenseIntro>
  );
}
