import { CloudFilledIcon } from "../../icons/CloudFilledIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import * as React from "react";
import { messageFWsBTs } from "../ChatFilesPanel.jsx";
import { SnapshotErrorTranslations } from "../../i18n/SnapshotErrorTranslations.jsx";
import { resolveApiOrigin, formatBytes } from "../../ChatUtilities.jsx";
import { isAnonymousCloudUser } from "../../Toolbox.jsx";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import JsCookieJsCookie from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function ChatSnapshotsListView({
  chatID,
  onRequestCloudLogin,
  onViewSnapshot,
}) {
  let [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [items, setItems] = React.useState([]),
    { cloudTokenPayload } = useHostedUser(),
    isMissing = !!cloudTokenPayload;
  return (React.useEffect(() => {
    isMissing &&
      chatID &&
      (async () => {
        try {
          let fetchResult;
          setFlag(true);
          setState("");
          let value = JsCookieJsCookie.get("typingmindcloud_token"),
            text = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          try {
            fetchResult = await fetch(
              text + `/api/sync-v2/chats/${chatID}/snapshots`,
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + value,
                },
              },
            );
          } catch (error) {
            setItems([]);
            return;
          }
          if (404 === fetchResult.status) return void setItems([]);
          if (fetchResult.status >= 400) {
            let data = await fetchResult.json(),
              SnapshotErrorTranslationsResult = SnapshotErrorTranslations(
                data.error,
              );
            if (SnapshotErrorTranslationsResult)
              return void setState(i18n._(SnapshotErrorTranslationsResult));
            setState(data.userMessage || i18n._(messageFWsBTs));
            return;
          }
          if (!fetchResult.ok) return void setState(i18n._(messageFWsBTs));
          let data2 = await fetchResult.json();
          setItems(data2.snapshots || []);
        } catch (error) {
          setState(i18n._(messageFWsBTs));
          console.error(error);
        } finally {
          setFlag(false);
        }
      })();
  }, [chatID, isMissing]),
  isMissing) ? (
    flag ? (
      <Stack layout="row" align="center" justify="center" className="py-8">
        <LoadingSpinner className="w-6 h-6 text-slate-500" />
      </Stack>
    ) : state ? (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="2"
        textAlign="center"
        className="py-8"
      >
        <Text as="p" tone="error" scale="sm">
          {state}
        </Text>
      </Stack>
    ) : 0 === items.length ? (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="2"
        textAlign="center"
        className="py-8"
      >
        <Text as="p" tone="soft" scale="sm">
          <Trans id="GPB6W-" />
        </Text>
        <Text as="p" tone="faint" scale="xs">
          <Trans id="S1f7ll" />
        </Text>
      </Stack>
    ) : (
      <Stack space="2">
        <div className="text-sm text-slate-500 dark:text-slate-400 px-2">
          <Trans
            id="GsuenF"
            values={{
              0: items.length,
            }}
          />
        </div>
        <div
          data-element-id="chat-snapshots-list"
          className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5 max-h-[300px] overflow-y-auto"
        >
          {items.map((item) => (
            <div
              data-element-id="chat-snapshots-item"
              data-element-key={item.id}
              className="py-2 px-2 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors"
              key={item.id}
            >
              <Stack
                layout="wrap"
                align="center"
                grow
                minZero
                textSize="sm"
                className="gap-x-3 gap-y-1"
              >
                <Text as="span" tone="strong" noShrink>
                  {new Date(item.createdAt).toLocaleString()}
                </Text>
                <Text as="span" tone="faint">
                  •
                </Text>
                <Text as="span" tone="soft">
                  <Trans
                    id="7dDfMK"
                    values={{
                      0: item.messagesCount || 0,
                    }}
                  />
                </Text>
                <Text as="span" tone="faint">
                  •
                </Text>
                <Text as="span" tone="soft">
                  {formatBytes(item.size || 0)}
                </Text>
              </Stack>
              <Button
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
                <Trans id="jpctdh" />
              </Button>
            </div>
          ))}
        </div>
      </Stack>
    )
  ) : (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="4"
      textAlign="center"
      className="py-8"
    >
      <div className="p-4 rounded-full bg-slate-100 dark:bg-white/10">
        <CloudFilledIcon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
      </div>
      <Stack space="2">
        <Text as="p" tone="strong" weight="medium">
          <Trans id="j1yyns" />
        </Text>
        <Text as="p" tone="soft" scale="sm" className="max-w-xs">
          <Trans id="-sVqkY" />
        </Text>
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
          <Trans id="c8Vv2J" />
        </Button>
      ) : null}
    </Stack>
  );
}
