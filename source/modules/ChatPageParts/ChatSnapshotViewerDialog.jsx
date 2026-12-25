import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useEffect, useState } from "react";
import { messageFWsBTs2 } from "../ChatPage.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { SnapshotErrorTranslations } from "../i18n/SnapshotErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { isAnonymousCloudUser } from "../Toolbox.jsx";
import Cookies from "js-cookie";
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
export function ChatSnapshotViewerDialog({
  open,
  setOpen,
  chatID,
  snapshotID,
  onRestore,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [state, setState] = useState(null);
  const [snapshot, setSnapshot] = useState(null);
  useEffect(() => {
    if (open && chatID && snapshotID) {
      (async () => {
        try {
          setIsLoading(true);
          setState("");
          setSnapshot(null);
          const cloudToken = Cookies.get("typingmindcloud_token");
          const text = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          const response = await fetch(
            text + `/api/sync-v2/chats/${chatID}/snapshots/${snapshotID}`,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + cloudToken,
              },
            },
          );
          if (response.status >= 400) {
            const responseData = await response.json();
            const SnapshotErrorTranslationsResult = SnapshotErrorTranslations(
              responseData.error,
            );
            if (SnapshotErrorTranslationsResult) {
              setState(i18n._(SnapshotErrorTranslationsResult));
              return;
            }
            setState(responseData.userMessage || i18n._(messageFWsBTs2));
            return;
          }
          if (!response.ok) {
            setState(i18n._(messageFWsBTs2));
            return;
          }
          const responseData = await response.json();
          setSnapshot(responseData.snapshot);
        } catch (error) {
          setState(i18n._(messageFWsBTs2));
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      })();
    }
  }, [open, chatID, snapshotID]);
  const chat = snapshot?.data;
  const localeString = snapshot?.createdAt
    ? new Date(snapshot.createdAt).toLocaleString()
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
              <Trans id="VQlqd2" /* Chat Snapshot */ />
            </Heading>
            {localeString ? (
              <Paragraph scale="sm" tone="soft">
                {localeString}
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
                  onRestore(chat);
                }, 300);
              }}
              disabled={!chat}
            >
              <RefreshIcon className="w-4 h-4" />
              <Text hidden className="sm:inline">
                <Trans id="EHhaDa" /* Restore as new chat */ />
              </Text>
              <MobileOnlyText>
                <Trans id="9UQ730" /* Clone */ />
              </MobileOnlyText>
            </ThemedButton>
            <ThemedButton
              data-element-id="chat-snapshot-viewer-close-button"
              theme="transparent"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="yz7wBu" /* Close */ />
            </ThemedButton>
          </Row>
        </Column>
        <Stack grow overflow="yAuto" mt="4">
          {isLoading ? (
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
          ) : chat ? (
            <CharacterSummary chat={chat} showThinkingBlock={true} />
          ) : null}
        </Stack>
      </Column>
    </AppDialog>
  );
}
