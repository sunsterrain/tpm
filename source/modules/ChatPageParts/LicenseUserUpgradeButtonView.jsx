import { GemIcon } from "../ChatPage.jsx";
import { AlertTriangleIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { CapitalizedText } from "../components/common/CapitalizedText.jsx";
import { Button } from "../components/ui/Button.jsx";
export function LicenseUserUpgradeButtonView({
  licensePayload,
  cloudTokenPayload,
  onUpgradeClick,
}) {
  return (
    <div>
      <Stack
        className="text-white/80"
        weight="semibold"
        layout="inline"
        align="center"
        justify="start"
        gap="2"
        wrapItems
      >
        <Stack layout="row" align="center" justify="start" gap="2">
          {licensePayload?.payload?.plan ? (
            <Stack truncate>
              <CapitalizedText>
                {licensePayload?.payload?.plan || "free"}
              </CapitalizedText>{" "}
              <Trans id="GdgCoi" />{" "}
            </Stack>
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
          <Stack
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "F9qZ24",
            })}
            textSize="xs"
            weight="semibold"
            className="bg-red-700"
            rounded="md"
            px="2"
            py="0.5"
            cursor="default"
            extraClassName="hover:bg-red-600 transition-colors"
            layout="row"
            align="center"
            justify="center"
            gap="1"
            truncate
          >
            <AlertTriangleIcon className="w-3 h-3 inline -ms-1" />
            <span>
              <Trans id="xFL27l" />
            </span>
          </Stack>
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
