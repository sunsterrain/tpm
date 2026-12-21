import * as React from "react";
import { useLicenseKey3 } from "../ChatPage.jsx";
import { capitalize } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function CustomLicenseBuyDialogView({
  open,
  licensePayload,
  setOpen,
  setOpenLicenseKey,
}) {
  let [n, i] = React.useState(false),
    [licenseKey3, setLicenseKey3] = useLicenseKey3(""),
    o = useChatRuntimeContext();
  React.useEffect(() => {
    open && i(false);
  }, [open]);
  let d = () => {
    setOpen(false);
    setTimeout(() => {
      setOpenLicenseKey(true);
    }, 500);
  };
  return (
    <AppDialog
      data-element-id="custom-license-buy-dialog"
      max={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      customZ="z-[110]"
    >
      {licenseKey3 && d && !n ? (
        <div className="my-2 text-center">
          <div className="text-sm text-center my-2">
            <div className="text-green-500 font-bold">
              <Trans id="nAl9s9" />
            </div>
            <div className="text-gray-500">
              <Trans
                id="WQv9_K"
                values={{
                  0: licenseKey3.slice(-4),
                }}
                components={{
                  0: <code />,
                }}
              />
              <button
                data-element-id="custom-license-buy-change-key-button"
                onClick={d}
                className="text-blue-500 hover:underline inline-block"
              >
                (<Trans id="07FUrc" />)
              </button>
            </div>
            {licensePayload ? (
              <div>
                <div>
                  <Trans
                    id="2LLYJB"
                    values={{
                      0: capitalize(licensePayload?.payload?.plan || "?"),
                    }}
                    components={{
                      0: <b className="text-green-500" />,
                    }}
                  />
                </div>
              </div>
            ) : null}
          </div>
          <div className="my-2 text-center">
            <button
              data-element-id="custom-license-buy-another-button"
              onClick={() => i(true)}
              className="inline-flex items-center px-3 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:bg-green-500 transition-all group"
            >
              <span className="group-hover:scale-125 transition-all me-2">
                →
              </span>{" "}
              <Trans id="lAkf2Q" />
            </button>
          </div>
        </div>
      ) : (
        <ReactJsxRuntime.Fragment>
          {o.serverHostConfig?.customPricingEmbedURL ? (
            <iframe
              src={o.serverHostConfig?.customPricingEmbedURL}
              style={{
                height: 600,
              }}
              className="w-full"
            />
          ) : (
            <div>
              <Trans id="XrMrNE" />
            </div>
          )}
        </ReactJsxRuntime.Fragment>
      )}
    </AppDialog>
  );
}
