import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import {
  sleep,
  pw,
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
export function PurchaseConfirmation({ verifyLicenseKey, onActivated }) {
  let { i18n } = useLingui(),
    [a, n] = React.useState(false),
    [i, r] = React.useState(false),
    [l, o] = React.useState(""),
    [d, c] = React.useState(false),
    [u, m] = React.useState(null),
    [x, p] = React.useState(false),
    [b, j] = React.useState(false),
    [v, w] = React.useState(false),
    y = React.useRef(false);
  React.useEffect(() => {
    y.current = false;
    return () => {
      y.current = true;
    };
  }, []);
  MountEffectHook(() => {
    let e = new URLSearchParams(window.location.search).get(
      "paddle_transaction_id",
    );
    if (e) {
      k(e);
      n(true);
    }
  }, []);
  let k = async (e) => {
      p(true);
      o("");
      c(false);
      try {
        let t = null;
        for (let s = 1; s <= 20; s++) {
          t = await fetch("/api/paddle-order-info", {
            body: JSON.stringify({
              paddleTransactionID: e,
            }),
            headers: {
              "Content-Type": "application/json",
            },
            method: "POST",
          });
          if (y.current) return;
          let a = 404 === t.status,
            n = 20 === s;
          if (!a || n) break;
          await sleep(3e3);
          if (y.current) return;
        }
        if (404 === t.status) {
          c(true);
          p(false);
          return;
        }
        if (t.status >= 400) {
          let e = await t.json();
          o(
            handleI18nMessage({
              i18n,
              message: e.userMessage,
            }) || i18n._(pw),
          );
          p(false);
          return;
        }
        if (!t.ok) {
          o(i18n._(pw));
          p(false);
          return;
        }
        let a = await t.json();
        a.licenseKey && (await N(a.licenseKey));
        m(a);
      } catch (error) {
        o(i18n._(pw));
        console.error(error);
      }
      p(false);
    },
    N = async (t) => {
      if (await verifyLicenseKey(t)) {
        j(true);
        r(true);
      } else
        o(
          CoreI18n._({
            id: "lYgpBY",
          }),
        );
    };
  React.useEffect(() => {
    u &&
      trackVercelEvent("license-purchased", {
        [AB_LANDING_CTA_KEY]: readStoredAbVariant(AB_LANDING_CTA_KEY),
        [AB_PRICING_TIERS_KEY]: readStoredAbVariant(AB_PRICING_TIERS_KEY),
      });
  }, [u]);
  return (
    <AppDialog
      data-element-id="paddle-thank-you-dialog"
      wide={true}
      open={a}
      setOpen={() => {}}
      showCloseButton={false}
    >
      <h2 className="text-center text-xl font-bold relative">
        <Trans id="V5NyVB" />
      </h2>
      <div className="my-2">
        {d ? null : (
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
        <div className="text-center flex items-center justify-center gap-2">
          {x ? (
            <div
              role="status"
              aria-label={CoreI18n._({
                id: "yQE2r9",
              })}
              className="flex items-center justify-center h-16"
            >
              <LoadingSpinner />
            </div>
          ) : u?.email ? (
            <div className="p-2 flex items-center justify-center flex-col gap-2 bg-gray-200 w-full rounded-md dark:bg-gray-700">
              <div className="font-medium text-lg">{u?.email}</div>
            </div>
          ) : null}
        </div>
      </div>
      {b ? (
        <div>
          {a && i && (
            <div className="flex items-center justify-center z-[9999] relative">
              <ConfettiExplosion zIndex={9999} />
            </div>
          )}
          <div className="flex items-center justify-center gap-2 my-4">
            <CheckCircleIcon className="text-green-500 w-8 h-8" />
            <div className="text-lg font-semibold">
              <Trans id="PnL_Iu" />
            </div>
          </div>
          {v && u?.licenseKey ? (
            <div className="my-4">
              <div className="my-2">
                <Trans
                  id="WW8EoW"
                  components={{
                    0: <b />,
                  }}
                />
              </div>
              <div
                data-element-id="paddle-thank-you-copy-license-key-button"
                className="text-center text-lg font-bold bg-gray-100 p-2 rounded-md dark:bg-gray-700"
                onClick={() => navigator.clipboard.writeText(u?.licenseKey)}
              >
                {u?.licenseKey}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <button
                data-element-id="paddle-thank-you-view-license-key-button"
                onClick={() => w(true)}
                className="text-blue-500 hover:underline"
              >
                <Trans id="P9hq9D" />
              </button>
            </div>
          )}
          <div className="mt-4 text-center">
            <button
              data-element-id="paddle-thank-you-continue-button"
              onClick={() => {
                n(false);
                onActivated();
              }}
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
            >
              <span>→</span>
              <span>
                <Trans id="c3b0B0" />
              </span>
            </button>
          </div>
        </div>
      ) : d ? (
        <ThankYouLicenseLinkNotFoundView onClose={() => n(false)} />
      ) : l ? (
        <div role="alert" className="text-center text-red-500">
          {l}
        </div>
      ) : x || !u ? null : (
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
            <div
              data-element-id="paddle-thank-you-copy-license-key-button"
              className="text-center text-lg font-bold bg-gray-100 p-2 rounded-md dark:bg-gray-700"
              onClick={() => navigator.clipboard.writeText(u?.licenseKey)}
            >
              {u?.licenseKey}
            </div>
          </div>
          <div className="mt-4 text-center">
            <button
              data-element-id="paddle-thank-you-continue-button"
              onClick={() => {
                n(false);
                onActivated();
              }}
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
            >
              <span>→</span>
              <span>
                <Trans id="xGVfLh" />
              </span>
            </button>
          </div>
        </div>
      )}
    </AppDialog>
  );
}
