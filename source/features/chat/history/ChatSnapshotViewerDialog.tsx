import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { useEffect, useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { SnapshotErrorTranslations } from "../../../i18n/SnapshotErrorTranslations.ts";
import { resolveApiOrigin } from "../../../services/api/appUrls.ts";
import { isAnonymousCloudUser } from "../../plugins/toolboxHelpers.ts";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { CharacterSummary } from "../../agents/CharacterSummary.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { ErrorMessage } from "../../../shared/ui/ErrorMessage.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { MobileOnlyText } from "../../../shared/ui/common/MobileOnlyText.tsx";
import { CenteredEmptyState } from "../ui/CenteredEmptyState.tsx";
import { SnapshotLoadingSpinner } from "../ui/SnapshotLoadingSpinner.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { Chat, ToolCall } from "../../../shared/types";
import type { SetStateAction } from "react";

function ChatSnapshotColumn(props: StackProps) {
  return (
    <Column
      responsiveRow
      alignSm="center"
      justify="between"
      gap="3"
      pb="4"
      borderBottom
      extraClassName="border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

function SnapshotLoadingRow(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" py="16" {...props} />;
}

interface SnapshotContentProps {
  isLoading: boolean;
  errorMessage: string | null;
  chat: Chat;
}

function SnapshotContent({ isLoading, errorMessage, chat }: SnapshotContentProps) {
  if (isLoading)
    return (
      <SnapshotLoadingRow>
        <SnapshotLoadingSpinner />
      </SnapshotLoadingRow>
    );
  if (errorMessage)
    return (
      <CenteredEmptyState py="16">
        <ErrorMessage>{errorMessage}</ErrorMessage>
      </CenteredEmptyState>
    );
  if (chat) return <CharacterSummary chat={chat} showThinkingBlock={true} />;
  return null;
}

interface ChatSnapshotViewerDialogProps {
  open: boolean | ToolCall;
  setOpen: (value: boolean | SetStateAction<boolean>) => void;
  chatID: string;
  snapshotID: string | null;
  onRestore: (value: string) => void;
}

export function ChatSnapshotViewerDialog({
  open,
  setOpen,
  chatID,
  snapshotID,
  onRestore,
}: ChatSnapshotViewerDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<any>(null);
  useEffect(() => {
    if (open && chatID && snapshotID) {
      (async () => {
        try {
          setIsLoading(true);
          setErrorMessage("");
          setSnapshot(null);
          const cloudToken = Cookies.get("typingmindcloud_token");
          const apiOrigin = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          const response = await fetch(
            apiOrigin + `/api/sync-v2/chats/${chatID}/snapshots/${snapshotID}`,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + cloudToken,
              },
            },
          );
          if (response.status >= 400) {
            const responseData = await response.json();
            const translatedError = SnapshotErrorTranslations(responseData.error);
            if (translatedError) {
              setErrorMessage(i18n._(translatedError));
              return;
            }
            setErrorMessage(responseData.userMessage || i18n._(somethingWentWrongMessage as any));
            return;
          }
          if (!response.ok) {
            setErrorMessage(i18n._(somethingWentWrongMessage as any));
            return;
          }
          const responseData = await response.json();
          setSnapshot(responseData.snapshot);
        } catch (error) {
          setErrorMessage(i18n._(somethingWentWrongMessage as any));
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      })();
    }
  }, [open, chatID, snapshotID]);
  const chat = snapshot?.data;
  const localeString = snapshot?.createdAt ? new Date(snapshot.createdAt).toLocaleString() : "";
  return (
    <AppDialog
      data-element-id="chat-snapshot-viewer-dialog"
      open={open}
      setOpen={setOpen}
      size="3xl"
      position="top"
      showCloseButton={false}
    >
      <Column h="80vh">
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
              <RefreshIcon size="4" />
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
              <CloseIcon size="4" />
              <Trans id="yz7wBu" /* Close */ />
            </ThemedButton>
          </Row>
        </ChatSnapshotColumn>
        <Stack grow overflow="yAuto" mt="4">
          <SnapshotContent isLoading={isLoading} errorMessage={errorMessage} chat={chat} />
        </Stack>
      </Column>
    </AppDialog>
  );
}
