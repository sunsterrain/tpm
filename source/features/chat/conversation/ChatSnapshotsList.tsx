import type { ChatSnapshot } from "../../../shared/types";
import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.tsx";
import { useEffect, useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { SnapshotErrorTranslations } from "../../../i18n/SnapshotErrorTranslations.ts";
import { formatBytes } from "../../../shared/utils/text.ts";
import { resolveApiOrigin } from "../../../services/api/appUrls.ts";
import { isAnonymousCloudUser } from "../../plugins/toolboxHelpers.ts";
import { useHostedUser } from "../../account/HostedUserProvider.tsx";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { ErrorMessage } from "../../../shared/ui/ErrorMessage.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { CenteredEmptyState } from "../ui/CenteredEmptyState.tsx";
import { SnapshotLoadingSpinner } from "../ui/SnapshotLoadingSpinner.tsx";
import {
  ChatSnapshotsCloudLoginButton,
  ChatSnapshotsItem,
  ChatSnapshotsListFrame,
  ChatSnapshotsViewButton,
  SnapshotDetailsRow,
  SnapshotsLoadingRow,
} from "./ChatSnapshotsListElements.tsx";
import type { MouseEventHandler } from "react";

interface ChatSnapshotsListProps {
  chatID: string | undefined;
  onRequestCloudLogin: MouseEventHandler<HTMLButtonElement> | null;
  onViewSnapshot: (snapshotID: string) => void;
}

export function ChatSnapshotsList({
  chatID,
  onRequestCloudLogin,
  onViewSnapshot,
}: ChatSnapshotsListProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [snapshots, setSnapshots] = useState<ChatSnapshot[]>([]);
  const { cloudTokenPayload } = useHostedUser();
  const hasCloudTokenPayload = !!cloudTokenPayload;
  useEffect(() => {
    if (hasCloudTokenPayload && chatID) {
      (async () => {
        try {
          let response;
          setIsLoading(true);
          setErrorMessage("");
          const cloudToken = Cookies.get("typingmindcloud_token");
          const apiOrigin = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          try {
            response = await fetch(apiOrigin + `/api/sync-v2/chats/${chatID}/snapshots`, {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + cloudToken,
              },
            });
          } catch (error) {
            setSnapshots([]);
            return;
          }
          if (response.status === 404) {
            setSnapshots([]);
            return;
          }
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
          setSnapshots(responseData.snapshots || []);
        } catch (error) {
          setErrorMessage(i18n._(somethingWentWrongMessage as any));
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      })();
    }
  }, [chatID, hasCloudTokenPayload]);
  if (!hasCloudTokenPayload) {
    return (
      <Stack layout="column" align="center" justify="center" gap="4" py="8" textAlign="center">
        <Box fill="slate" padding="4" rounded="full">
          <CloudFilledIcon size="8" tone="slate-400 | slate-500" />
        </Box>
        <Stack space="2">
          <Paragraph weight="medium" tone="strong">
            <Trans id="j1yyns" /* Cloud Sync Required */ />
          </Paragraph>
          <Paragraph scale="sm" tone="soft" maxWidth="xs">
            <Trans
              id="-sVqkY" /* Login with Cloud Sync to store backup and access chat history snapshots. */
            />
          </Paragraph>
        </Stack>
        {onRequestCloudLogin ? (
          <ChatSnapshotsCloudLoginButton
            data-element-id="chat-snapshots-cloud-login-button"
            type="button"
            onClick={onRequestCloudLogin}
          >
            <Trans id="c8Vv2J" /* Login to Cloud Sync */ />
          </ChatSnapshotsCloudLoginButton>
        ) : null}
      </Stack>
    );
  }
  if (isLoading) {
    return (
      <SnapshotsLoadingRow>
        <SnapshotLoadingSpinner />
      </SnapshotsLoadingRow>
    );
  }
  if (errorMessage) {
    return (
      <CenteredEmptyState>
        <ErrorMessage>{errorMessage}</ErrorMessage>
      </CenteredEmptyState>
    );
  }
  if (snapshots.length === 0) {
    return (
      <CenteredEmptyState>
        <Paragraph scale="sm" tone="soft">
          <Trans id="GPB6W-" /* No snapshots available for this chat yet. */ />
        </Paragraph>
        <Paragraph scale="xs" tone="faint">
          <Trans
            id="S1f7ll" /* Snapshots are automatically created when you sync your chats and kept for 30 days. */
          />
        </Paragraph>
      </CenteredEmptyState>
    );
  }
  return (
    <Stack space="2">
      <Box tone="soft" textSize="sm" px="2">
        <Trans
          id="GsuenF"
          /* {0} snapshots available */ values={{
            0: snapshots.length,
          }}
        />
      </Box>
      <ChatSnapshotsListFrame data-element-id="chat-snapshots-list">
        {snapshots.map((snapshot) => (
          <ChatSnapshotsItem
            data-element-id="chat-snapshots-item"
            data-element-key={snapshot.id}
            key={snapshot.id}
          >
            <SnapshotDetailsRow>
              <Text tone="strong" noShrink>
                {new Date(snapshot.createdAt).toLocaleString()}
              </Text>
              <Text tone="faint">•</Text>
              <Text tone="soft">
                <Trans
                  id="7dDfMK"
                  /* {0} messages */ values={{
                    0: snapshot.messagesCount || 0,
                  }}
                />
              </Text>
              <Text tone="faint">•</Text>
              <Text tone="soft">{formatBytes(snapshot.size || 0)}</Text>
            </SnapshotDetailsRow>
            <ChatSnapshotsViewButton
              data-element-id="chat-snapshots-view-button"
              type="button"
              onClick={() => onViewSnapshot?.(snapshot.id)}
            >
              <Trans id="jpctdh" /* View */ />
            </ChatSnapshotsViewButton>
          </ChatSnapshotsItem>
        ))}
      </ChatSnapshotsListFrame>
    </Stack>
  );
}
