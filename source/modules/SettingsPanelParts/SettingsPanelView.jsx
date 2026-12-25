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
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../state/ApplicationConstants.jsx";
import { chatTitlePrompt, isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { SettingsTitleGenerationModelSelect } from "./SettingsTitleGenerationModelSelect.jsx";
import { SettingsContextSummaryResetButton } from "./SettingsContextSummaryResetButton.jsx";
import { SettingsFinalizeResponseResetButton } from "./SettingsFinalizeResponseResetButton.jsx";
import { SettingsInternalPromptsSideChatModelSelect } from "./SettingsInternalPromptsSideChatModelSelect.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SmallSlateCaptionLight } from "../components/common/SmallSlateCaptionLight.jsx";
import { NestedNote } from "../components/common/NestedNote.jsx";
import { DisclosureGroup } from "../components/common/DisclosureGroup.jsx";
import { Text } from "../components/ui/Text.jsx";
export function SettingsPanelView() {
  const [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true);
  const [titleGenerationSettings, setTitleGenerationSettings] =
    useTitleGenerationSettings({
      prompt: chatTitlePrompt,
      model: "",
    });
  const [contextSummarySettings, setContextSummarySettings] =
    useContextSummarySettings({
      enabled: true,
      prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
    });
  const [finalizeResponseSettings, setFinalizeResponseSettings] =
    useFinalizeResponseSettings({
      prompt: FINALIZE_RESPONSES_PROMPT,
    });
  const [sideChatSettings, setSideChatSettings] = useSideChatSettings({
    model: "",
  });
  const { installedModels } = useInstalledModels();
  const chatRuntimeContext = useChatRuntimeContext();
  return (
    <Stack space="4">
      <SmallSlateCaptionLight>
        {i18n._({
          id: "lO8gYi" /* Manage internal prompts used by TypingMind in various features. */,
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
              id: "2Pa8mz" /* Auto generate title for new chats */,
            })}
            description={i18n._({
              id: "BrM1bb" /* Ask the AI assistant to generate a title based on the first message when starting a new ch... */,
            })}
            enabled={automaticTitle}
            setEnabled={(automaticTitle) => {
              setAutomaticTitle(automaticTitle);
            }}
          />
          {automaticTitle && !chatRuntimeContext.serverHostConfig?.managed ? (
            <NestedNote>
              <SettingsTitleGenerationModelSelect
                modelOptions={installedModels}
                initialValues={titleGenerationSettings}
                onUpdate={(event, fieldValue) =>
                  setTitleGenerationSettings(
                    (previousTitleGenerationSettings) => ({
                      ...previousTitleGenerationSettings,
                      [event]: fieldValue,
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
              id: "-GD4_-" /* Auto summarize long conversations */,
            })}
            description={i18n._({
              id: "Crz3ak" /* Summarize older messages to keep the conversation within model context limits. */,
            })}
            enabled={contextSummarySettings?.enabled ?? true}
            setEnabled={(enabled) => {
              setContextSummarySettings((previousContextSummarySettings) => ({
                ...(previousContextSummarySettings || {
                  prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                }),
                enabled,
              }));
            }}
          />
          {contextSummarySettings?.enabled ? (
            <NestedNote>
              <SettingsContextSummaryResetButton
                initialValues={contextSummarySettings}
                onUpdate={(event, fieldValue) =>
                  setContextSummarySettings(
                    (previousContextSummarySettings) => ({
                      ...(previousContextSummarySettings || {
                        enabled: true,
                        prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                      }),
                      [event]: fieldValue,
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
            <Row gapX="2">
              <CenteredRow w="10" className="h-6" shrinkNone>
                <ChevronRightIcon
                  className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90 dark:text-slate-400"
                  width="16px"
                  height="16px"
                />
              </CenteredRow>
              <Stack
                layout="column"
                tone="strong"
                gap="0.5"
                fullWidth
                leading="5"
              >
                <Text scale="sm" weight="medium">
                  {i18n._({
                    id: "59gGH5" /* Finalize multi-model responses */,
                  })}
                </Text>
                <Text scale="sm" weight="normal" tone="body">
                  {i18n._({
                    id: "AYaPRG" /* The default instruction used when combining all responses of a multi-model chat into a sin... */,
                  })}
                </Text>
              </Stack>
            </Row>
          </summary>
          <NestedNote>
            <SettingsFinalizeResponseResetButton
              initialValues={finalizeResponseSettings}
              onUpdate={(event, fieldValue) =>
                setFinalizeResponseSettings(
                  (previousFinalizeResponseSettings) => ({
                    ...(previousFinalizeResponseSettings || {
                      prompt: FINALIZE_RESPONSES_PROMPT,
                    }),
                    [event]: fieldValue,
                  }),
                )
              }
            />
          </NestedNote>
        </DisclosureGroup>
      ) : null}
      <SettingsInternalPromptsSideChatModelSelect
        modelOptions={installedModels}
        initialValues={sideChatSettings}
        onUpdate={(event, fieldValue) =>
          setSideChatSettings((previousSideChatSettings) => ({
            ...previousSideChatSettings,
            [event]: fieldValue,
          }))
        }
      />
    </Stack>
  );
}
