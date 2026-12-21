import { GemIcon } from "../ChatPage.jsx";
import { AlertTriangleIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function LicenseUserUpgradeButtonView({
  licensePayload,
  cloudTokenPayload,
  onUpgradeClick,
}) {
  return (
    <div>
      <Stack
        layout="inline"
        align="center"
        justify="start"
        gap="2"
        weight="semibold"
        className="text-white/80 flex-wrap"
      >
        <Stack layout="row" align="center" justify="start" gap="2">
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
                <Button
                  data-element-id="license-user-upgrade-button"
                  onClick={onUpgradeClick}
                  rounded="md"
                  weight="semibold"
                  layout="rowCenter"
                  gap="1"
                  transition="colors"
                  scale="xs"
                  padding="chip"
                  cursor="default"
                  className="bg-green-700 py-0.5 hover:bg-green-600"
                >
                  <GemIcon className="w-3.5 h-3.5 inline -ms-1" />
                  <span>
                    <Trans id="kwkhPe" />
                  </span>
                </Button>
              ) : (
                <GemIcon className="w-3.5 h-3.5 inline text-green-500 -ms-1" />
              )}
            </ReactJsxRuntime.Fragment>
          ) : null}
        </Stack>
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
      </Stack>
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
