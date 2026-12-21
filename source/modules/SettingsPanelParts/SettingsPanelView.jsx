import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import {
  useAutomaticTitle,
  useTitleGenerationSettings,
  useContextSummarySettings,
  useFinalizeResponseSettings,
  useSideChatSettings,
} from "../SettingsPanel.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../state/ApplicationConstants.jsx";
import { chatTitlePrompt, isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { SettingsTitleGenerationModelSelectView } from "./SettingsTitleGenerationModelSelectView.jsx";
import { SettingsContextSummaryResetButtonView } from "./SettingsContextSummaryResetButtonView.jsx";
import { SettingsFinalizeResponseResetButtonView } from "./SettingsFinalizeResponseResetButtonView.jsx";
import { SettingsInternalPromptsSideChatModelSelectView } from "./SettingsInternalPromptsSideChatModelSelectView.jsx";
export function SettingsPanelView() {
  let [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true),
    [titleGenerationSettings, setTitleGenerationSettings] =
      useTitleGenerationSettings({
        prompt: chatTitlePrompt,
        model: "",
      }),
    [contextSummarySettings, setContextSummarySettings] =
      useContextSummarySettings({
        enabled: true,
        prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
      }),
    [finalizeResponseSettings, setFinalizeResponseSettings] =
      useFinalizeResponseSettings({
        prompt: FINALIZE_RESPONSES_PROMPT,
      }),
    [sideChatSettings, setSideChatSettings] = useSideChatSettings({
      model: "",
    }),
    { installedModels } = InstalledModelsHook(),
    p = useChatRuntimeContext();
  return (
    <div className="space-y-4">
      <div className="text-xs text-slate-600 dark:text-slate-300">
        {i18n._({
          id: "lO8gYi",
        })}
      </div>
      {isChatFeatureEnabled(
        "useAutoGenerateChatTitle",
        p.serverHostConfig?.chatFeatures,
      ) ? (
        <div>
          <ConfigurableToggleSwitch
            data-element-id="settings-internal-prompts-title-generation-toggle"
            labelOrder="last"
            size="small"
            labelClassName="text-sm font-medium"
            label={i18n._({
              id: "2Pa8mz",
            })}
            description={i18n._({
              id: "BrM1bb",
            })}
            enabled={automaticTitle}
            setEnabled={(e) => {
              setAutomaticTitle(e);
            }}
          />
          {automaticTitle && !p.serverHostConfig?.managed ? (
            <div className="!mt-2 ps-1 ms-12">
              <SettingsTitleGenerationModelSelectView
                modelOptions={installedModels}
                initialValues={titleGenerationSettings}
                onUpdate={(e, t) =>
                  setTitleGenerationSettings((s) => ({
                    ...s,
                    [e]: t,
                  }))
                }
              />
            </div>
          ) : null}
        </div>
      ) : null}
      {p.serverHostConfig?.managed ? null : (
        <div>
          <ConfigurableToggleSwitch
            data-element-id="settings-internal-prompts-context-summary-toggle"
            labelOrder="last"
            size="small"
            labelClassName="text-sm font-medium"
            label={i18n._({
              id: "-GD4_-",
            })}
            description={i18n._({
              id: "Crz3ak",
            })}
            enabled={contextSummarySettings?.enabled ?? true}
            setEnabled={(e) => {
              setContextSummarySettings((t) => ({
                ...(t || {
                  prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                }),
                enabled: e,
              }));
            }}
          />
          {contextSummarySettings?.enabled ? (
            <div className="!mt-2 ps-1 ms-12">
              <SettingsContextSummaryResetButtonView
                initialValues={contextSummarySettings}
                onUpdate={(e, t) =>
                  setContextSummarySettings((s) => ({
                    ...(s || {
                      enabled: true,
                      prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                    }),
                    [e]: t,
                  }))
                }
              />
            </div>
          ) : null}
        </div>
      )}
      {isChatFeatureEnabled("multiModels", p.serverHostConfig?.chatFeatures) ? (
        <details className="group no-marker">
          <summary className="cursor-pointer">
            <div className="flex items-center gap-x-2">
              <div className="flex h-6 w-10 flex-shrink-0 items-center justify-center">
                <ChevronRightIcon
                  className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90 dark:text-slate-400"
                  width="16px"
                  height="16px"
                />
              </div>
              <div className="flex w-full flex-col gap-0.5 text-slate-900 leading-5 dark:text-white">
                <span className="text-sm font-medium">
                  {i18n._({
                    id: "59gGH5",
                  })}
                </span>
                <span className="text-sm font-normal text-slate-600 dark:text-slate-400">
                  {i18n._({
                    id: "AYaPRG",
                  })}
                </span>
              </div>
            </div>
          </summary>
          <div className="!mt-2 ps-1 ms-12">
            <SettingsFinalizeResponseResetButtonView
              initialValues={finalizeResponseSettings}
              onUpdate={(e, t) =>
                setFinalizeResponseSettings((s) => ({
                  ...(s || {
                    prompt: FINALIZE_RESPONSES_PROMPT,
                  }),
                  [e]: t,
                }))
              }
            />
          </div>
        </details>
      ) : null}
      <SettingsInternalPromptsSideChatModelSelectView
        modelOptions={installedModels}
        initialValues={sideChatSettings}
        onUpdate={(e, t) =>
          setSideChatSettings((s) => ({
            ...s,
            [e]: t,
          }))
        }
      />
    </div>
  );
}
