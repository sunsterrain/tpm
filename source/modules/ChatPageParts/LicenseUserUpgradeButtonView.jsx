import { GemIcon } from "../ChatPage.jsx";
import { AlertTriangleIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function LicenseUserUpgradeButtonView({
  licensePayload,
  cloudTokenPayload,
  onUpgradeClick,
}) {
  return (
    <div>
      <div className="text-white/80 font-semibold inline-flex items-center justify-start gap-2 flex-wrap">
        <div className="flex items-center justify-start gap-2">
          {licensePayload?.payload?.plan ? (
            <div className="truncate">
              <span className="capitalize">
                {licensePayload?.payload?.plan || "free"}
              </span>{" "}
              <Trans id="GdgCoi" />{" "}
            </div>
          ) : (
            <div>
              <Trans id="O1wAlQ" />
            </div>
          )}
          {licensePayload?.payload?.plan ? (
            <ReactJsxRuntime.Fragment>
              {licensePayload?.payload?.plan !== "premium" ? (
                <button
                  data-element-id="license-user-upgrade-button"
                  onClick={onUpgradeClick}
                  className="text-xs font-semibold bg-green-700 rounded-md px-2 py-0.5 cursor-default hover:bg-green-600 transition-colors flex items-center justify-center gap-1"
                >
                  <GemIcon className="w-3.5 h-3.5 inline -ms-1" />
                  <span>
                    <Trans id="kwkhPe" />
                  </span>
                </button>
              ) : (
                <GemIcon className="w-3.5 h-3.5 inline text-green-500 -ms-1" />
              )}
            </ReactJsxRuntime.Fragment>
          ) : null}
        </div>
        {cloudTokenPayload?.user ? null : (
          <div
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "F9qZ24",
            })}
            className="text-xs font-semibold bg-red-700 rounded-md px-2 py-0.5 cursor-default hover:bg-red-600 transition-colors flex items-center justify-center gap-1 truncate"
          >
            <AlertTriangleIcon className="w-3 h-3 inline -ms-1" />
            <span>
              <Trans id="xFL27l" />
            </span>
          </div>
        )}
      </div>
      {cloudTokenPayload?.user ? (
        <div className="text-white/50 text-xs break-all">
          {cloudTokenPayload?.user?.email}
        </div>
      ) : (
        <div className="text-white/50 text-xs">
          <Trans id="rpu3w-" />
        </div>
      )}
    </div>
  );
}
