import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";
import { useDontShowStorageLimitPopup } from "../account/accountPreferences.ts";
import { CloudStoragePlans } from "../account/CloudStoragePlans.tsx";
import { StorageUsageSummary } from "../account/StorageUsageSummary.tsx";
import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.tsx";
import { formatBytes } from "../../shared/utils/text.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function CloudStorageLimitBackButton(props: ButtonProps) {
  return (
    <Button layout="row" tone="body" hoverTone="strong" gap="1" scale="sm" w="fit" {...props} />
  );
}

function StorageWarningTile(props: StackProps) {
  return (
    <Stack
      box="10"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="full"
      className="bg-orange-100 dark:bg-orange-900/30"
      {...props}
    />
  );
}

function DontShowThisAgainLabel(props: StackProps) {
  return (
    <Label
      tone="soft"
      layout="row"
      align="center"
      gap="2"
      textSize="xs"
      fitWidth
      cursor="pointer"
      {...props}
    />
  );
}

function CloudStorageLimitDontShowAgainCheckbox(props: FieldProps) {
  return (
    <Field
      rounded="sm"
      lineColor="slate"
      focusRing="blue"
      className="dark:border-slate-600 text-blue-600"
      {...props}
    />
  );
}

interface CloudStorageLimitDialogProps {
  data: any;
  setData: (value: null) => void;
  onReviewStorage: () => void;
  onContinueWithoutSync?: () => void;
}

export function CloudStorageLimitDialog({
  data,
  setData,
  onReviewStorage,
  onContinueWithoutSync,
}: CloudStorageLimitDialogProps) {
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
      size={wide ? "2xl" : "lg"}
      showCloseButton={false}
    >
      {wide ? (
        <Column gap="4">
          <CloudStorageLimitBackButton
            data-element-id="cloud-storage-limit-back-button"
            onClick={() => setWide(false)}
          >
            <ChevronLeftIcon size="4" />
            <Trans id="iH8pgl" /* Back */ />
          </CloudStorageLimitBackButton>
          <CloudStoragePlans showExpandControl={false} />
        </Column>
      ) : (
        <Column gap="4">
          <Row gap="3">
            <StorageWarningTile>
              <SmallWarningTriangleIcon size="5" className="text-orange-600 dark:text-orange-400" />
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
              onChange={(event) => setDontShowStorageLimitPopup(event.target.checked)}
            />
            <Trans id="ymq9qt" /* Don't show this again */ />
          </DontShowThisAgainLabel>
        </Column>
      )}
    </AppDialog>
  );
}
