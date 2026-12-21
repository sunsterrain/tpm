import * as React from "react";
import "../ChatPage.jsx";
import { KeyAngledIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { CenteredHeading } from "../components/text/Headings.jsx";
import { RedText } from "../components/text/Text.jsx";
import { CustomLicenseReminderBuyButton } from "../components/buttons/CustomLicenseReminderBuyButton.jsx";
import { CustomLicenseReminderEnterKeyButton } from "../components/buttons/CustomLicenseReminderEnterKeyButton.jsx";
import { CustomLicenseReminderLaterButton } from "../components/buttons/CustomLicenseReminderLaterButton.jsx";
export function CustomLicenseReminderDialogView({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  let [count, setCount] = React.useState(5);
  React.useEffect(() => {
    open && callback();
  }, [open]);
  let callback = async () => {
    for (let index = 10; index >= 0; index--) {
      setCount(index);
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
  };
  return (
    <AppDialog
      data-element-id="custom-license-reminder-dialog"
      wide={true}
      open={open}
      setOpen={(open2) => {
        0 === count && setOpen(open2);
      }}
      showCloseButton={false}
    >
      <CenteredHeading>
        <Trans id="R0g4gG" />
      </CenteredHeading>
      <p className="my-4 text-sm text-center">
        <b>
          <Trans
            id="pKmr0j"
            components={{
              0: <RedText />,
            }}
          />
        </b>
      </p>
      <div className="my-4 text-center flex items-center justify-center flex-wrap gap-2">
        <CustomLicenseReminderBuyButton
          onClick={() => {
            0 === count && setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
        >
          <span>
            {"→ "}
            <Trans id="5B9kHs" />
          </span>
        </CustomLicenseReminderBuyButton>
      </div>
      <p className="mt-4 text-xs text-center">
        <Trans id="Wkdy65" />
      </p>
      <div className="my-2 text-center flex items-center justify-center flex-wrap gap-2">
        <CustomLicenseReminderEnterKeyButton
          onClick={() => {
            0 === count && setOpen(false);
            setTimeout(() => {
              setOpenLicenseKey(true);
            }, 1);
          }}
        >
          <KeyAngledIcon className="w-4 h-4" />
          <span>
            <Trans id="IRwH-C" />
          </span>
        </CustomLicenseReminderEnterKeyButton>
      </div>
      <div className="mt-4 text-center flex items-center justify-center space-x-2">
        <CustomLicenseReminderLaterButton
          onClick={() => {
            setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
          disabled={count > 0}
        >
          <span>
            <Trans
              id="aMPH6M"
              values={{
                0: count > 0 ? ` (${count})` : "",
              }}
            />
          </span>
        </CustomLicenseReminderLaterButton>
      </div>
    </AppDialog>
  );
}
