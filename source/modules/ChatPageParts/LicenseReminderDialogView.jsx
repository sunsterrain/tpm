import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { LicensePricing } from "./LicensePricing.jsx";
export function LicenseReminderDialogView({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  let [n, i] = React.useState(5),
    r = useChatRuntimeContext();
  React.useEffect(() => {
    open && l();
  }, [open]);
  let l = async () => {
    for (let e = 10; e >= 0; e--) {
      i(e);
      await new Promise((e) => setTimeout(e, 1e3));
    }
  };
  return r?.serverHostConfig?.managed ? null : (
    <AppDialog
      data-element-id="license-reminder-dialog"
      max={true}
      open={open}
      setOpen={(e) => {
        0 === n && setOpen(e);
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
              0: <span className="text-red-500" />,
              1: <b />,
            }}
          />
        </p>
        <p className="my-4 text-sm ">
          <b>
            <Trans
              id="iUALO0"
              components={{
                0: <span className="text-red-500" />,
              }}
            />
          </b>
        </p>
        <div className="mt-4  flex items-center justify-center space-x-2">
          <button
            data-element-id="license-reminder-later-button"
            onClick={() => {
              setOpen(false);
            }}
            disabled={n > 0}
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-800 dark:text-zinc-100 dark:disabled:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:text-gray-400 border shadow border-gray-200 dark:border-gray-700"
          >
            <span>
              <Trans
                id="aMPH6M"
                values={{
                  0: n > 0 ? ` (${n})` : "",
                }}
              />
            </span>
          </button>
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
