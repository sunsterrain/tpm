import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useLicenseKey } from "./accountPreferences.ts";
import { capitalize } from "../chat/conversation/messageText.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";

import type { LicensePayload } from "../../shared/types";

function CustomLicenseBuyAnotherButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium inline-flex items-center focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all text-base px-3 border text-white border-transparent bg-green-600 shadow-sm group py-3 focus:ring-indigo-500 hover:bg-green-500"
      {...props}
    />
  );
}

interface CustomLicenseBuyDialogProps {
  open: boolean;
  licensePayload: LicensePayload;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setIsLicenseKeyDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export function CustomLicenseBuyDialog({
  open,
  licensePayload,
  setOpen,
  setIsLicenseKeyDialogOpen,
}: CustomLicenseBuyDialogProps) {
  const [isBuyingAnother, setIsBuyingAnother] = useState(false);
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const chatRuntimeContext = useChatRuntimeContext();
  useEffect(() => {
    if (open) {
      setIsBuyingAnother(false);
    }
  }, [open]);
  const openLicenseKeyDialog: any = () => {
    setOpen(false);
    setTimeout(() => {
      setIsLicenseKeyDialogOpen(true);
    }, 500);
  };
  return (
    <AppDialog
      data-element-id="custom-license-buy-dialog"
      size="3xl"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      customZ="z-[110]"
    >
      {licenseKey && openLicenseKeyDialog && !isBuyingAnother ? (
        <div className="my-2 text-center">
          <div className="text-sm text-center my-2">
            <div className="font-bold text-green-500">
              <Trans id="Thank you for your purchase!" />
            </div>
            <div className="text-gray-500">
              <Trans
                id="Your license key is: <0>***{0}</0> "
                values={{
                  0: licenseKey.slice(-4),
                }}
                components={{
                  0: <code />,
                }}
              />
              <Button
                data-element-id="custom-license-buy-change-key-button"
                onClick={openLicenseKeyDialog}
                variant="link"
                className="inline-block"
              >
                (<Trans id="change" />)
              </Button>
            </div>
            {licensePayload ? (
              <div>
                <div>
                  <Trans
                    id="You are on the <0>{0}</0> plan"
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
            <CustomLicenseBuyAnotherButton
              data-element-id="custom-license-buy-another-button"
              onClick={() => setIsBuyingAnother(true)}
            >
              <span className="transition-all me-2 group-hover:scale-125">→</span>{" "}
              <Trans id="Buy Another" />
            </CustomLicenseBuyAnotherButton>
          </div>
        </div>
      ) : (
        <>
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
              <Trans id="Coming Soon!" />
            </div>
          )}
        </>
      )}
    </AppDialog>
  );
}
