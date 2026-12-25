import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.jsx";
import { useDontShowStorageLimitPopup } from "../account/accountPreferences.js";
import { CloudStorageTitleButton } from "../account/CloudStorageTitleButton.jsx";
import {
  SmallWarningTriangleIcon,
  StorageUsageSummary,
} from "../account/AccountIconsAndCards.jsx";
import { formatBytes } from "../../shared/utils/text.js";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useSession } from "../../services/sync/Session.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import {
  CloudStorageLimitBackButton,
  CloudStorageLimitDontShowAgainCheckbox,
  DontShowThisAgainLabel,
  StorageWarningTile,
} from "./CloudStorageLimitDialogElements.jsx";

export function CloudStorageLimitDialog({
  data,
  setData,
  onReviewStorage,
  onContinueWithoutSync,
}) {
  const { syncStats, syncLoading } = useSession();
  const [wide, setWide] = useState(false);
  const [dontShowStorageLimitPopup, setDontShowStorageLimitPopup] =
    useDontShowStorageLimitPopup(false);
  const setOpen = () => {
    setData(null);
    setWide(false);
  };
  const exceededAttachment = data?.exceededAttachment;
  const size = exceededAttachment?.metadata?.size || 0;
  const name =
    exceededAttachment?.metadata?.name ||
    i18n._({
      id: "J2eKUI" /* File */,
    });
  return (
    <AppDialog
      data-element-id="cloud-storage-limit-dialog"
      open={!!data && !dontShowStorageLimitPopup}
      setOpen={setOpen}
      wide={!wide}
      wide3={wide}
      showCloseButton={false}
    >
      {wide ? (
        <Column gap="4">
          <CloudStorageLimitBackButton
            data-element-id="cloud-storage-limit-back-button"
            onClick={() => setWide(false)}
          >
            <ChevronLeftIcon className="w-4 h-4" />
            <Trans id="iH8pgl" /* Back */ />
          </CloudStorageLimitBackButton>
          <CloudStorageTitleButton showExpandControl={false} />
        </Column>
      ) : (
        <Column gap="4">
          <Row gap="3">
            <StorageWarningTile>
              <SmallWarningTriangleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </StorageWarningTile>
            <div>
              <Heading scale="base" weight="semibold" tone="strong">
                <Trans id="V85c42" /* Cloud Storage Limit Exceeded */ />
              </Heading>
              <Paragraph scale="sm" tone="soft">
                <Trans
                  id="y-ZPDQ"
                  /* "{attachmentName}" ({0}) exceeds your available storage. */ values={{
                    attachmentName: name,
                    0: formatBytes(size),
                  }}
                />
              </Paragraph>
            </div>
          </Row>
          {syncStats ? (
            <Box fill="mist" padding="3" rounded="xl">
              <Column gap="2">
                <SplitRow textSize="sm">
                  <Text tone="bodyLight">
                    {formatBytes(syncStats.totalUsageBytes)}
                    {" /"}{" "}
                    {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                      ? i18n._({
                          id: "NIuIk1" /* Unlimited */,
                        })
                      : formatBytes(syncStats.limitUsageBytes)}
                  </Text>
                  <LinkButton
                    data-element-id="cloud-storage-limit-review-usage-button"
                    onClick={() => {
                      setOpen();
                      onReviewStorage?.();
                    }}
                    variant="linkSoft"
                  >
                    <Trans id="Mpk0a0" /* Review usage */ />
                  </LinkButton>
                </SplitRow>
                {syncStats.storageBreakdown ? (
                  <StorageUsageSummary
                    storageBreakdown={syncStats.storageBreakdown}
                    limitUsageBytes={syncStats.limitUsageBytes}
                    syncLoading={syncLoading}
                  />
                ) : null}
              </Column>
            </Box>
          ) : null}
          <Paragraph scale="xs" tone="soft">
            <Trans
              id="nUMYma" /* You can continue without sync - the file will only be available on this device. */
            />
          </Paragraph>
          <Column gap="2">
            <ThemedButton
              data-element-id="cloud-storage-limit-upgrade-button"
              theme="blue"
              fullWidth
              className="justify-center"
              onClick={() => setWide(true)}
            >
              <Trans id="ftEyTH" /* Upgrade Cloud Storage ($4.17/m) */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="cloud-storage-limit-continue-without-sync-button"
              theme="transparent"
              fullWidth
              className="justify-center"
              onClick={() => {
                setOpen();
                onContinueWithoutSync?.();
              }}
            >
              <Trans id="6wtQ9G" /* Continue Without Cloud Sync */ />
            </ThemedButton>
          </Column>
          <DontShowThisAgainLabel>
            <CloudStorageLimitDontShowAgainCheckbox
              data-element-id="cloud-storage-limit-dont-show-again-checkbox"
              type="checkbox"
              checked={dontShowStorageLimitPopup}
              onChange={(event) =>
                setDontShowStorageLimitPopup(event.target.checked)
              }
            />
            <Trans id="ymq9qt" /* Don't show this again */ />
          </DontShowThisAgainLabel>
        </Column>
      )}
    </AppDialog>
  );
}
