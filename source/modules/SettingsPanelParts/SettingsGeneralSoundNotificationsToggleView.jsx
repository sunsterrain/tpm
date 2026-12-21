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
      <div className="space-y-4">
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
          setEnabled={(e) => {
            setSoundMode(e);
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
          setEnabled={(e) => {
            setEnterToSend(e);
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
          setEnabled={(e) => {
            setReopenPreviousChat(e);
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
          setEnabled={(e) => {
            setAutoArchiveOldChats(e ? 24 : "");
          }}
        />
        {autoArchiveOldChats ? (
          <div className="ps-12 ms-1 space-y-1">
            <div className="text-sm text-slate-900 dark:text-white">
              <Trans id="WAOQ5J" />
            </div>
            <select
              data-element-id="settings-general-auto-archive-select"
              className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
              value={autoArchiveOldChats}
              onChange={(e) => {
                setAutoArchiveOldChats(Number(e.target.value));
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
            </select>
          </div>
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
          setEnabled={(e) => {
            setAutoDeleteArchivedChats(e ? 24 : "");
          }}
        />
        {autoDeleteArchivedChats ? (
          <div className="ps-12 ms-1 space-y-1">
            <div className="text-sm text-slate-900 dark:text-white">
              <Trans id="tN5-68" />
            </div>
            <select
              data-element-id="settings-general-auto-delete-select"
              className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
              value={autoDeleteArchivedChats}
              onChange={(e) => {
                setAutoDeleteArchivedChats(Number(e.target.value));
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
            </select>
          </div>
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
          setEnabled={(e) => {
            setQueueDelaySeconds(e ? DEFAULT_QUEUE_DELAY_SECONDS : 0);
          }}
        />
        {parseInt(queueDelaySeconds) ? (
          <div className="ps-12 ms-1 space-y-1">
            <div className="text-sm text-slate-900 dark:text-white">
              <Trans id="Lw8BDY" />
            </div>
            <input
              data-element-id="settings-general-queue-delay-input"
              type="number"
              min={1}
              max={120}
              className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
              value={queueDelaySeconds}
              onChange={(e) => {
                setQueueDelaySeconds(e.target.value);
              }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
