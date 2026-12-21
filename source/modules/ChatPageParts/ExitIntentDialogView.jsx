import * as React from "react";
import { ReactHotToast, ApiErrorTranslationsApi, Locale, DialogApi, Translation } from "../ChatPage.jsx";
import { OnVerifyRefreshKeyView } from "./OnVerifyRefreshKeyView.jsx";
export function ExitIntentDialogView({
  open,
  setOpen
}) {
  let [s, a] = (0, React.useState)(""),
    [n, i] = (0, React.useState)(false),
    [r, l] = (0, React.useState)(""),
    [refreshKey, setRefreshKey] = (0, React.useState)(0),
    [c, u] = (0, React.useState)(false),
    m = async e => {
      if (e.preventDefault(), !n && r) try {
        i(true);
        let e = await fetch("/api/subsystems/subscribe-newsletter", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: s,
            cfToken: r
          })
        });
        if (!e.ok) {
          i(false);
          let t = await e.json();
          ReactHotToast.U.error((0, ApiErrorTranslationsApi.f)({
            i18n: Locale.f,
            message: t.userMessage
          }) || Locale.f._({
            id: "kXRNtI"
          }), {
            duration: 5e3
          });
          return;
        }
        i(false), a(""), setOpen(false), ReactHotToast.U.success(Locale.f._({
          id: "hIaynT"
        }), {
          duration: 5e3
        });
      } catch (error) {
        console.error("Error subscribing to newsletter:", error), i(false), ReactHotToast.U.error(Locale.f._({
          id: "kXRNtI"
        }), {
          duration: 5e3
        });
      } finally {
        l(""), setRefreshKey(e => e + 1);
      }
    };
  return <DialogApi.f data-element-id={"exit-intent-dialog"} open={open} setOpen={setOpen} showCloseButton={false}>
      {[<div className={"text-6xl text-center my-4 animate-wave"}>{"🎁"}</div>, <h2 className={"text-xl font-bold text-center"}>
          {<Translation.O id={"iEXwEU"} components={{
        0: <span className={"text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-600 font-extrabold"} />
      }} />}
        </h2>, <div className={"my-4 text-center text-sm"}>
          {<Translation.O id={"pODLm6"} components={{
        0: <b />
      }} />}
        </div>, <form data-element-id={"exit-intent-newsletter-form"} onSubmit={m}>
          {[<div>
              {<input data-element-id={"exit-intent-email-input"} className={"w-full px-4 py-2 mt-4 text-base font-semibold text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 text-gray-900"} placeholder={Locale.f._({
          id: "C3nD_1"
        })} type={"email"} name={"email"} id={"email"} value={s} onChange={e => a(e.target.value)} onFocus={() => u(true)} required={true} />}
            </div>, <button data-element-id={"exit-intent-subscribe-button"} className={"w-full px-4 py-2 mt-4 text-base font-semibold text-center text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"} type={"submit"} disabled={n || c && !r}>
              {n ? <Translation.O id={"GDNcGc"} /> : <Translation.O id={"qmm0gd"} />}
            </button>, open && c ? <div className={"mt-4"}>
                {<OnVerifyRefreshKeyView onVerify={l} refreshKey={refreshKey} />}
              </div> : null]}
        </form>, <div className={"text-xs text-center my-2 text-gray-500"}>
          {<Translation.O id={"qKRCLC"} components={{
        0: <b />,
        1: <br />
      }} />}
        </div>]}
    </DialogApi.f>;
}
