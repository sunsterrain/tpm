import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { LicensePricing } from "./LicensePricing.jsx";
import { RedText } from "../components/text/Text.jsx";
import { LicenseReminderLaterButton } from "../components/buttons/LicenseReminderLaterButton.jsx";
export function LicenseReminderDialogView({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  let [count, setCount] = React.useState(5),
    chatRuntimeContext = useChatRuntimeContext();
  React.useEffect(() => {
    open && callback();
  }, [open]);
  let callback = async () => {
    for (let index = 10; index >= 0; index--) {
      setCount(index);
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
  };
  return chatRuntimeContext?.serverHostConfig?.managed ? null : (
    <AppDialog
      data-element-id="license-reminder-dialog"
      max={true}
      open={open}
      setOpen={(open2) => {
        0 === count && setOpen(open2);
      }}
      showCloseButton={false}
    >
      <div className="mb-4 p-4 border-4 border-red-500 shadow rounded-xl">
        <h2 className=" text-xl font-bold">
          <Trans id="SXr4Up" />
        </h2>
        <p className=" my-2">
          <Trans
            id="Ny0rdk"
            components={{
              0: <RedText />,
              1: <b />,
            }}
          />
        </p>
        <p className="my-4 text-sm ">
          <b>
            <Trans
              id="iUALO0"
              components={{
                0: <RedText />,
              }}
            />
          </b>
        </p>
        <div className="mt-4  flex items-center justify-center space-x-2">
          <LicenseReminderLaterButton
            onClick={() => {
              setOpen(false);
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
          </LicenseReminderLaterButton>
        </div>
      </div>
      <LicensePricing
        onChangeLicenseKey={() => {
          setTimeout(() => {
            setOpenLicenseKey(true);
          }, 500);
        }}
      />
    </AppDialog>
  );
}
