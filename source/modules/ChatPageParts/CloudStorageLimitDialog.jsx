import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { useDontShowStorageLimitPopup } from "../ChatPage.jsx";
import { StorageBreakdownLimitUsageBytesView } from "../Account.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
import { WarningTriangleIcon } from "../Account.jsx";
import { CloudStorageTitleButtonView } from "../Account.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useSession } from "../Session.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Label } from "../components/ui/Label.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
          <Button
            data-element-id="cloud-storage-limit-back-button"
            onClick={() => setWide(false)}
            layout="row"
            tone="body"
            hoverTone="strong"
            gap="1"
            scale="sm"
            w="fit"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            <Trans id="iH8pgl" /* Back */ />
          </Button>
          <CloudStorageTitleButtonView showExpandControl={false} />
        </Column>
      ) : (
        <Column gap="4">
          <Row gap="3">
            <Stack
              box="10"
              layout="row"
              align="center"
              justify="center"
              noShrink
              rounded="full"
              className="bg-orange-100 dark:bg-orange-900/30"
            >
              <WarningTriangleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </Stack>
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
                  <StorageBreakdownLimitUsageBytesView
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
          <Label
            tone="soft"
            layout="row"
            align="center"
            gap="2"
            textSize="xs"
            fitWidth
            cursor="pointer"
          >
            <Field
              data-element-id="cloud-storage-limit-dont-show-again-checkbox"
              type="checkbox"
              checked={dontShowStorageLimitPopup}
              onChange={(event) =>
                setDontShowStorageLimitPopup(event.target.checked)
              }
              rounded="sm"
              lineColor="slate"
              focusRing="blue"
              className="dark:border-slate-600 text-blue-600"
            />
            <Trans id="ymq9qt" /* Don't show this again */ />
          </Label>
        </Column>
      )}
    </AppDialog>
  );
}
