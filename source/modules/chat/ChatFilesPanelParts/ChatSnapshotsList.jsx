import { CloudFilledIcon } from "../../icons/CloudFilledIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { useEffect, useState } from "react";
import { messageFWsBTs } from "../ChatFilesPanel.jsx";
import { SnapshotErrorTranslations } from "../../i18n/SnapshotErrorTranslations.jsx";
import { resolveApiOrigin, formatBytes } from "../../ChatUtilities.jsx";
import { isAnonymousCloudUser } from "../../Toolbox.jsx";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { ErrorMessage } from "../../components/ui/ErrorMessage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
export function ChatSnapshotsList({
  chatID,
  onRequestCloudLogin,
  onViewSnapshot,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [state, setState] = useState(null);
  const [items, setItems] = useState([]);
  const { cloudTokenPayload } = useHostedUser();
  const isMissing = !!cloudTokenPayload;
  useEffect(() => {
    if (isMissing && chatID) {
      (async () => {
        try {
          let fetchResult;
          setIsLoading(true);
          setState("");
          const cloudToken = Cookies.get("typingmindcloud_token");
          const text = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          try {
            fetchResult = await fetch(
              text + `/api/sync-v2/chats/${chatID}/snapshots`,
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + cloudToken,
                },
              },
            );
          } catch (error) {
            setItems([]);
            return;
          }
          if (fetchResult.status === 404) {
            setItems([]);
            return;
          }
          if (fetchResult.status >= 400) {
            const responseData = await fetchResult.json();
            const SnapshotErrorTranslationsResult = SnapshotErrorTranslations(
              responseData.error,
            );
            if (SnapshotErrorTranslationsResult) {
              setState(i18n._(SnapshotErrorTranslationsResult));
              return;
            }
            setState(responseData.userMessage || i18n._(messageFWsBTs));
            return;
          }
          if (!fetchResult.ok) {
            setState(i18n._(messageFWsBTs));
            return;
          }
          const responseData = await fetchResult.json();
          setItems(responseData.snapshots || []);
        } catch (error) {
          setState(i18n._(messageFWsBTs));
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      })();
    }
  }, [chatID, isMissing]);
  if (!isMissing) {
    return (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="4"
        py="8"
        textAlign="center"
      >
        <div className="p-4 rounded-full bg-slate-100 dark:bg-white/10">
          <CloudFilledIcon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
        </div>
        <Stack space="2">
          <Paragraph weight="medium" tone="strong">
            <Trans id="j1yyns" /* Cloud Sync Required */ />
          </Paragraph>
          <Paragraph scale="sm" tone="soft" className="max-w-xs">
            <Trans
              id="-sVqkY" /* Login with Cloud Sync to store backup and access chat history snapshots. */
            />
          </Paragraph>
        </Stack>
        {onRequestCloudLogin ? (
          <Button
            data-element-id="chat-snapshots-cloud-login-button"
            type="button"
            onClick={onRequestCloudLogin}
            variant="primaryFlat"
            rounded="lg"
            weight="medium"
            transition="colors"
            scale="sm"
            padding="md"
          >
            <Trans id="c8Vv2J" /* Login to Cloud Sync */ />
          </Button>
        ) : null}
      </Stack>
    );
  }
  if (isLoading) {
    return (
      <Stack layout="row" align="center" justify="center" py="8">
        <LoadingSpinner className="w-6 h-6 text-slate-500" />
      </Stack>
    );
  }
  if (state) {
    return (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="2"
        py="8"
        textAlign="center"
      >
        <ErrorMessage>{state}</ErrorMessage>
      </Stack>
    );
  }
  if (items.length === 0) {
    return (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="2"
        py="8"
        textAlign="center"
      >
        <Paragraph scale="sm" tone="soft">
          <Trans id="GPB6W-" /* No snapshots available for this chat yet. */ />
        </Paragraph>
        <Paragraph scale="xs" tone="faint">
          <Trans
            id="S1f7ll" /* Snapshots are automatically created when you sync your chats and kept for 30 days. */
          />
        </Paragraph>
      </Stack>
    );
  }
  return (
    <Stack space="2">
      <div className="text-sm text-slate-500 dark:text-slate-400 px-2">
        <Trans
          id="GsuenF"
          /* {0} snapshots available */ values={{
            0: items.length,
          }}
        />
      </div>
      <div
        data-element-id="chat-snapshots-list"
        className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5 max-h-[300px] overflow-y-auto"
      >
        {items.map((item) => (
          <SplitRow
            data-element-id="chat-snapshots-item"
            data-element-key={item.id}
            py="2"
            px="2"
            gap="4"
            className="hover:bg-slate-50 dark:hover:bg-white/5"
            rounded="lg"
            extraClassName="transition-colors"
            key={item.id}
          >
            <WrappingRow
              align="center"
              gapX="3"
              gapY="1"
              minZero
              grow
              textSize="sm"
            >
              <Text tone="strong" noShrink>
                {new Date(item.createdAt).toLocaleString()}
              </Text>
              <Text tone="faint">•</Text>
              <Text tone="soft">
                <Trans
                  id="7dDfMK"
                  /* {0} messages */ values={{
                    0: item.messagesCount || 0,
                  }}
                />
              </Text>
              <Text tone="faint">•</Text>
              <Text tone="soft">{formatBytes(item.size || 0)}</Text>
            </WrappingRow>
            <LinkButton
              data-element-id="chat-snapshots-view-button"
              type="button"
              onClick={() => onViewSnapshot?.(item.id)}
              variant="linkHover"
              weight="medium"
              transition="colors"
              scale="sm"
              noShrink
              className="dark:hover:text-blue-300"
            >
              <Trans id="jpctdh" /* View */ />
            </LinkButton>
          </SplitRow>
        ))}
      </div>
    </Stack>
  );
}
