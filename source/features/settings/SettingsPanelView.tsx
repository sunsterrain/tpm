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

import { NestedNote } from "./ui/NestedNote.tsx";
import { DisclosureGroup } from "../../shared/ui/common/DisclosureGroup.tsx";

import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";

import type { ComponentProps } from "react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

function SettingsPanelChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90 dark:text-slate-400"
      {...props}
    />
  );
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
    <div className="space-y-4">
      <div className="text-xs text-slate-600 dark:text-slate-300">
        {i18n._("Manage internal prompts used by TypingMind in various features.")}
      </div>
      {isChatFeatureEnabled(
        "useAutoGenerateChatTitle",
        chatRuntimeContext.serverHostConfig?.chatFeatures,
      ) ? (
        <div>
          <CompactSettingToggle
            data-element-id="settings-internal-prompts-title-generation-toggle"
            label={i18n._("Auto generate title for new chats")}
            description={i18n._(
              "Ask the AI assistant to generate a title based on the first message when starting a new chat. This will consume more tokens used in the first message. (All subsequent message tokens will not be affected).",
            )}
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
            label={i18n._("Auto summarize long conversations")}
            description={i18n._(
              "Summarize older messages to keep the conversation within model context limits.",
            )}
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
          <summary className="cursor-pointer">
            <div className="flex items-center gap-x-2">
              <div className="flex items-center justify-center w-10 h-6 flex-shrink-0">
                <SettingsPanelChevron width="16px" height="16px" />
              </div>
              <div className="flex flex-col text-slate-900 dark:text-white gap-0.5 w-full leading-5">
                <span className="text-sm font-medium">
                  {i18n._("Finalize multi-model responses")}
                </span>
                <HelpText as="span" className="font-normal">
                  {i18n._(
                    "The default instruction used when combining all responses of a multi-model chat into a single final response. You can also adjust it each time you finalize.",
                  )}
                </HelpText>
              </div>
            </div>
          </summary>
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
    </div>
  );
}
