import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import {
  useAutomaticTitle,
  useTitleGenerationSettings,
  useContextSummarySettings,
  useFinalizeResponseSettings,
  useSideChatSettings,
} from "../chat/chatPreferences.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledModels } from "../models/useInstalledModels.js";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../../shared/constants/ApplicationConstants.js";
import { chatTitlePrompt } from "../chat/generation/prompts.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { i18n } from "@lingui/core";
import { SettingsTitleGenerationModelSelect } from "./SettingsTitleGenerationModelSelect.jsx";
import { SettingsContextSummaryResetButton } from "./SettingsContextSummaryResetButton.jsx";
import { SettingsFinalizeResponseResetButton } from "./SettingsFinalizeResponseResetButton.jsx";
import { SettingsInternalPromptsSideChatModelSelect } from "./SettingsInternalPromptsSideChatModelSelect.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SmallSlateCaptionLight } from "../../shared/ui/common/SmallSlateCaptionLight.jsx";
import { NestedNote } from "../../shared/ui/common/NestedNote.jsx";
import { DisclosureGroup } from "../../shared/ui/common/DisclosureGroup.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import {
  FinalizeMultiModelResponsesSection,
  SettingsPanelChevron,
} from "./SettingsPanelViewElements.jsx";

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
                <SettingsPanelChevron width="16px" height="16px" />
              </CenteredRow>
              <FinalizeMultiModelResponsesSection>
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
              </FinalizeMultiModelResponsesSection>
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
