import * as React from "react";
import { useLicenseKey3 } from "../ChatPage.jsx";
import { capitalize } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
          <Stack textSize="sm" textAlign="center" className="my-2">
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
                onClick={handleClick}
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
          </Stack>
          <div className="my-2 text-center">
            <Button
              data-element-id="custom-license-buy-another-button"
              onClick={() => setFlag(true)}
              rounded="md"
              weight="medium"
              layout="inlineRow"
              focusRing
              transition="all"
              scale="base"
              padding="narrow"
              border
              className="py-3 border-transparent shadow-sm text-white bg-green-600 focus:ring-indigo-500 hover:bg-green-500 group"
            >
              <span className="group-hover:scale-125 transition-all me-2">
                →
              </span>{" "}
              <Trans id="lAkf2Q" />
            </Button>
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
