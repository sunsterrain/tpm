import { ChatAgeSelectField } from "./ChatAgeSelectField.tsx";
import { CompactSettingToggle } from "../../shared/ui/CompactSettingToggle.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { useSoundMode, useEnterToSend, useQueueDelaySeconds } from "../chat/chatPreferences.ts";
import {
  useReopenPreviousChat,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
} from "../chat/history/chatListPreferences.ts";
import { useSearchEngine } from "../plugins/pluginPreferences.ts";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../chat/generation/requestPreparation.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { IndentedColumn } from "./ui/IndentedColumn.tsx";
import { TallInsetField } from "./ui/TallInsetField.tsx";

export function GeneralPreferences({
  showSuggestKeywords = true,
}: {
  showSuggestKeywords?: boolean;
}) {
  const [searchEngine, setSearchEngine] = useSearchEngine("google");
  const [soundMode, setSoundMode] = useSoundMode(true);
  const [enterToSend, setEnterToSend] = useEnterToSend(true);
  const [reopenPreviousChat, setReopenPreviousChat] = useReopenPreviousChat(false);
  const [autoArchiveOldChats, setAutoArchiveOldChats] = useAutoArchiveOldChats("");
  const [autoDeleteArchivedChats, setAutoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  const [queueDelaySeconds, setQueueDelaySeconds] = useQueueDelaySeconds(
    DEFAULT_QUEUE_DELAY_SECONDS,
  );
  useMemo(() => !["google", "ddg", "bing", "brave"].includes(searchEngine), [searchEngine]);
  return (
    <div>
      <Stack space="4">
        <CompactSettingToggle
          data-element-id="settings-general-sound-notifications-toggle"
          label={i18n._({
            id: "Sb94-G" /* Sound notifications */,
          })}
          description={i18n._({
            id: "47jGM_" /* Get sound notifications for AI responses when you are inactive. */,
          })}
          enabled={soundMode}
          setEnabled={(soundMode) => {
            setSoundMode(soundMode);
          }}
        />
        <CompactSettingToggle
          data-element-id="settings-general-enter-to-send-toggle"
          label={i18n._({
            id: "hOnuPw" /* Enter to send */,
          })}
          description={i18n._({
            id: "RU4eGq" /* Press Enter to send messages (use Shift+Enter for a new line). */,
          })}
          enabled={enterToSend}
          setEnabled={(enterToSend) => {
            setEnterToSend(enterToSend);
          }}
        />
        <CompactSettingToggle
          data-element-id="settings-general-reopen-chat-toggle"
          label={i18n._({
            id: "yjKqG9" /* Reopen previous chat when app open */,
          })}
          description={i18n._({
            id: "NL1iX0" /* Automatically resume your most recent chat when you reopen the app. */,
          })}
          enabled={reopenPreviousChat}
          setEnabled={(reopenPreviousChat) => {
            setReopenPreviousChat(reopenPreviousChat);
          }}
        />
        <CompactSettingToggle
          data-element-id="settings-general-auto-archive-toggle"
          label={i18n._({
            id: "Tppod2" /* Auto archive old chats */,
          })}
          description={i18n._({
            id: "4iqlgG" /* Automatically archive chats that are older than a specific period. Exceptions: Favorited c... */,
          })}
          enabled={!!autoArchiveOldChats}
          setEnabled={(enabled) => {
            setAutoArchiveOldChats(enabled ? 24 : "");
          }}
        />
        {autoArchiveOldChats ? (
          <ChatAgeSelectField
            label={<Trans id="WAOQ5J" /* Archive chats older than */ />}
            elementId="settings-general-auto-archive-select"
            value={autoArchiveOldChats}
            onChangeValue={setAutoArchiveOldChats}
          />
        ) : null}
        <CompactSettingToggle
          data-element-id="settings-general-auto-delete-toggle"
          label={i18n._({
            id: "-ZWSxY" /* Auto delete archived chats */,
          })}
          description={i18n._({
            id: "OSt5XJ" /* Automatically delete archived chats after they have been archived for a specific period. */,
          })}
          enabled={!!autoDeleteArchivedChats}
          setEnabled={(enabled) => {
            setAutoDeleteArchivedChats(enabled ? 24 : "");
          }}
        />
        {autoDeleteArchivedChats ? (
          <ChatAgeSelectField
            label={<Trans id="tN5-68" /* Duration before deleting archived chats */ />}
            elementId="settings-general-auto-delete-select"
            value={autoDeleteArchivedChats}
            onChangeValue={setAutoDeleteArchivedChats}
          />
        ) : null}
        <CompactSettingToggle
          data-element-id="settings-general-queue-delay-toggle"
          label={i18n._({
            id: "XOBOrl" /* Add delay in queued messages */,
          })}
          description={i18n._({
            id: "K1zjJf" /* Add a slight delay between queued messages to avoid sending messages too fast, which may c... */,
          })}
          enabled={!!parseInt(queueDelaySeconds)}
          setEnabled={(enabled) => {
            setQueueDelaySeconds(enabled ? DEFAULT_QUEUE_DELAY_SECONDS : 0);
          }}
        />
        {parseInt(queueDelaySeconds) ? (
          <IndentedColumn>
            <Text as="div" scale="sm" tone="strong">
              <Trans id="Lw8BDY" /* Delay per queued message (in seconds) */ />
            </Text>
            <TallInsetField
              data-element-id="settings-general-queue-delay-input"
              type="number"
              min={1}
              max={120}
              value={queueDelaySeconds}
              onChange={(event) => {
                setQueueDelaySeconds(event.target.value);
              }}
            />
          </IndentedColumn>
        ) : null}
      </Stack>
    </div>
  );
}
