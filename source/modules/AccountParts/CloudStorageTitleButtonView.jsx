import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { CloudFilledIcon } from "../icons/CloudFilledIcon.jsx";
import { ef, ep, resolveI18nLocale, eh, RocketIcon } from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin, joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
export function CloudStorageTitleButtonView({ showExpandControl = true }) {
  let { i18n } = useLingui(),
    [i, r] = React.useState("YEARLY"),
    [n, d] = React.useState(false),
    [o, c] = React.useState(""),
    [x, m] = React.useState(false),
    [h, f] = React.useState(!showExpandControl),
    [p, b] = React.useState(true),
    g = async () => {
      d(true);
      c("");
      try {
        let e = await fetch(
          resolveApiOrigin() + "/api/cloud/storage/buy-more",
          {
            body: JSON.stringify({
              storage: i,
              redirect: window.location.href,
              usePaddle: p,
            }),
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (e.status >= 400) {
          let t = await e.json();
          c(
            ((e) => {
              if (e?.errorCode === "stripe_subscription_renewing")
                return i18n._(ef);
              if (e?.errorCode === "stripe_subscription_ending") {
                let t = e.stripeSubscriptionEndsAt
                  ? new Date(e.stripeSubscriptionEndsAt)
                  : null;
                if (!t || Number.isNaN(t.getTime())) return i18n._(ep);
                let s = t.toLocaleDateString(resolveI18nLocale(i18n), {
                  dateStyle: "long",
                });
                return i18n._({
                  id: "KgVhl3",
                  values: {
                    stripeEndDate: s,
                  },
                });
              }
              return (
                handleI18nMessage({
                  i18n,
                  message: e?.userMessage,
                }) || i18n._(eh)
              );
            })(t),
          );
          d(false);
          return;
        }
        if (!e.ok) {
          c(i18n._(eh));
          d(false);
          return;
        }
        let t = await e.json();
        if (!t || !t.url) {
          c(i18n._(eh));
          d(false);
          return;
        }
        window.location.href = t.url;
      } catch (error) {
        c(i18n._(eh));
        console.error(error);
      }
      d(false);
    },
    j = (
      <div
        className={joinClassNames(
          "flex flex-col gap-5",
          showExpandControl ? "mx-4 pb-4" : "",
        )}
      >
        <div className="text-white p-4 bg-gradient-to-br from-blue-700 to-blue-600 h-full relative flex items-center justify-between flex-col gap-4 rounded-2xl">
          <p
            data-element-id="cloud-storage-title-button"
            onClick={() => {
              window.__DEBUG_COUNTER = (window.__DEBUG_COUNTER || 0) + 1;
              window.__DEBUG_COUNTER >= 5 && b(false);
            }}
            className="antialiased text-xl font-semibold tracking-tight flex items-center justify-start gap-2"
          >
            <CloudFilledIcon className="w-8 h-8" />
            <span>TypingMind Cloud</span>
          </p>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-start gap-2">
              <CheckCircleFilledIcon className="text-green-400 flex-shrink-0" />
              <span>
                <Trans id="2UeFj9" />
              </span>
            </div>
            <div className="flex items-center justify-start gap-2">
              <CheckCircleFilledIcon className="text-green-400 flex-shrink-0" />
              <span>
                <Trans id="RQg3Qq" />
              </span>
            </div>
            <div className="flex items-center justify-start gap-2">
              <CheckCircleFilledIcon className="text-green-400 flex-shrink-0" />
              <span>
                <Trans id="bbwmyn" />
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              label: "YEARLY",
              description: CoreI18n._({
                id: "iLa0Nl",
              }),
              price: CoreI18n._({
                id: "qUKrre",
              }),
              features: [
                {
                  name: CoreI18n._({
                    id: "Cr26Zp",
                  }),
                },
                {
                  name: CoreI18n._({
                    id: "Ez9A2E",
                  }),
                  isHighlighted: true,
                },
              ],
              isRecommended: true,
            },
            {
              label: "MONTHLY",
              description: CoreI18n._({
                id: "h_HI8S",
              }),
              price: CoreI18n._({
                id: "kuoc68",
              }),
              features: [
                {
                  name: CoreI18n._({
                    id: "Cr26Zp",
                  }),
                },
                {
                  name: CoreI18n._({
                    id: "pyukhY",
                  }),
                },
              ],
            },
            {
              more: true,
              label: "5GB_YEARLY",
              description: CoreI18n._({
                id: "7OMvGl",
              }),
              price: CoreI18n._({
                id: "xIwSdo",
              }),
              features: [
                {
                  name: CoreI18n._({
                    id: "u2SC_8",
                  }),
                },
                {
                  name: CoreI18n._({
                    id: "2i9lFb",
                  }),
                  isHighlighted: true,
                },
              ],
            },
            {
              more: true,
              label: "5GB_MONTHLY",
              description: CoreI18n._({
                id: "XQkyui",
              }),
              price: CoreI18n._({
                id: "RrmClc",
              }),
              features: [
                {
                  name: CoreI18n._({
                    id: "u2SC_8",
                  }),
                },
                {
                  name: CoreI18n._({
                    id: "pyukhY",
                  }),
                },
              ],
            },
          ]
            .filter((e) => !!x || !e.more)
            .map((e) => (
              <label
                data-element-id="cloud-storage-plan-item"
                data-element-key={e.label}
                className={joinClassNames(
                  "relative flex flex-col gap-4 p-4 rounded-xl border",
                  e.label === i
                    ? "border-blue-600 ring-1 ring-blue-600"
                    : "border-slate-200 dark:border-white/10",
                  e?.isRecommended
                    ? "bg-blue-50 dark:bg-blue-500/20"
                    : "bg-white dark:bg-white/10",
                )}
                aria-selected={e.label === i}
                key={e.label}
              >
                {e?.isRecommended ? (
                  <span className="bg-blue-600 text-white px-2 py-0.5 rounded-md absolute -translate-x-1/2 left-1/2 -top-2.5 text-xs font-medium">
                    <Trans id="WEYdDv" />
                  </span>
                ) : null}
                <span
                  className={joinClassNames(
                    "flex items-center justify-center absolute top-4 start-4 w-5 h-5 rounded-full ring-1 ring-inset",
                    e.label === i
                      ? "bg-blue-600 ring-blue-700 dark:bg-blue-400 dark:ring-blue-500"
                      : "bg-white ring-slate-400",
                  )}
                >
                  {e.label === i ? (
                    <CheckIcon className="w-4 h-4 text-white inline align-middle" />
                  ) : null}
                </span>
                <input
                  data-element-id="cloud-storage-plan-checkbox"
                  type="radio"
                  name="cloudStorage"
                  checked={e.label === i}
                  value={e.label}
                  onChange={(e) => {
                    r(e.target.value);
                  }}
                  className="absolute top-0 start-0 w-full h-full opacity-0"
                />
                <span className="ms-7 flex items-center justify-between gap-2">
                  <span className="font-semibold">{e.description}</span>
                  <span className="ms-auto text-slate-600 dark:text-slate-400">
                    {e.price}
                  </span>
                </span>
                <span className="flex flex-col gap-2">
                  {e.features.map((e) => (
                    <span className="flex items-center gap-2" key={e.name}>
                      <CheckIcon className="dark:text-green-400 w-4 h-4 text-green-600 inline align-middle" />
                      <span
                        className={joinClassNames(
                          e.isHighlighted
                            ? "text-green-600 dark:text-green-400"
                            : "text-slate-900 dark:text-white",
                        )}
                      >
                        {e.name}
                      </span>
                    </span>
                  ))}
                </span>
              </label>
            ))}
        </div>
        <div className="flex flex-row items-center justify-between gap-2">
          {x ? null : (
            <button
              data-element-id="cloud-storage-show-more-button"
              onClick={() => m(true)}
              className="w-fit flex items-center gap-1 justify-center text-blue-600 dark:text-blue-400 hover:underline"
            >
              <Trans id="i5gfd6" />
            </button>
          )}
          <button
            data-element-id="cloud-storage-buy-button"
            type="button"
            className="ms-auto gap-2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-blue-600/80 active:bg-blue-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-blue-600 text-white justify-center items-center inline-flex focus-visible:outline-blue-600 focus-visible:outline-offset-2 overflow-hidden relative"
            onClick={g}
            disabled={n}
          >
            {n ? <LoadingSpinner /> : <RocketIcon className="w-4 h-4" />}
            <span>
              <Trans id="IURrEe" />
            </span>
          </button>
        </div>
        {o ? (
          <div
            role="alert"
            className="text-sm text-red-600 dark:text-red-400 text-center text-balance"
          >
            {o}
          </div>
        ) : null}
        <div className="text-start text-xs text-slate-500 dark:text-slate-300">
          <Trans
            id="vVFBZQ"
            components={{
              0: (
                <a
                  data-element-id="cloud-storage-privacy-link"
                  target="_blank"
                  href="/privacy#typingmind-cloud"
                />
              ),
              1: <u />,
              2: (
                <a
                  data-element-id="cloud-storage-terms-link"
                  target="_blank"
                  href="/terms#typingmind-cloud"
                />
              ),
              3: <u />,
            }}
          />
        </div>
      </div>
    );
  return showExpandControl ? (
    <details
      id="buy-more-cloud-storage"
      open={h}
      onToggle={(e) => f(e.target.open)}
      className="no-marker group scroll-mt-20 gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl w-full"
    >
      <summary className="cursor-pointer -mb-4 px-4 py-4 flex flex-row items-center justify-between gap-2">
        <span className="leading-none text-base font-medium">
          <Trans id="ZuDIxL" />
        </span>
        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
      </summary>
      {j}
    </details>
  ) : (
    j
  );
}
