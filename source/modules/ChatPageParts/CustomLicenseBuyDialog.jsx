import { useEffect, useState } from "react";
import { useLicenseKey3 } from "../ChatPage.jsx";
import { capitalize } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Text } from "../components/ui/Text.jsx";
export function CustomLicenseBuyDialog({
  open,
  licensePayload,
  setOpen,
  setOpenLicenseKey,
}) {
  const [isBuyingAnother, setIsBuyingAnother] = useState(false);
  const [licenseKey, setLicenseKey] = useLicenseKey3("");
  const chatRuntimeContext = useChatRuntimeContext();
  useEffect(() => {
    if (open) {
      setIsBuyingAnother(false);
    }
  }, [open]);
  const handleClick = () => {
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
      {licenseKey && handleClick && !isBuyingAnother ? (
        <Stack my="2" textAlign="center">
          <Stack textSize="sm" textAlign="center" my="2">
            <Box weight="bold" tone="successLight">
              <Trans id="nAl9s9" /* Thank you for your purchase! */ />
            </Box>
            <div className="text-gray-500">
              <Trans
                id="WQv9_K"
                /* Your license key is: <0>***{0}</0> */ values={{
                  0: licenseKey.slice(-4),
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
                (<Trans id="07FUrc" /* change */ />)
              </button>
            </div>
            {licensePayload ? (
              <div>
                <div>
                  <Trans
                    id="2LLYJB"
                    /* You are on the <0>{0}</0> plan */ values={{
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
          <Stack my="2" textAlign="center">
            <Button
              data-element-id="custom-license-buy-another-button"
              onClick={() => setIsBuyingAnother(true)}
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
            >
              <Text transition="all" me="2" className="group-hover:scale-125">
                →
              </Text>{" "}
              <Trans id="lAkf2Q" /* Buy Another */ />
            </Button>
          </Stack>
        </Stack>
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
              <Trans id="XrMrNE" /* Coming Soon! */ />
            </div>
          )}
        </>
      )}
    </AppDialog>
  );
}
