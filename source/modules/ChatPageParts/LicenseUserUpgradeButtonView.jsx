import { Translation, WidthHeightView23, Locale, ReactIconsThreeGlyphPackApi } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function LicenseUserUpgradeButtonView({
  licensePayload,
  cloudTokenPayload,
  onUpgradeClick
}) {
  return <div>
      {[<div className={"text-white/80 font-semibold inline-flex items-center justify-start gap-2 flex-wrap"}>
          {[<div className={"flex items-center justify-start gap-2"}>
              {[licensePayload?.payload?.plan ? <div className={"truncate"}>
                    {[<span className={"capitalize"}>
                        {licensePayload?.payload?.plan || "free"}
                      </span>, " ", <Translation.O id={"GdgCoi"} />, " "]}
                  </div> : <div>{<Translation.O id={"O1wAlQ"} />}</div>, licensePayload?.payload?.plan ? <ReactJsxRuntime.Fragment>
                    {licensePayload?.payload?.plan !== "premium" ? <button data-element-id={"license-user-upgrade-button"} onClick={onUpgradeClick} className={"text-xs font-semibold bg-green-700 rounded-md px-2 py-0.5 cursor-default hover:bg-green-600 transition-colors flex items-center justify-center gap-1"}>
                        {[<WidthHeightView23 className={"w-3.5 h-3.5 inline -ms-1"} />, <span>{<Translation.O id={"kwkhPe"} />}</span>]}
                      </button> : <WidthHeightView23 className={"w-3.5 h-3.5 inline text-green-500 -ms-1"} />}
                  </ReactJsxRuntime.Fragment> : null]}
            </div>, cloudTokenPayload?.user ? null : <div data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
        id: "F9qZ24"
      })} className={"text-xs font-semibold bg-red-700 rounded-md px-2 py-0.5 cursor-default hover:bg-red-600 transition-colors flex items-center justify-center gap-1 truncate"}>
                {[<ReactIconsThreeGlyphPackApi.W className={"w-3 h-3 inline -ms-1"} />, <span>{<Translation.O id={"xFL27l"} />}</span>]}
              </div>]}
        </div>, cloudTokenPayload?.user ? <div className={"text-white/50 text-xs break-all"}>
            {cloudTokenPayload?.user?.email}
          </div> : <div className={"text-white/50 text-xs"}>
            {<Translation.O id={"rpu3w-"} />}
          </div>]}
    </div>;
}
