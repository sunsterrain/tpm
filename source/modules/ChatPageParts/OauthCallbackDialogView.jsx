import * as NextRouter from "next/router";
import * as React from "react";
import { ModelResponseSection7, Locale, DialogApi, Translation } from "../ChatPage.jsx";
export function OauthCallbackDialogView() {
  let e = (0, NextRouter.useRouter)(),
    [t, s] = (0, React.useState)(false),
    [a, n] = (0, React.useState)(null),
    query = e.query;
  return (0, React.useEffect)(() => {
    if (query.state) try {
      let e = {
          ...query,
          timestamp: Date.now()
        },
        t = (0, ModelResponseSection7.Q)(query.state);
      localStorage.setItem(t, JSON.stringify(e)), s(true);
    } catch (error) {
      console.error("Failed to save OAuth callback params", error), n(Locale.f._({
        id: "3bFjpl"
      })), s(true);
    }
  }, [query]), <DialogApi.f data-element-id={"oauth-callback-dialog"} open={t} setOpen={() => {}} showCloseButton={false}>
        {<div className={"p-4 flex items-center justify-center flex-col gap-2"}>
            {[<div className={"text-center"}>
                {[a ? <div className={"text-xl font-semibold"}>
                      {<Translation.O id={"htuqBH"} />}
                    </div> : <div className={"text-xl font-semibold"}>
                      {<Translation.O id={"EswTGJ"} />}
                    </div>, <div className={"my-2"}>
                    {<Translation.O id={"acFGPW"} />}
                  </div>, <button data-element-id={"oauth-callback-close-button"} onClick={() => {
          window.close();
        }} className={"inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"}>
                    {<span>{<Translation.O id={"aRI3Om"} />}</span>}
                  </button>]}
              </div>, a ? <div className={"text-red-500"}>{a}</div> : null]}
          </div>}
      </DialogApi.f>;
}
