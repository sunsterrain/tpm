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
import { Stack } from "../components/ui/Stack.jsx";
import { SmallSlateCaptionLight } from "../components/common/SmallSlateCaptionLight.jsx";
import { NestedNote } from "../components/common/NestedNote.jsx";
import { DisclosureGroup } from "../components/common/DisclosureGroup.jsx";
import { Text } from "../components/ui/Text.jsx";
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
    chatRuntimeContext = useChatRuntimeContext();
  return (
    <Stack space="4">
      <SmallSlateCaptionLight>
        {i18n._({
          id: "lO8gYi",
        })}
      </SmallSlateCaptionLight>
      {isChatFeatureEnabled(
        "useAutoGenerateChatTitle",
        chatRuntimeContext.serverHostConfig?.chatFeatures,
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
            setEnabled={(automaticTitle2) => {
              setAutomaticTitle(automaticTitle2);
            }}
          />
          {automaticTitle && !chatRuntimeContext.serverHostConfig?.managed ? (
            <NestedNote>
              <SettingsTitleGenerationModelSelectView
                modelOptions={installedModels}
                initialValues={titleGenerationSettings}
                onUpdate={(event, value) =>
                  setTitleGenerationSettings(
                    (previousTitleGenerationSettings) => ({
                      ...previousTitleGenerationSettings,
                      [event]: value,
                    }),
                  )
                }
              />
            </NestedNote>
          ) : null}
        </div>
      ) : null}
      {chatRuntimeContext.serverHostConfig?.managed ? null : (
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
            setEnabled={(value) => {
              setContextSummarySettings((previousContextSummarySettings) => ({
                ...(previousContextSummarySettings || {
                  prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                }),
                enabled: value,
              }));
            }}
          />
          {contextSummarySettings?.enabled ? (
            <NestedNote>
              <SettingsContextSummaryResetButtonView
                initialValues={contextSummarySettings}
                onUpdate={(event, value) =>
                  setContextSummarySettings(
                    (previousContextSummarySettings) => ({
                      ...(previousContextSummarySettings || {
                        enabled: true,
                        prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                      }),
                      [event]: value,
                    }),
                  )
                }
              />
            </NestedNote>
          ) : null}
        </div>
      )}
      {isChatFeatureEnabled(
        "multiModels",
        chatRuntimeContext.serverHostConfig?.chatFeatures,
      ) ? (
        <DisclosureGroup>
          <summary className="cursor-pointer">
            <Stack layout="row" align="center" gapX="2">
              <Stack
                layout="row"
                className="h-6 w-10"
                shrinkNone
                align="center"
                justify="center"
              >
                <ChevronRightIcon
                  className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90 dark:text-slate-400"
                  width="16px"
                  height="16px"
                />
              </Stack>
              <div className="flex w-full flex-col gap-0.5 text-slate-900 leading-5 dark:text-white">
                <Text scale="sm" weight="medium">
                  {i18n._({
                    id: "59gGH5",
                  })}
                </Text>
                <Text scale="sm" className="font-normal" tone="body">
                  {i18n._({
                    id: "AYaPRG",
                  })}
                </Text>
              </div>
            </Stack>
          </summary>
          <NestedNote>
            <SettingsFinalizeResponseResetButtonView
              initialValues={finalizeResponseSettings}
              onUpdate={(event, value) =>
                setFinalizeResponseSettings(
                  (previousFinalizeResponseSettings) => ({
                    ...(previousFinalizeResponseSettings || {
                      prompt: FINALIZE_RESPONSES_PROMPT,
                    }),
                    [event]: value,
                  }),
                )
              }
            />
          </NestedNote>
        </DisclosureGroup>
      ) : null}
      <SettingsInternalPromptsSideChatModelSelectView
        modelOptions={installedModels}
        initialValues={sideChatSettings}
        onUpdate={(event, value) =>
          setSideChatSettings((previousSideChatSettings) => ({
            ...previousSideChatSettings,
            [event]: value,
          }))
        }
      />
    </Stack>
  );
}
