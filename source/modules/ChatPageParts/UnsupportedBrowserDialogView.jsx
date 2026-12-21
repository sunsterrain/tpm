import * as React from "react";
import { ServerHostConfigContextApi, StorageApi, DialogApi, Translation } from "../ChatPage.jsx";
export function UnsupportedBrowserDialogView() {
  let [e, t] = (0, React.useState)(false),
    s = (0, ServerHostConfigContextApi.H)(),
    a = s?.managed;
  return (0, React.useEffect)(() => {
    let e = true;
    return (async () => {
      let s = await (0, StorageApi.y)();
      e && !s && t(true);
    })(), () => {
      e = false;
    };
  }, []), <DialogApi.f data-element-id={"unsupported-browser-dialog"} open={e} setOpen={t} wide={true} showCloseButton={true}>
        {[<h2 className={"text-center text-xl font-bold flex items-center justify-center space-x-2"}>
            {<span>{<Translation.O id={"R5Gu8_"} />}</span>}
          </h2>, <div className={"my-2 text-sm"}>
            {<Translation.O id={"XsE9yb"} />}
          </div>, <ol className={"mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200 list-decimal list-inside"}>
            {[<li>
                {<Translation.O id={"qcA9Pi"} components={{
          0: <b />
        }} />}
              </li>, <li>{<Translation.O id={"ru9KKl"} />}</li>, <li>
                {a ? <Translation.O id={"TXFHfk"} /> : <Translation.O id={"b2RF6I"} />}
              </li>, <li>
                {a ? <Translation.O id={"HcUUHG"} /> : <Translation.O id={"jEEvA9"} components={{
          0: <a data-element-id={"unsupported-browser-support-email-link"} href={"mailto:support@typingmind.com"} className={"text-blue-600 hover:underline"} />
        }} />}
              </li>]}
          </ol>]}
      </DialogApi.f>;
}
