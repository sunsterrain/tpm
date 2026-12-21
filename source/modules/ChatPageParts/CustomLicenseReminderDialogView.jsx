import * as React from "react";
import "../ChatPage.jsx";
import { KeyAngledIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
export function CustomLicenseReminderDialogView({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  let [n, i] = React.useState(5);
  React.useEffect(() => {
    open && r();
  }, [open]);
  let r = async () => {
    for (let e = 10; e >= 0; e--) {
      i(e);
      await new Promise((e) => setTimeout(e, 1e3));
    }
  };
  return (
    <AppDialog
      data-element-id="custom-license-reminder-dialog"
      wide={true}
      open={open}
      setOpen={(e) => {
        0 === n && setOpen(e);
      }}
      showCloseButton={false}
    >
      <h2 className="text-center text-xl font-bold">
        <Trans id="R0g4gG" />
      </h2>
      <p className="my-4 text-sm text-center">
        <b>
          <Trans
            id="pKmr0j"
            components={{
              0: <span className="text-red-500" />,
            }}
          />
        </b>
      </p>
      <div className="my-4 text-center flex items-center justify-center flex-wrap gap-2">
        <button
          data-element-id="custom-license-reminder-buy-button"
          onClick={() => {
            0 === n && setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 space-x-1 disabled:bg-gray-500"
        >
          <span>
            {"→ "}
            <Trans id="5B9kHs" />
          </span>
        </button>
      </div>
      <p className="mt-4 text-xs text-center">
        <Trans id="Wkdy65" />
      </p>
      <div className="my-2 text-center flex items-center justify-center flex-wrap gap-2">
        <button
          data-element-id="custom-license-reminder-enter-key-button"
          onClick={() => {
            0 === n && setOpen(false);
            setTimeout(() => {
              setOpenLicenseKey(true);
            }, 1);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
        >
          <KeyAngledIcon className="w-4 h-4" />
          <span>
            <Trans id="IRwH-C" />
          </span>
        </button>
      </div>
      <div className="mt-4 text-center flex items-center justify-center space-x-2">
        <button
          data-element-id="custom-license-reminder-later-button"
          onClick={() => {
            setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
          disabled={n > 0}
          className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-800 dark:text-zinc-100 dark:disabled:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:text-gray-400"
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
    </AppDialog>
  );
}
