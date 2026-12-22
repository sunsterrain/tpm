import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { messageFWsBTs2 } from "../ChatPage.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { SnapshotErrorTranslations } from "../i18n/SnapshotErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { isAnonymousCloudUser } from "../Toolbox.jsx";
import JsCookieJsCookie from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { CharacterSummary } from "./CharacterSummary.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ErrorMessage } from "../components/ui/ErrorMessage.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { MobileOnlyText } from "../components/common/MobileOnlyText.jsx";
export function ChatSnapshotViewerDialogView({
  open,
  setOpen,
  chatID,
  snapshotID,
  onRestore,
}) {
  let [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null);
  React.useEffect(() => {
    open &&
      chatID &&
      snapshotID &&
      (async () => {
        try {
          setFlag(true);
          setState("");
          setState2(null);
          let value = JsCookieJsCookie.get("typingmindcloud_token"),
            text = isAnonymousCloudUser() ? "" : resolveApiOrigin(),
            response = await fetch(
              text + `/api/sync-v2/chats/${chatID}/snapshots/${snapshotID}`,
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + value,
                },
              },
            );
          if (response.status >= 400) {
            let data = await response.json(),
              SnapshotErrorTranslationsResult = SnapshotErrorTranslations(
                data.error,
              );
            if (SnapshotErrorTranslationsResult)
              return void setState(i18n._(SnapshotErrorTranslationsResult));
            setState(data.userMessage || i18n._(messageFWsBTs2));
            return;
          }
          if (!response.ok) return void setState(i18n._(messageFWsBTs2));
          let data2 = await response.json();
          setState2(data2.snapshot);
        } catch (error) {
          setState(i18n._(messageFWsBTs2));
          console.error(error);
        } finally {
          setFlag(false);
        }
      })();
  }, [open, chatID, snapshotID]);
  let data3 = state2?.data,
    text2 = state2?.createdAt
      ? new Date(state2.createdAt).toLocaleString()
      : "";
  return (
    <AppDialog
      data-element-id="chat-snapshot-viewer-dialog"
      open={open}
      setOpen={setOpen}
      max={true}
      position="top"
      showCloseButton={false}
    >
      <Column className="h-[80vh]">
        <Column
          responsiveRow
          className="sm:items-center"
          justify="between"
          gap="3"
          pb="4"
          borderBottom
          extraClassName="border-slate-200 dark:border-white/10"
        >
          <Stack minZero>
            <Heading scale="lg" weight="semibold">
              <Trans id="VQlqd2" />
            </Heading>
            {text2 ? (
              <Paragraph scale="sm" tone="soft">
                {text2}
              </Paragraph>
            ) : null}
          </Stack>
          <Row gap="2" noShrink>
            <ThemedButton
              data-element-id="chat-snapshot-viewer-clone-button"
              theme="slate"
              onClick={() => {
                setOpen(false);
                setTimeout(() => {
                  onRestore(data3);
                }, 300);
              }}
              disabled={!data3}
            >
              <RefreshIcon className="w-4 h-4" />
              <Text hidden className="sm:inline">
                <Trans id="EHhaDa" />
              </Text>
              <MobileOnlyText>
                <Trans id="9UQ730" />
              </MobileOnlyText>
            </ThemedButton>
            <ThemedButton
              data-element-id="chat-snapshot-viewer-close-button"
              theme="transparent"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="yz7wBu" />
            </ThemedButton>
          </Row>
        </Column>
        <Stack grow overflow="yAuto" mt="4">
          {flag ? (
            <Stack layout="row" align="center" justify="center" py="16">
              <LoadingSpinner className="w-6 h-6 text-slate-500" />
            </Stack>
          ) : state ? (
            <Stack
              layout="column"
              align="center"
              justify="center"
              gap="2"
              py="16"
              textAlign="center"
            >
              <ErrorMessage>{state}</ErrorMessage>
            </Stack>
          ) : data3 ? (
            <CharacterSummary chat={data3} showThinkingBlock={true} />
          ) : null}
        </Stack>
      </Column>
    </AppDialog>
  );
}
