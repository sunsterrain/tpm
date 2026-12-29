import { Button } from "../../shared/ui/Button.tsx";
import { useEffect, useState } from "react";
import { useLicenseKey } from "./accountPreferences.ts";
import { capitalize } from "../chat/conversation/messageText.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { LicensePayload } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

function CustomLicenseBuyAnotherButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      focusRing
      transition="all"
      scale="base"
      padding="narrow"
      border
      tone="white"
      line="transparent"
      fill="greenStrong"
      shadow="sm"
      group
      py="3"
      className="focus:ring-indigo-500 hover:bg-green-500"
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
        <Stack my="2" textAlign="center">
          <Stack textSize="sm" textAlign="center" my="2">
            <Box weight="bold" tone="successLight">
              <Trans id="nAl9s9" /* Thank you for your purchase! */ />
            </Box>
            <Box tone="captionGray">
              <Trans
                id="WQv9_K"
                /* Your license key is: <0>***{0}</0> */ values={{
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
                inlineBlock
              >
                (<Trans id="07FUrc" /* change */ />)
              </Button>
            </Box>
            {licensePayload ? (
              <div>
                <div>
                  <Trans
                    id="2LLYJB"
                    /* You are on the <0>{0}</0> plan */ values={{
                      0: capitalize(licensePayload?.payload?.plan || "?"),
                    }}
                    components={{
                      0: <Text as="b" tone="successLight" />,
                    }}
                  />
                </div>
              </div>
            ) : null}
          </Stack>
          <Stack my="2" textAlign="center">
            <CustomLicenseBuyAnotherButton
              data-element-id="custom-license-buy-another-button"
              onClick={() => setIsBuyingAnother(true)}
            >
              <Text transition="all" me="2" className="group-hover:scale-125">
                →
              </Text>{" "}
              <Trans id="lAkf2Q" /* Buy Another */ />
            </CustomLicenseBuyAnotherButton>
          </Stack>
        </Stack>
      ) : (
        <>
          {chatRuntimeContext.serverHostConfig?.customPricingEmbedURL ? (
            <Box
              as="iframe"
              src={chatRuntimeContext.serverHostConfig?.customPricingEmbedURL}
              style={{
                height: 600,
              }}
              fullWidth
            />
          ) : (
            <div>
              <Trans id="XrMrNE" /* Coming Soon! */ />
            </div>
          )}
        </>
      )}
    </AppDialog>
  );
}
