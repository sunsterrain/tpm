import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { useEffect, useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { RefreshIcon } from "../../../services/storage/ChatStorage.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { SnapshotErrorTranslations } from "../../../i18n/SnapshotErrorTranslations.js";
import { resolveApiOrigin } from "../../../services/api/appUrls.js";
import { isAnonymousCloudUser } from "../../plugins/toolboxHelpers.js";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { CharacterSummary } from "../../agents/CharacterSummary.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ErrorMessage } from "../../../shared/ui/ErrorMessage.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { MobileOnlyText } from "../../../shared/ui/common/MobileOnlyText.jsx";
import { CenteredEmptyState } from "../../../shared/ui/layout/CenteredEmptyState.jsx";
import { SnapshotLoadingSpinner } from "../../../shared/ui/icons/SnapshotLoadingSpinner.jsx";
import {
  ChatSnapshotColumn,
  SnapshotLoadingRow,
} from "./ChatSnapshotViewerDialogElements.jsx";

export function ChatSnapshotViewerDialog({
  open,
  setOpen,
  chatID,
  snapshotID,
  onRestore,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [snapshot, setSnapshot] = useState(null);
  useEffect(() => {
    if (open && chatID && snapshotID) {
      (async () => {
        try {
          setIsLoading(true);
          setErrorMessage("");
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
              setErrorMessage(i18n._(SnapshotErrorTranslationsResult));
              return;
            }
            setErrorMessage(
              responseData.userMessage || i18n._(somethingWentWrongMessage),
            );
            return;
          }
          if (!response.ok) {
            setErrorMessage(i18n._(somethingWentWrongMessage));
            return;
          }
          const responseData = await response.json();
          setSnapshot(responseData.snapshot);
        } catch (error) {
          setErrorMessage(i18n._(somethingWentWrongMessage));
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
        <ChatSnapshotColumn>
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
              <Text hidden from="smallInline">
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
        </ChatSnapshotColumn>
        <Stack grow overflow="yAuto" mt="4">
          {isLoading ? (
            <SnapshotLoadingRow>
              <SnapshotLoadingSpinner />
            </SnapshotLoadingRow>
          ) : errorMessage ? (
            <CenteredEmptyState py="16">
              <ErrorMessage>{errorMessage}</ErrorMessage>
            </CenteredEmptyState>
          ) : chat ? (
            <CharacterSummary chat={chat} showThinkingBlock={true} />
          ) : null}
        </Stack>
      </Column>
    </AppDialog>
  );
}
