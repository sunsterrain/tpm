import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { Translation, MountEffectHookApi, py, ApiErrorTranslationsApi, pw, Locale, AccountSection1, tf, tb, tg, DialogApi, LoadingSpinnerApi, ConfettiExplosion, AccountSection4, ThankYouLicenseLinkNotFoundView } from "../ChatPage.jsx";
import * as React from "react";
export function PurchaseConfirmation({
  verifyLicenseKey,
  onActivated
}) {
  let {
      i18n
    } = (0, Translation.z)(),
    [a, n] = (0, React.useState)(false),
    [i, r] = (0, React.useState)(false),
    [l, o] = (0, React.useState)(""),
    [d, c] = (0, React.useState)(false),
    [u, m] = (0, React.useState)(null),
    [x, p] = (0, React.useState)(false),
    [b, j] = (0, React.useState)(false),
    [v, w] = (0, React.useState)(false),
    y = (0, React.useRef)(false);
  (0, React.useEffect)(() => (y.current = false, () => {
    y.current = true;
  }), []), (0, MountEffectHook)(() => {
    let e = new URLSearchParams(window.location.search).get("paddle_transaction_id");
    e && (k(e), n(true));
  }, []);
  let k = async e => {
      p(true), o(""), c(false);
      try {
        let t = null;
        for (let s = 1; s <= 20; s++) {
          if (t = await fetch("/api/paddle-order-info", {
            body: JSON.stringify({
              paddleTransactionID: e
            }),
            headers: {
              "Content-Type": "application/json"
            },
            method: "POST"
          }), y.current) return;
          let a = 404 === t.status,
            n = 20 === s;
          if (!a || n) break;
          if (await py(3e3), y.current) return;
        }
        if (404 === t.status) {
          c(true), p(false);
          return;
        }
        if (t.status >= 400) {
          let e = await t.json();
          o((0, ApiErrorTranslationsApi.f)({
            i18n,
            message: e.userMessage
          }) || i18n._(pw)), p(false);
          return;
        }
        if (!t.ok) {
          o(i18n._(pw)), p(false);
          return;
        }
        let a = await t.json();
        a.licenseKey && (await N(a.licenseKey)), m(a);
      } catch (error) {
        o(i18n._(pw)), console.error(error);
      }
      p(false);
    },
    N = async t => {
      (await verifyLicenseKey(t)) ? (j(true), r(true)) : o(Locale.f._({
        id: "lYgpBY"
      }));
    };
  return (0, React.useEffect)(() => {
    u && (0, AccountSection1.f)("license-purchased", {
      [tf]: tb(tf),
      [tg]: tb(tg)
    });
  }, [u]), <DialogApi.f data-element-id={"paddle-thank-you-dialog"} wide={true} open={a} setOpen={() => {}} showCloseButton={false}>
        {[<h2 className={"text-center text-xl font-bold relative"}>
            {<Translation.O id={"V5NyVB"} />}
          </h2>, <div className={"my-2"}>
            {[d ? null : <div className={"my-2 text-center"}>
                  {<Translation.O id={"-PVlCU"} components={{
          0: <b />,
          1: <b />
        }} />}
                </div>, <div className={"text-center flex items-center justify-center gap-2"}>
                {x ? <div role={"status"} aria-label={Locale.f._({
          id: "yQE2r9"
        })} className={"flex items-center justify-center h-16"}>
                    {<LoadingSpinner />}
                  </div> : u?.email ? <div className={"p-2 flex items-center justify-center flex-col gap-2 bg-gray-200 w-full rounded-md dark:bg-gray-700"}>
                    {<div className={"font-medium text-lg"}>{u?.email}</div>}
                  </div> : null}
              </div>]}
          </div>, b ? <div>
              {[a && i && <div className={"flex items-center justify-center z-[9999] relative"}>
                    {<ConfettiExplosion zIndex={9999} />}
                  </div>, <div className={"flex items-center justify-center gap-2 my-4"}>
                  {[<AccountSection4.e className={"text-green-500 w-8 h-8"} />, <div className={"text-lg font-semibold"}>
                      {<Translation.O id={"PnL_Iu"} />}
                    </div>]}
                </div>, v && u?.licenseKey ? <div className={"my-4"}>
                    {[<div className={"my-2"}>
                        {<Translation.O id={"WW8EoW"} components={{
            0: <b />
          }} />}
                      </div>, <div data-element-id={"paddle-thank-you-copy-license-key-button"} className={"text-center text-lg font-bold bg-gray-100 p-2 rounded-md dark:bg-gray-700"} onClick={() => navigator.clipboard.writeText(u?.licenseKey)}>
                        {u?.licenseKey}
                      </div>]}
                  </div> : <div className={"text-center"}>
                    {<button data-element-id={"paddle-thank-you-view-license-key-button"} onClick={() => w(true)} className={"text-blue-500 hover:underline"}>
                        {<Translation.O id={"P9hq9D"} />}
                      </button>}
                  </div>, <div className={"mt-4 text-center"}>
                  {<button data-element-id={"paddle-thank-you-continue-button"} onClick={() => {
          n(false), onActivated();
        }} type={"submit"} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"}>
                      {[<span>{"→"}</span>, <span>{<Translation.O id={"c3b0B0"} />}</span>]}
                    </button>}
                </div>]}
            </div> : d ? <ThankYouLicenseLinkNotFoundView onClose={() => n(false)} /> : l ? <div role={"alert"} className={"text-center text-red-500"}>
              {l}
            </div> : x || !u ? null : <div>
              {[<div className={"my-4"}>
                  {[<div className={"my-2"}>
                      {<Translation.O id={"WW8EoW"} components={{
            0: <b />
          }} />}
                    </div>, <div data-element-id={"paddle-thank-you-copy-license-key-button"} className={"text-center text-lg font-bold bg-gray-100 p-2 rounded-md dark:bg-gray-700"} onClick={() => navigator.clipboard.writeText(u?.licenseKey)}>
                      {u?.licenseKey}
                    </div>]}
                </div>, <div className={"mt-4 text-center"}>
                  {<button data-element-id={"paddle-thank-you-continue-button"} onClick={() => {
          n(false), onActivated();
        }} type={"submit"} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"}>
                      {[<span>{"→"}</span>, <span>{<Translation.O id={"xGVfLh"} />}</span>]}
                    </button>}
                </div>]}
            </div>]}
      </DialogApi.f>;
}
