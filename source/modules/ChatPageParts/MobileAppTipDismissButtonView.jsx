import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import { useInstallMobileTipDismissed, ServerHostConfigContextApi, MountEffectHookApi, ChatUtilitiesApi, AccountSection1, HeadlessuiReact5, Translation, CloseIconApi, Locale, CopyContentButtonApi } from "../ChatPage.jsx";
export function MobileAppTipDismissButtonView({
  requestShowTip
}) {
  let [show, setShow] = (0, React.useState)(false),
    [installMobileTipDismissed, setInstallMobileTipDismissed] = useInstallMobileTipDismissed(false),
    i = (0, ServerHostConfigContextApi.H)(),
    r = i.managed && !i.allowUserAPIKey;
  (0, MountEffectHook)(() => {
    l();
  });
  let l = async () => {
    installMobileTipDismissed || r || (await (0, ChatUtilitiesApi.mt)()) < 2 || (0, ChatUtilitiesApi.isWideViewport)() && setTimeout(() => {
      requestShowTip("TIP_INSTALL_MOBILE_APP") && ((0, AccountSection1.f)("tip_install_mobile_app_shown"), setShow(true));
    }, 15e3);
  };
  return installMobileTipDismissed || r ? null : <HeadlessuiReact5.I show={show}>
      {<div className={(0, ChatUtilitiesApi.joinClassNames)("transition duration-300", "fixed bottom-10 end-10 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-[100] max-w-md", "data-[closed]:opacity-0", "data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]", "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]")}>
          {<div className={""}>
              {[<div className={"flex items-center justify-between mb-2"}>
                  {[<div className={"font-semibold text-gray-800"}>
                      {<Translation.O id={"eWFzVe"} />}
                    </div>, <button data-element-id={"mobile-app-tip-dismiss-button"} onClick={() => {
            setShow(false), (0, AccountSection1.f)("tip_install_mobile_app_dismissed"), setTimeout(() => {
              setInstallMobileTipDismissed(true);
            }, 1e3);
          }}>
                      {<CloseIcon className={"w-5 h-5 text-gray-500 hover:text-gray-700"} />}
                    </button>]}
                </div>, <div className={"flex items-center justify-center gap-2 w-full"}>
                  {[<img src={"/assets/mobile-qr.webp"} alt={Locale.f._({
            id: "toutGW"
          })} className={"w-24 h-24 mx-auto shrink-0"} />, <div className={"space-y-2"}>
                      {[<div className={"text-sm text-gray-800"}>
                          {<Translation.O id={"VIBRY9"} />}
                        </div>, <div className={"bg-gray-100 rounded-lg px-4 py-2 flex items-center justify-between gap-2 text-gray-800"}>
                          {[<span>{"typingmind.com/mobile"}</span>, <CopyContentButton content={"https://www.typingmind.com/mobile"} />]}
                        </div>]}
                    </div>]}
                </div>]}
            </div>}
        </div>}
    </HeadlessuiReact5.I>;
}
