import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useSearchEngine, useSoundMode, useEnterToSend, useReopenPreviousChat, useAutoArchiveOldChats, useAutoDeleteArchivedChats, useQueueDelaySeconds, ChatUtilitiesApi, ConfigurableToggleSwitchApi, LinguiCore, LinguiReact } from "../SettingsPanel.jsx";
import * as React from "react";
export function SettingsGeneralSoundNotificationsToggleView({
  showSuggestKeywords = true
}) {
  let [searchEngine, setSearchEngine] = useSearchEngine("google"),
    [soundMode, setSoundMode] = useSoundMode(true),
    [enterToSend, setEnterToSend] = useEnterToSend(true),
    [reopenPreviousChat, setReopenPreviousChat] = useReopenPreviousChat(false),
    [autoArchiveOldChats, setAutoArchiveOldChats] = useAutoArchiveOldChats(""),
    [autoDeleteArchivedChats, setAutoDeleteArchivedChats] = useAutoDeleteArchivedChats(""),
    [queueDelaySeconds, setQueueDelaySeconds] = useQueueDelaySeconds(ChatUtilitiesApi.FA);
  return (0, React.useMemo)(() => !["google", "ddg", "bing", "brave"].includes(searchEngine), [searchEngine]), <div>
        {<div className={"space-y-4"}>
            {[<ConfigurableToggleSwitch data-element-id={"settings-general-sound-notifications-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "Sb94-G"
      })} description={LinguiCore.f._({
        id: "47jGM_"
      })} enabled={soundMode} setEnabled={e => {
        setSoundMode(e);
      }} />, <ConfigurableToggleSwitch data-element-id={"settings-general-enter-to-send-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "hOnuPw"
      })} description={LinguiCore.f._({
        id: "RU4eGq"
      })} enabled={enterToSend} setEnabled={e => {
        setEnterToSend(e);
      }} />, <ConfigurableToggleSwitch data-element-id={"settings-general-reopen-chat-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "yjKqG9"
      })} description={LinguiCore.f._({
        id: "NL1iX0"
      })} enabled={reopenPreviousChat} setEnabled={e => {
        setReopenPreviousChat(e);
      }} />, <ConfigurableToggleSwitch data-element-id={"settings-general-auto-archive-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "Tppod2"
      })} description={LinguiCore.f._({
        id: "4iqlgG"
      })} enabled={!!autoArchiveOldChats} setEnabled={e => {
        setAutoArchiveOldChats(e ? 24 : "");
      }} />, autoArchiveOldChats ? <div className={"ps-12 ms-1 space-y-1"}>
                  {[<div className={"text-sm text-slate-900 dark:text-white"}>
                      {<LinguiReact.O id={"WAOQ5J"} />}
                    </div>, <select data-element-id={"settings-general-auto-archive-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={autoArchiveOldChats} onChange={e => {
          setAutoArchiveOldChats(Number(e.target.value));
        }}>
                      {[<option value={24}>{<LinguiReact.O id={"VaA9mu"} />}</option>, <option value={48}>{<LinguiReact.O id={"UtXEjp"} />}</option>, <option value={72}>{<LinguiReact.O id={"7ZrpGs"} />}</option>, <option value={168}>{<LinguiReact.O id={"3vtzIH"} />}</option>, <option value={336}>{<LinguiReact.O id={"O2B4EJ"} />}</option>, <option value={504}>{<LinguiReact.O id={"B_1Qzd"} />}</option>, <option value={720}>{<LinguiReact.O id={"voMgY-"} />}</option>, <option value={1440}>{<LinguiReact.O id={"HCLj1r"} />}</option>, <option value={2160}>{<LinguiReact.O id={"x1VeBD"} />}</option>]}
                    </select>]}
                </div> : null, <ConfigurableToggleSwitch data-element-id={"settings-general-auto-delete-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "-ZWSxY"
      })} description={LinguiCore.f._({
        id: "OSt5XJ"
      })} enabled={!!autoDeleteArchivedChats} setEnabled={e => {
        setAutoDeleteArchivedChats(e ? 24 : "");
      }} />, autoDeleteArchivedChats ? <div className={"ps-12 ms-1 space-y-1"}>
                  {[<div className={"text-sm text-slate-900 dark:text-white"}>
                      {<LinguiReact.O id={"tN5-68"} />}
                    </div>, <select data-element-id={"settings-general-auto-delete-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={autoDeleteArchivedChats} onChange={e => {
          setAutoDeleteArchivedChats(Number(e.target.value));
        }}>
                      {[<option value={24}>{<LinguiReact.O id={"VaA9mu"} />}</option>, <option value={48}>{<LinguiReact.O id={"UtXEjp"} />}</option>, <option value={72}>{<LinguiReact.O id={"7ZrpGs"} />}</option>, <option value={168}>{<LinguiReact.O id={"3vtzIH"} />}</option>, <option value={336}>{<LinguiReact.O id={"O2B4EJ"} />}</option>, <option value={504}>{<LinguiReact.O id={"B_1Qzd"} />}</option>, <option value={720}>{<LinguiReact.O id={"voMgY-"} />}</option>, <option value={1440}>{<LinguiReact.O id={"HCLj1r"} />}</option>, <option value={2160}>{<LinguiReact.O id={"x1VeBD"} />}</option>]}
                    </select>]}
                </div> : null, <ConfigurableToggleSwitch data-element-id={"settings-general-queue-delay-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "XOBOrl"
      })} description={LinguiCore.f._({
        id: "K1zjJf"
      })} enabled={!!parseInt(queueDelaySeconds)} setEnabled={e => {
        setQueueDelaySeconds(e ? ChatUtilitiesApi.FA : 0);
      }} />, parseInt(queueDelaySeconds) ? <div className={"ps-12 ms-1 space-y-1"}>
                  {[<div className={"text-sm text-slate-900 dark:text-white"}>
                      {<LinguiReact.O id={"Lw8BDY"} />}
                    </div>, <input data-element-id={"settings-general-queue-delay-input"} type={"number"} min={1} max={120} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={queueDelaySeconds} onChange={e => {
          setQueueDelaySeconds(e.target.value);
        }} />]}
                </div> : null]}
          </div>}
      </div>;
}
