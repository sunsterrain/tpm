import { CompactSettingToggle } from "../../shared/ui/CompactSettingToggle.tsx";
import {
  useAutomaticTitle,
  useTitleGenerationSettings,
  useContextSummarySettings,
  useFinalizeResponseSettings,
  useSideChatSettings,
} from "../chat/chatPreferences.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useInstalledModels } from "../models/useInstalledModels.ts";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../../shared/constants/ApplicationConstants.ts";
import { chatTitlePrompt } from "../chat/generation/prompts.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { i18n } from "@lingui/core";
import { TitleGenerationSettings } from "./TitleGenerationSettings.tsx";
import { ContextSummarySettings } from "./ContextSummarySettings.tsx";
import { FinalizeInstructionField } from "./FinalizeInstructionField.tsx";
import { SideChatModelField } from "./SideChatModelField.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { NestedNote } from "./ui/NestedNote.tsx";
import { DisclosureGroup } from "../../shared/ui/common/DisclosureGroup.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

function SettingsPanelChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90 dark:text-slate-400"
      {...props}
    />
  );
}

function FinalizeMultiModelResponsesSection(props: StackProps) {
  return <Stack layout="column" tone="strong" gap="0.5" fullWidth leading="5" {...props} />;
}

export function SettingsPanelView() {
  const [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true);
  const [titleGenerationSettings, setTitleGenerationSettings] = useTitleGenerationSettings({
    prompt: chatTitlePrompt,
    model: "",
  });
  const [contextSummarySettings, setContextSummarySettings] = useContextSummarySettings({
    enabled: true,
    prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
  });
  const [finalizeResponseSettings, setFinalizeResponseSettings] = useFinalizeResponseSettings({
    prompt: FINALIZE_RESPONSES_PROMPT,
  });
  const [sideChatSettings, setSideChatSettings] = useSideChatSettings({
    model: "",
  });
  const { installedModels } = useInstalledModels();
  const chatRuntimeContext = useChatRuntimeContext();
  return (
    <Stack space="4">
      <Text as="div" scale="xs" tone="bodyLight">
        {i18n._({
          id: "lO8gYi" /* Manage internal prompts used by TypingMind in various features. */,
        })}
      </Text>
      {isChatFeatureEnabled(
        "useAutoGenerateChatTitle",
        chatRuntimeContext.serverHostConfig?.chatFeatures,
      ) ? (
        <div>
          <CompactSettingToggle
            data-element-id="settings-internal-prompts-title-generation-toggle"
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
              <TitleGenerationSettings
                modelOptions={installedModels}
                initialValues={titleGenerationSettings}
                onUpdate={(event, fieldValue) =>
                  setTitleGenerationSettings((previousTitleGenerationSettings) => ({
                    ...previousTitleGenerationSettings,
                    [event]: fieldValue,
                  }))
                }
              />
            </NestedNote>
          ) : null}
        </div>
      ) : null}
      {chatRuntimeContext.serverHostConfig?.managed ? null : (
        <div>
          <CompactSettingToggle
            data-element-id="settings-internal-prompts-context-summary-toggle"
            label={i18n._({
              id: "-GD4_-" /* Auto summarize long conversations */,
            })}
            description={i18n._({
              id: "Crz3ak" /* Summarize older messages to keep the conversation within model context limits. */,
            })}
            enabled={contextSummarySettings?.enabled ?? true}
            setEnabled={(enabled) => {
              setContextSummarySettings((previousContextSummarySettings: any) => ({
                ...(previousContextSummarySettings || {
                  prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                }),
                enabled,
              }));
            }}
          />
          {contextSummarySettings?.enabled ? (
            <NestedNote>
              <ContextSummarySettings
                initialValues={contextSummarySettings}
                onUpdate={(event, fieldValue) =>
                  setContextSummarySettings((previousContextSummarySettings) => ({
                    ...(previousContextSummarySettings || {
                      enabled: true,
                      prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
                    }),
                    [event]: fieldValue,
                  }))
                }
              />
            </NestedNote>
          ) : null}
        </div>
      )}
      {isChatFeatureEnabled("multiModels", chatRuntimeContext.serverHostConfig?.chatFeatures) ? (
        <DisclosureGroup>
          <Text as="summary" cursor="pointer">
            <Row gapX="2">
              <CenteredRow w="10" h="6" shrinkNone>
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
          </Text>
          <NestedNote>
            <FinalizeInstructionField
              initialValues={finalizeResponseSettings}
              onUpdate={(event, fieldValue) =>
                setFinalizeResponseSettings((previousFinalizeResponseSettings) => ({
                  ...(previousFinalizeResponseSettings || {
                    prompt: FINALIZE_RESPONSES_PROMPT,
                  }),
                  [event]: fieldValue,
                }))
              }
            />
          </NestedNote>
        </DisclosureGroup>
      ) : null}
      <SideChatModelField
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
