import { AppDialog } from "../../Dialog.jsx";
import { LicensePricing } from "../LicensePricing.jsx";
import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { LandingHero } from "../LandingHero.jsx";
import { trackVercelEvent } from "../../Account.jsx";
import { LandingPage } from "../LandingPage.jsx";
export function BuyLicenseDialogView({
  open,
  licensePayload,
  setOpen,
  setOpenLicenseKey,
  showAlreadyHasLicense,
}) {
  return (
    <AppDialog
      data-element-id="buy-license-dialog"
      max={true}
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
            setOpenLicenseKey(true);
          }, 500);
        }}
      />
    </AppDialog>
  );
}
export function DescriptionIntroView({
  title: title2,
  description,
  intro,
  ctaText,
  benefits,
}) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <Stack
      position="relative"
      antialiased
      container
      textAlign="center"
      mx="auto"
    >
      <LandingHero
        title={title2}
        description={description}
        intro={intro}
        ctaText={ctaText}
        benefits={benefits}
        onBuyLicense={() => {
          trackVercelEvent("landing-get-lifetime-license-clicked");
          setIsOpen(true);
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
          setIsOpen(true);
        }}
        showTryFreeButton={false}
        showFloatingTeamAd={false}
        ctaText={ctaText}
      />
      <BuyLicenseDialogView
        setOpenLicenseKey={() => {
          window.location.href = "/#show-license";
        }}
        open={isOpen}
        setOpen={setIsOpen}
        showAlreadyHasLicense={true}
      />
    </Stack>
  );
}
