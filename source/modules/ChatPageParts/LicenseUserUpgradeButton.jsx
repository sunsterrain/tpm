import { GemIcon } from "../ChatPage.jsx";
import { AlertTriangleIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { CapitalizedText } from "../components/common/CapitalizedText.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
export function LicenseUserUpgradeButton({
  licensePayload,
  cloudTokenPayload,
  onUpgradeClick,
}) {
  return (
    <div>
      <Stack
        tone="whiteSoft"
        weight="semibold"
        layout="inline"
        align="center"
        justify="start"
        gap="2"
        wrapItems
      >
        <Row justify="start" gap="2">
          {licensePayload?.payload?.plan ? (
            <Stack truncate>
              <CapitalizedText>
                {licensePayload?.payload?.plan || "free"}
              </CapitalizedText>{" "}
              <Trans id="GdgCoi" /* Plan */ />{" "}
            </Stack>
          ) : (
            <div>
              <Trans id="O1wAlQ" /* Guest */ />
            </div>
          )}
          {licensePayload?.payload?.plan ? (
            <>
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
                    <Trans id="kwkhPe" /* Upgrade */ />
                  </span>
                </Button>
              ) : (
                <GemIcon className="w-3.5 h-3.5 inline text-green-500 -ms-1" />
              )}
            </>
          ) : null}
        </Row>
        {cloudTokenPayload?.user ? null : (
          <CenteredRow
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "F9qZ24" /* Your data is stored locally on this device and not synced to the cloud. You will lose all... */,
            })}
            textSize="xs"
            weight="semibold"
            className="bg-red-700"
            rounded="md"
            px="2"
            py="0.5"
            cursor="default"
            extraClassName="hover:bg-red-600 transition-colors"
            gap="1"
            truncate
          >
            <AlertTriangleIcon className="w-3 h-3 inline -ms-1" />
            <span>
              <Trans id="xFL27l" /* Data Lost Warning */ />
            </span>
          </CenteredRow>
        )}
      </Stack>
      {cloudTokenPayload?.user ? (
        <Box textSize="xs" tone="whiteFaint" breakAll>
          {cloudTokenPayload?.user?.email}
        </Box>
      ) : (
        <Box textSize="xs" tone="whiteFaint">
          <Trans id="rpu3w-" /* Login to sync your data across devices */ />
        </Box>
      )}
    </div>
  );
}
