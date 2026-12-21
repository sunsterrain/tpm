import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import {
  sleep,
  messageUuSE9q,
  AB_LANDING_CTA_KEY,
  readStoredAbVariant,
  AB_PRICING_TIERS_KEY,
  ConfettiExplosion,
  ThankYouLicenseLinkNotFoundView,
} from "../ChatPage.jsx";
import { CheckCircleIcon } from "../Account.jsx";
import { AppDialog } from "../Dialog.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { PaddleThankYouCopyLicenseKeyButton } from "../components/common/PaddleThankYouCopyLicenseKeyButton.jsx";
import { Button } from "../components/ui/Button.jsx";
export function PurchaseConfirmation({ verifyLicenseKey, onActivated }) {
  let { i18n } = useLingui(),
    [isOpen, setIsOpen] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    [state, setState] = React.useState(null),
    [flag3, setFlag3] = React.useState(false),
    [flag4, setFlag4] = React.useState(false),
    [flag5, setFlag5] = React.useState(false),
    ref = React.useRef(false);
  React.useEffect(() => {
    ref.current = false;
    return () => {
      ref.current = true;
    };
  }, []);
  MountEffectHook(() => {
    let value = new URLSearchParams(window.location.search).get(
      "paddle_transaction_id",
    );
    if (value) {
      callback(value);
      setIsOpen(true);
    }
  }, []);
  let callback = async (value) => {
      setFlag3(true);
      setText("");
      setFlag2(false);
      try {
        let value2 = null;
        for (let index = 1; index <= 20; index++) {
          value2 = await fetch("/api/paddle-order-info", {
            body: JSON.stringify({
              paddleTransactionID: value,
            }),
            headers: {
              "Content-Type": "application/json",
            },
            method: "POST",
          });
          if (ref.current) return;
          let matches = 404 === value2.status,
            matches2 = 20 === index;
          if (!matches || matches2) break;
          await sleep(3e3);
          if (ref.current) return;
        }
        if (404 === value2.status) {
          setFlag2(true);
          setFlag3(false);
          return;
        }
        if (value2.status >= 400) {
          let data = await value2.json();
          setText(
            handleI18nMessage({
              i18n,
              message: data.userMessage,
            }) || i18n._(messageUuSE9q),
          );
          setFlag3(false);
          return;
        }
        if (!value2.ok) {
          setText(i18n._(messageUuSE9q));
          setFlag3(false);
          return;
        }
        let data2 = await value2.json();
        data2.licenseKey && (await callback2(data2.licenseKey));
        setState(data2);
      } catch (error) {
        setText(i18n._(messageUuSE9q));
        console.error(error);
      }
      setFlag3(false);
    },
    callback2 = async (licenseKey) => {
      if (await verifyLicenseKey(licenseKey)) {
        setFlag4(true);
        setFlag(true);
      } else
        setText(
          CoreI18n._({
            id: "lYgpBY",
          }),
        );
    };
  React.useEffect(() => {
    state &&
      trackVercelEvent("license-purchased", {
        [AB_LANDING_CTA_KEY]: readStoredAbVariant(AB_LANDING_CTA_KEY),
        [AB_PRICING_TIERS_KEY]: readStoredAbVariant(AB_PRICING_TIERS_KEY),
      });
  }, [state]);
  return (
    <AppDialog
      data-element-id="paddle-thank-you-dialog"
      wide={true}
      open={isOpen}
      setOpen={() => {}}
      showCloseButton={false}
    >
      <Text
        as="h2"
        scale="xl"
        weight="bold"
        layout="center"
        className="relative"
      >
        <Trans id="V5NyVB" />
      </Text>
      <div className="my-2">
        {flag2 ? null : (
          <div className="my-2 text-center">
            <Trans
              id="-PVlCU"
              components={{
                0: <b />,
                1: <b />,
              }}
            />
          </div>
        )}
        <Stack
          layout="row"
          align="center"
          justify="center"
          gap="2"
          textAlign="center"
        >
          {flag3 ? (
            <Stack
              role="status"
              aria-label={CoreI18n._({
                id: "yQE2r9",
              })}
              layout="row"
              align="center"
              justify="center"
              className="h-16"
            >
              <LoadingSpinner />
            </Stack>
          ) : state?.email ? (
            <Stack
              layout="column"
              align="center"
              justify="center"
              gap="2"
              fullWidth
              padding="2"
              className="bg-gray-200 rounded-md dark:bg-gray-700"
            >
              <div className="font-medium text-lg">{state?.email}</div>
            </Stack>
          ) : null}
        </Stack>
      </div>
      {flag4 ? (
        <div>
          {isOpen && flag && (
            <Stack
              layout="row"
              align="center"
              justify="center"
              position="relative"
              className="z-[9999]"
            >
              <ConfettiExplosion zIndex={9999} />
            </Stack>
          )}
          <Stack
            layout="row"
            align="center"
            justify="center"
            gap="2"
            className="my-4"
          >
            <CheckCircleIcon className="text-green-500 w-8 h-8" />
            <div className="text-lg font-semibold">
              <Trans id="PnL_Iu" />
            </div>
          </Stack>
          {flag5 && state?.licenseKey ? (
            <div className="my-4">
              <div className="my-2">
                <Trans
                  id="WW8EoW"
                  components={{
                    0: <b />,
                  }}
                />
              </div>
              <PaddleThankYouCopyLicenseKeyButton
                onClick={() => navigator.clipboard.writeText(state?.licenseKey)}
              >
                {state?.licenseKey}
              </PaddleThankYouCopyLicenseKeyButton>
            </div>
          ) : (
            <Stack textAlign="center">
              <button
                data-element-id="paddle-thank-you-view-license-key-button"
                onClick={() => setFlag5(true)}
                className="text-blue-500 hover:underline"
              >
                <Trans id="P9hq9D" />
              </button>
            </Stack>
          )}
          <div className="mt-4 text-center">
            <Button
              data-element-id="paddle-thank-you-continue-button"
              onClick={() => {
                setIsOpen(false);
                onActivated();
              }}
              type="submit"
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="sm"
              padding="md"
            >
              <span>→</span>
              <span>
                <Trans id="c3b0B0" />
              </span>
            </Button>
          </div>
        </div>
      ) : flag2 ? (
        <ThankYouLicenseLinkNotFoundView onClose={() => setIsOpen(false)} />
      ) : text ? (
        <div role="alert" className="text-center text-red-500">
          {text}
        </div>
      ) : flag3 || !state ? null : (
        <div>
          <div className="my-4">
            <div className="my-2">
              <Trans
                id="WW8EoW"
                components={{
                  0: <b />,
                }}
              />
            </div>
            <PaddleThankYouCopyLicenseKeyButton
              onClick={() => navigator.clipboard.writeText(state?.licenseKey)}
            >
              {state?.licenseKey}
            </PaddleThankYouCopyLicenseKeyButton>
          </div>
          <div className="mt-4 text-center">
            <Button
              data-element-id="paddle-thank-you-continue-button"
              onClick={() => {
                setIsOpen(false);
                onActivated();
              }}
              type="submit"
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="sm"
              padding="md"
            >
              <span>→</span>
              <span>
                <Trans id="xGVfLh" />
              </span>
            </Button>
          </div>
        </div>
      )}
    </AppDialog>
  );
}
