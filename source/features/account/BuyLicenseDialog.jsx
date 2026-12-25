import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { LicensePricing } from "../marketing/LicensePricing.jsx";
import { useState } from "react";
import { LandingHero } from "../marketing/LandingHero.jsx";
import { trackVercelEvent } from "./accountHelpers.js";
import { LandingPage } from "../marketing/LandingPage.jsx";
import { BuyLicenseIntro } from "./BuyLicenseIntro.jsx";

export function BuyLicenseDialogView({
  open,
  licensePayload,
  setOpen,
  setIsLicenseKeyDialogOpen,
  showAlreadyHasLicense,
}) {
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

export function BuyLicensePage({
  title,
  description,
  intro,
  ctaText,
  benefits,
}) {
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
