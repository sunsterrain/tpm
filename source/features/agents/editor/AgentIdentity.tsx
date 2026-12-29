import type { Translate } from "../../../shared/types";
import { AgentAvatarField } from "./AgentAvatarField.tsx";
import { AgentInstructionField } from "./AgentInstructionField.tsx";

import { PromptTagsInput } from "../PromptTagsInput.tsx";
import { Trans } from "@lingui/react";

import { Stack } from "../../../shared/ui/Stack.tsx";

import { SplitRow } from "../../../shared/ui/SplitRow.tsx";

import { Text } from "../../../shared/ui/Text.tsx";
import { CaptionedHeading } from "../../../shared/ui/common/CaptionedHeading.tsx";
import { AgentTextArea } from "../ui/AgentTextArea.tsx";
import { AiCharactersTitle } from "./AgentIdentityElements.tsx";
import type { Dispatch, KeyboardEvent, ReactNode, RefObject, SetStateAction } from "react";

interface AgentIdentityProps {
  agentEditorRenderers: any;
  inputRef: RefObject<HTMLInputElement | null>;
  _: Translate;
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
  _,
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
    <Stack as="section" fullHeight py="3">
      <Stack mx="3">
        {agentEditorRenderers({
          sectionCode: "general-information",
          autoFocusedRef: inputRef,
          title: _({
            id: "a-arkZ" /* General information */,
          }),
          isOpenByDefault: true,
          children: (
            <>
              <Stack space="2">
                <Stack data-element-id="ai-characters-title" weight="medium">
                  <Trans id="6YtxFj" /* Name */ /> <Text tone="error">*</Text>
                </Stack>
                <AiCharactersTitle
                  data-element-id="ai-characters-title-input"
                  onKeyDown={handleKeyDown}
                  ref={inputRef}
                  type="text"
                  placeholder={_({
                    id: "TzYT6y" /* E.g., Life Coach */,
                  })}
                  value={agentTitle}
                  onChange={(event) => setAgentTitle(event.target.value)}
                  disabled={isGeneratingFields || isUpdating}
                />
              </Stack>
              <Stack space="2">
                <SplitRow gap="4">
                  <CaptionedHeading
                    data-element-id="ai-characters-description"
                    title={<Trans id="Nu4oKW" /* Description */ />}
                    caption={
                      <Trans
                        id="w3qvqD" /* Describe what the AI agent does for the user. This is for the user's information only and... */
                      />
                    }
                  />
                  <div>{renderFieldset("description")}</div>
                </SplitRow>
                <AgentTextArea
                  data-element-id="ai-characters-description-input"
                  disabled={isGeneratingFields || isUpdating}
                  rows={2}
                  placeholder={_({
                    id: "XBquZG" /* E.g., A life coach who can help you set and achieve personal and professional goals. */,
                  })}
                  value={characterDescription}
                  onChange={(event) => setCharacterDescription(event.target.value)}
                />
              </Stack>
              <Stack space="2">
                <CaptionedHeading
                  data-element-id="ai-characters-description"
                  title={<Trans id="vweTgW" /* Categories (Optional) */ />}
                  caption={
                    <Trans
                      id="Hb1otQ" /* Help you organize your AI agents. You can assign an AI agent to multiple categories. */
                    />
                  }
                />
                <div>
                  <PromptTagsInput
                    data-element-id="agents-editor-categories-input"
                    tags={tags}
                    setTags={setTags}
                    allowNew={true}
                    newTagText={_({
                      id: "Z3mBOA" /* Create new category */,
                    })}
                    suggestions={suggestions}
                    placeholder={_({
                      id: "17SKb6" /* Enter categories or create new one */,
                    })}
                  />
                </div>
              </Stack>
              <AgentAvatarField
                avatarURL={avatarURL}
                isAvatarUploading={isAvatarUploading}
                isAvatarShuffling={isAvatarShuffling}
                isGeneratingFields={isGeneratingFields}
                isUpdating={isUpdating}
                setIsAvatarShuffling={setIsAvatarShuffling}
                setAvatarURL={setAvatarURL}
                _={_}
                setIsAvatarUploading={setIsAvatarUploading}
                uploadAvatarAsPublic={uploadAvatarAsPublic}
              />
            </>
          ),
        })}
        {agentEditorRenderers({
          sectionCode: "system-instruction",
          autoFocusedRef: textareaRef,
          title: _({
            id: "WUMeSt" /* System instruction */,
          }),
          isRequiredSection: true,
          isOpenByDefault: true,
          indicator: () => {
            if (instruction?.length > 0)
              return renderBadgeLabel(
                _({
                  id: "G16TnL" /* {instructionLength} characters */,
                  values: {
                    instructionLength: instruction.length,
                  },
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
              _={_}
              instruction={instruction}
              setInstruction={setInstruction}
              handleKeyDown={handleKeyDown}
              isOrgAdmin={isOrgAdmin}
              overrideSystemInstruction={overrideSystemInstruction}
              setOverrideSystemInstruction={setOverrideSystemInstruction}
            />
          ),
        })}
      </Stack>
    </Stack>
  );
}
