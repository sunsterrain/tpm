import { type FieldProps, Field } from "../../../shared/ui/Field.tsx";
import type { Translate } from "../../../shared/types";
import { AgentAvatarField } from "./AgentAvatarField.tsx";
import { AgentInstructionField } from "./AgentInstructionField.tsx";

import { PromptTagsInput } from "../PromptTagsInput.tsx";
import { Trans } from "@lingui/react";

import { CaptionedHeading } from "../../../shared/ui/common/CaptionedHeading.tsx";
import { AgentTextArea } from "../ui/AgentTextArea.tsx";

import type { Dispatch, KeyboardEvent, ReactNode, RefObject, SetStateAction } from "react";

interface AgentIdentityProps {
  agentEditorRenderers: any;
  inputRef: RefObject<HTMLInputElement | null>;
  translate: Translate;
  handleKeyDown: (event: KeyboardEvent<any>) => void;
  agentTitle: string;
  setAgentTitle: Dispatch<SetStateAction<string>>;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  renderFieldset: (fieldName: string) => ReactNode;
  characterDescription: string;
  setCharacterDescription: Dispatch<SetStateAction<string>>;
  tags: { id: string; name: string }[];
  setTags: (next: any) => void;
  suggestions: { id: string; name: string }[];
  avatarURL: string;
  isAvatarUploading: boolean;
  isAvatarShuffling: boolean;
  setIsAvatarShuffling: Dispatch<SetStateAction<boolean>>;
  setAvatarURL: Dispatch<SetStateAction<string>>;
  setIsAvatarUploading: Dispatch<SetStateAction<boolean>>;
  uploadAvatarAsPublic: boolean;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  instruction: string;
  renderBadgeLabel: (label: string) => ReactNode;
  showOrgUserVisibilityLabel: boolean;
  setInstruction: Dispatch<SetStateAction<string>>;
  isOrgAdmin: boolean;
  overrideSystemInstruction: boolean;
  setOverrideSystemInstruction: Dispatch<SetStateAction<boolean>>;
}

export function AgentIdentity({
  agentEditorRenderers,
  inputRef,
  translate,
  handleKeyDown,
  agentTitle,
  setAgentTitle,
  isGeneratingFields,
  isUpdating,
  renderFieldset,
  characterDescription,
  setCharacterDescription,
  tags,
  setTags,
  suggestions,
  avatarURL,
  isAvatarUploading,
  isAvatarShuffling,
  setIsAvatarShuffling,
  setAvatarURL,
  setIsAvatarUploading,
  uploadAvatarAsPublic,
  textareaRef,
  instruction,
  renderBadgeLabel,
  showOrgUserVisibilityLabel,
  setInstruction,
  isOrgAdmin,
  overrideSystemInstruction,
  setOverrideSystemInstruction,
}: AgentIdentityProps) {
  return (
    <section className="h-full py-3">
      <div className="mx-3">
        {agentEditorRenderers({
          sectionCode: "general-information",
          autoFocusedRef: inputRef,
          title: translate("General information"),
          isOpenByDefault: true,
          children: (
            <>
              <div className="space-y-2">
                <div data-element-id="ai-characters-title" className="font-medium">
                  <Trans id="Name" /> <span className="text-red-500">*</span>
                </div>
                <AiCharactersTitle
                  data-element-id="ai-characters-title-input"
                  onKeyDown={handleKeyDown}
                  ref={inputRef}
                  type="text"
                  placeholder={translate("E.g., Life Coach")}
                  value={agentTitle}
                  onChange={(event) => setAgentTitle(event.target.value)}
                  disabled={isGeneratingFields || isUpdating}
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center gap-4">
                  <CaptionedHeading
                    data-element-id="ai-characters-description"
                    title={<Trans id="Description" />}
                    caption={
                      <Trans id="Describe what the AI agent does for the user. This is for the user's information only and will NOT be included in the agent's system instruction." />
                    }
                  />
                  <div>{renderFieldset("description")}</div>
                </div>
                <AgentTextArea
                  data-element-id="ai-characters-description-input"
                  disabled={isGeneratingFields || isUpdating}
                  rows={2}
                  placeholder={translate(
                    "E.g., A life coach who can help you set and achieve personal and professional goals.",
                  )}
                  value={characterDescription}
                  onChange={(event) => setCharacterDescription(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <CaptionedHeading
                  data-element-id="ai-characters-description"
                  title={<Trans id="Categories (Optional)" />}
                  caption={
                    <Trans id="Help you organize your AI agents. You can assign an AI agent to multiple categories." />
                  }
                />
                <div>
                  <PromptTagsInput
                    data-element-id="agents-editor-categories-input"
                    tags={tags}
                    setTags={setTags}
                    allowNew={true}
                    newTagText={translate("Create new category")}
                    suggestions={suggestions}
                    placeholder={translate("Enter categories or create new one")}
                  />
                </div>
              </div>
              <AgentAvatarField
                avatarURL={avatarURL}
                isAvatarUploading={isAvatarUploading}
                isAvatarShuffling={isAvatarShuffling}
                isGeneratingFields={isGeneratingFields}
                isUpdating={isUpdating}
                setIsAvatarShuffling={setIsAvatarShuffling}
                setAvatarURL={setAvatarURL}
                translate={translate}
                setIsAvatarUploading={setIsAvatarUploading}
                uploadAvatarAsPublic={uploadAvatarAsPublic}
              />
            </>
          ),
        })}
        {agentEditorRenderers({
          sectionCode: "system-instruction",
          autoFocusedRef: textareaRef,
          title: translate("System instruction"),
          isRequiredSection: true,
          isOpenByDefault: true,
          indicator: () => {
            if (instruction?.length > 0)
              return renderBadgeLabel(
                translate("{instructionLength, plural, one {# character} other {# characters}}", {
                  instructionLength: instruction.length,
                }),
              );
          },
          children: (
            <AgentInstructionField
              showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
              renderFieldset={renderFieldset}
              textareaRef={textareaRef}
              isGeneratingFields={isGeneratingFields}
              isUpdating={isUpdating}
              translate={translate}
              instruction={instruction}
              setInstruction={setInstruction}
              handleKeyDown={handleKeyDown}
              isOrgAdmin={isOrgAdmin}
              overrideSystemInstruction={overrideSystemInstruction}
              setOverrideSystemInstruction={setOverrideSystemInstruction}
            />
          ),
        })}
      </div>
    </section>
  );
}

function AiCharactersTitle(props: FieldProps) {
  return (
    <Field
      scale="roomy"
      layout="animated"
      className="rounded-md border border-gray-300 dark:border-gray-500 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700 dark:focus:border-blue-500"
      {...props}
    />
  );
}
