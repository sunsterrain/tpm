import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import {
  useSearchEngine,
  useSoundMode,
  useEnterToSend,
  useReopenPreviousChat,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useQueueDelaySeconds,
} from "../SettingsPanel.jsx";
import { DEFAULT_QUEUE_DELAY_SECONDS } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { IndentedColumn } from "../components/common/IndentedColumn.jsx";
import { BodyText } from "../components/common/BodyText.jsx";
import { Field } from "../components/ui/Field.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
export function SettingsGeneralSoundNotificationsToggle({
  showSuggestKeywords = true,
}) {
  const [searchEngine, setSearchEngine] = useSearchEngine("google");
  const [soundMode, setSoundMode] = useSoundMode(true);
  const [enterToSend, setEnterToSend] = useEnterToSend(true);
  const [reopenPreviousChat, setReopenPreviousChat] =
    useReopenPreviousChat(false);
  const [autoArchiveOldChats, setAutoArchiveOldChats] =
    useAutoArchiveOldChats("");
  const [autoDeleteArchivedChats, setAutoDeleteArchivedChats] =
    useAutoDeleteArchivedChats("");
  const [queueDelaySeconds, setQueueDelaySeconds] = useQueueDelaySeconds(
    DEFAULT_QUEUE_DELAY_SECONDS,
  );
  useMemo(
    () => !["google", "ddg", "bing", "brave"].includes(searchEngine),
    [searchEngine],
  );
  return (
    <div>
      <Stack space="4">
        <ConfigurableToggleSwitch
          data-element-id="settings-general-sound-notifications-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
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
        <ConfigurableToggleSwitch
          data-element-id="settings-general-enter-to-send-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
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
        <ConfigurableToggleSwitch
          data-element-id="settings-general-reopen-chat-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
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
        <ConfigurableToggleSwitch
          data-element-id="settings-general-auto-archive-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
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
          <IndentedColumn>
            <BodyText>
              <Trans id="WAOQ5J" /* Archive chats older than */ />
            </BodyText>
            <SelectField
              data-element-id="settings-general-auto-archive-select"
              variant="insetSelect"
              scale="selectTall"
              rounded="lg"
              layout="plain"
              value={autoArchiveOldChats}
              onChange={(event) => {
                setAutoArchiveOldChats(Number(event.target.value));
              }}
            >
              <option value={24}>
                <Trans id="VaA9mu" /* 24 hours */ />
              </option>
              <option value={48}>
                <Trans id="UtXEjp" /* 48 hours */ />
              </option>
              <option value={72}>
                <Trans id="7ZrpGs" /* 3 days */ />
              </option>
              <option value={168}>
                <Trans id="3vtzIH" /* 1 week */ />
              </option>
              <option value={336}>
                <Trans id="O2B4EJ" /* 2 weeks */ />
              </option>
              <option value={504}>
                <Trans id="B_1Qzd" /* 3 weeks */ />
              </option>
              <option value={720}>
                <Trans id="voMgY-" /* 1 month */ />
              </option>
              <option value={1440}>
                <Trans id="HCLj1r" /* 2 months */ />
              </option>
              <option value={2160}>
                <Trans id="x1VeBD" /* 3 months */ />
              </option>
            </SelectField>
          </IndentedColumn>
        ) : null}
        <ConfigurableToggleSwitch
          data-element-id="settings-general-auto-delete-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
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
          <IndentedColumn>
            <BodyText>
              <Trans
                id="tN5-68" /* Duration before deleting archived chats */
              />
            </BodyText>
            <SelectField
              data-element-id="settings-general-auto-delete-select"
              variant="insetSelect"
              scale="selectTall"
              rounded="lg"
              layout="plain"
              value={autoDeleteArchivedChats}
              onChange={(event) => {
                setAutoDeleteArchivedChats(Number(event.target.value));
              }}
            >
              <option value={24}>
                <Trans id="VaA9mu" /* 24 hours */ />
              </option>
              <option value={48}>
                <Trans id="UtXEjp" /* 48 hours */ />
              </option>
              <option value={72}>
                <Trans id="7ZrpGs" /* 3 days */ />
              </option>
              <option value={168}>
                <Trans id="3vtzIH" /* 1 week */ />
              </option>
              <option value={336}>
                <Trans id="O2B4EJ" /* 2 weeks */ />
              </option>
              <option value={504}>
                <Trans id="B_1Qzd" /* 3 weeks */ />
              </option>
              <option value={720}>
                <Trans id="voMgY-" /* 1 month */ />
              </option>
              <option value={1440}>
                <Trans id="HCLj1r" /* 2 months */ />
              </option>
              <option value={2160}>
                <Trans id="x1VeBD" /* 3 months */ />
              </option>
            </SelectField>
          </IndentedColumn>
        ) : null}
        <ConfigurableToggleSwitch
          data-element-id="settings-general-queue-delay-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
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
            <BodyText>
              <Trans id="Lw8BDY" /* Delay per queued message (in seconds) */ />
            </BodyText>
            <Field
              data-element-id="settings-general-queue-delay-input"
              type="number"
              min={1}
              max={120}
              variant="insetSelect"
              scale="selectTall"
              rounded="lg"
              layout="plain"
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
