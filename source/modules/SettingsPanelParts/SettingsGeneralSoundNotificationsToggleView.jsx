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
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { IndentedColumn } from "../components/common/IndentedColumn.jsx";
import { BodyText } from "../components/common/BodyText.jsx";
import { Field } from "../components/ui/Field.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
export function SettingsGeneralSoundNotificationsToggleView({
  showSuggestKeywords = true,
}) {
  let [searchEngine, setSearchEngine] = useSearchEngine("google"),
    [soundMode, setSoundMode] = useSoundMode(true),
    [enterToSend, setEnterToSend] = useEnterToSend(true),
    [reopenPreviousChat, setReopenPreviousChat] = useReopenPreviousChat(false),
    [autoArchiveOldChats, setAutoArchiveOldChats] = useAutoArchiveOldChats(""),
    [autoDeleteArchivedChats, setAutoDeleteArchivedChats] =
      useAutoDeleteArchivedChats(""),
    [queueDelaySeconds, setQueueDelaySeconds] = useQueueDelaySeconds(
      DEFAULT_QUEUE_DELAY_SECONDS,
    );
  React.useMemo(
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
            id: "Sb94-G",
          })}
          description={i18n._({
            id: "47jGM_",
          })}
          enabled={soundMode}
          setEnabled={(soundMode2) => {
            setSoundMode(soundMode2);
          }}
        />
        <ConfigurableToggleSwitch
          data-element-id="settings-general-enter-to-send-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "hOnuPw",
          })}
          description={i18n._({
            id: "RU4eGq",
          })}
          enabled={enterToSend}
          setEnabled={(enterToSend2) => {
            setEnterToSend(enterToSend2);
          }}
        />
        <ConfigurableToggleSwitch
          data-element-id="settings-general-reopen-chat-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "yjKqG9",
          })}
          description={i18n._({
            id: "NL1iX0",
          })}
          enabled={reopenPreviousChat}
          setEnabled={(reopenPreviousChat2) => {
            setReopenPreviousChat(reopenPreviousChat2);
          }}
        />
        <ConfigurableToggleSwitch
          data-element-id="settings-general-auto-archive-toggle"
          labelOrder="last"
          size="small"
          labelClassName="text-sm font-medium"
          label={i18n._({
            id: "Tppod2",
          })}
          description={i18n._({
            id: "4iqlgG",
          })}
          enabled={!!autoArchiveOldChats}
          setEnabled={(value) => {
            setAutoArchiveOldChats(value ? 24 : "");
          }}
        />
        {autoArchiveOldChats ? (
          <IndentedColumn>
            <BodyText>
              <Trans id="WAOQ5J" />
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
                <Trans id="VaA9mu" />
              </option>
              <option value={48}>
                <Trans id="UtXEjp" />
              </option>
              <option value={72}>
                <Trans id="7ZrpGs" />
              </option>
              <option value={168}>
                <Trans id="3vtzIH" />
              </option>
              <option value={336}>
                <Trans id="O2B4EJ" />
              </option>
              <option value={504}>
                <Trans id="B_1Qzd" />
              </option>
              <option value={720}>
                <Trans id="voMgY-" />
              </option>
              <option value={1440}>
                <Trans id="HCLj1r" />
              </option>
              <option value={2160}>
                <Trans id="x1VeBD" />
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
            id: "-ZWSxY",
          })}
          description={i18n._({
            id: "OSt5XJ",
          })}
          enabled={!!autoDeleteArchivedChats}
          setEnabled={(value) => {
            setAutoDeleteArchivedChats(value ? 24 : "");
          }}
        />
        {autoDeleteArchivedChats ? (
          <IndentedColumn>
            <BodyText>
              <Trans id="tN5-68" />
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
                <Trans id="VaA9mu" />
              </option>
              <option value={48}>
                <Trans id="UtXEjp" />
              </option>
              <option value={72}>
                <Trans id="7ZrpGs" />
              </option>
              <option value={168}>
                <Trans id="3vtzIH" />
              </option>
              <option value={336}>
                <Trans id="O2B4EJ" />
              </option>
              <option value={504}>
                <Trans id="B_1Qzd" />
              </option>
              <option value={720}>
                <Trans id="voMgY-" />
              </option>
              <option value={1440}>
                <Trans id="HCLj1r" />
              </option>
              <option value={2160}>
                <Trans id="x1VeBD" />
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
            id: "XOBOrl",
          })}
          description={i18n._({
            id: "K1zjJf",
          })}
          enabled={!!parseInt(queueDelaySeconds)}
          setEnabled={(value) => {
            setQueueDelaySeconds(value ? DEFAULT_QUEUE_DELAY_SECONDS : 0);
          }}
        />
        {parseInt(queueDelaySeconds) ? (
          <IndentedColumn>
            <BodyText>
              <Trans id="Lw8BDY" />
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
