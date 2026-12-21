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
import { MutedSmallParagraph } from "../../components/text/Muted.jsx";
import { Stack2 } from "../../components/layout/Stack.jsx";
import { ChatSnapshotsList } from "../../components/layout/ChatSnapshotsList.jsx";
import { ChatSnapshotsItem } from "../../components/layout/ChatSnapshotsItem.jsx";
import { FaintSlateText } from "../../components/text/Text.jsx";
import { ChatSnapshotsViewButton } from "../../components/buttons/ChatSnapshotsViewButton.jsx";
import { ChatSnapshotsCloudLoginButton } from "../../components/buttons/ChatSnapshotsCloudLoginButton.jsx";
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
      <div className="flex items-center justify-center py-8">
        <LoadingSpinner className="w-6 h-6 text-slate-500" />
      </div>
    ) : state ? (
      <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
        <p className="text-sm text-red-500">{state}</p>
      </div>
    ) : 0 === items.length ? (
      <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
        <MutedSmallParagraph>
          <Trans id="GPB6W-" />
        </MutedSmallParagraph>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          <Trans id="S1f7ll" />
        </p>
      </div>
    ) : (
      <Stack2>
        <div className="text-sm text-slate-500 dark:text-slate-400 px-2">
          <Trans
            id="GsuenF"
            values={{
              0: items.length,
            }}
          />
        </div>
        <ChatSnapshotsList>
          {items.map((item) => (
            <ChatSnapshotsItem data-element-key={item.id} key={item.id}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 flex-1 text-sm">
                <span className="text-slate-900 dark:text-white shrink-0">
                  {new Date(item.createdAt).toLocaleString()}
                </span>
                <FaintSlateText>•</FaintSlateText>
                <span className="text-slate-500 dark:text-slate-400">
                  <Trans
                    id="7dDfMK"
                    values={{
                      0: item.messagesCount || 0,
                    }}
                  />
                </span>
                <FaintSlateText>•</FaintSlateText>
                <span className="text-slate-500 dark:text-slate-400">
                  {formatBytes(item.size || 0)}
                </span>
              </div>
              <ChatSnapshotsViewButton
                type="button"
                onClick={() => onViewSnapshot?.(item.id)}
              >
                <Trans id="jpctdh" />
              </ChatSnapshotsViewButton>
            </ChatSnapshotsItem>
          ))}
        </ChatSnapshotsList>
      </Stack2>
    )
  ) : (
    <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
      <div className="p-4 rounded-full bg-slate-100 dark:bg-white/10">
        <CloudFilledIcon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
      </div>
      <Stack2>
        <p className="font-medium text-slate-900 dark:text-white">
          <Trans id="j1yyns" />
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
          <Trans id="-sVqkY" />
        </p>
      </Stack2>
      {onRequestCloudLogin ? (
        <ChatSnapshotsCloudLoginButton
          type="button"
          onClick={onRequestCloudLogin}
        >
          <Trans id="c8Vv2J" />
        </ChatSnapshotsCloudLoginButton>
      ) : null}
    </div>
  );
}
