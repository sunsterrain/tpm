import * as React from "react";
import { useLicenseKey3 } from "../ChatPage.jsx";
import { capitalize } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { CustomLicenseBuyChangeKeyButton } from "../components/buttons/CustomLicenseBuyChangeKeyButton.jsx";
import { CustomLicenseBuyAnotherButton } from "../components/buttons/CustomLicenseBuyAnotherButton.jsx";
export function CustomLicenseBuyDialogView({
  open,
  licensePayload,
  setOpen,
  setOpenLicenseKey,
}) {
  let [flag, setFlag] = React.useState(false),
    [licenseKey3, setLicenseKey3] = useLicenseKey3(""),
    chatRuntimeContext = useChatRuntimeContext();
  React.useEffect(() => {
    open && setFlag(false);
  }, [open]);
  let handleClick = () => {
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
      {licenseKey3 && handleClick && !flag ? (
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
              <CustomLicenseBuyChangeKeyButton onClick={handleClick}>
                (<Trans id="07FUrc" />)
              </CustomLicenseBuyChangeKeyButton>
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
            <CustomLicenseBuyAnotherButton onClick={() => setFlag(true)}>
              <span className="group-hover:scale-125 transition-all me-2">
                →
              </span>{" "}
              <Trans id="lAkf2Q" />
            </CustomLicenseBuyAnotherButton>
          </div>
        </div>
      ) : (
        <ReactJsxRuntime.Fragment>
          {chatRuntimeContext.serverHostConfig?.customPricingEmbedURL ? (
            <iframe
              src={chatRuntimeContext.serverHostConfig?.customPricingEmbedURL}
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
