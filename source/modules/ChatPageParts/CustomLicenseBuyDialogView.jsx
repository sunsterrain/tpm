import * as React from "react";
import { useLicenseKey3, ChatRuntimeContextApi, DialogApi, Translation, ChatUtilitiesApi } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function CustomLicenseBuyDialogView({
  open,
  licensePayload,
  setOpen,
  setOpenLicenseKey
}) {
  let [n, i] = (0, React.useState)(false),
    [licenseKey3, setLicenseKey3] = useLicenseKey3(""),
    o = (0, ChatRuntimeContextApi.s)();
  (0, React.useEffect)(() => {
    open && i(false);
  }, [open]);
  let d = () => {
    setOpen(false), setTimeout(() => {
      setOpenLicenseKey(true);
    }, 500);
  };
  return <DialogApi.f data-element-id={"custom-license-buy-dialog"} max={true} open={open} setOpen={setOpen} showCloseButton={false} customZ={"z-[110]"}>
      {licenseKey3 && d && !n ? <div className={"my-2 text-center"}>
          {[<div className={"text-sm text-center my-2"}>
              {[<div className={"text-green-500 font-bold"}>
                  {<Translation.O id={"nAl9s9"} />}
                </div>, <div className={"text-gray-500"}>
                  {[<Translation.O id={"WQv9_K"} values={{
            0: licenseKey3.slice(-4)
          }} components={{
            0: <code />
          }} />, <button data-element-id={"custom-license-buy-change-key-button"} onClick={d} className={"text-blue-500 hover:underline inline-block"}>
                      {["(", <Translation.O id={"07FUrc"} />, ")"]}
                    </button>]}
                </div>, licensePayload ? <div>
                    {<div>
                        {<Translation.O id={"2LLYJB"} values={{
              0: (0, ChatUtilitiesApi.O7)(licensePayload?.payload?.plan || "?")
            }} components={{
              0: <b className={"text-green-500"} />
            }} />}
                      </div>}
                  </div> : null]}
            </div>, <div className={"my-2 text-center"}>
              {<button data-element-id={"custom-license-buy-another-button"} onClick={() => i(true)} className={"inline-flex items-center px-3 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:bg-green-500 transition-all group"}>
                  {[<span className={"group-hover:scale-125 transition-all me-2"}>
                      {"→"}
                    </span>, " ", <Translation.O id={"lAkf2Q"} />]}
                </button>}
            </div>]}
        </div> : <ReactJsxRuntime.Fragment>
          {o.serverHostConfig?.customPricingEmbedURL ? <iframe src={o.serverHostConfig?.customPricingEmbedURL} style={{
        height: 600
      }} className={"w-full"} /> : <div>{<Translation.O id={"XrMrNE"} />}</div>}
        </ReactJsxRuntime.Fragment>}
    </DialogApi.f>;
}
