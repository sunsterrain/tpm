import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { ShuffleIcon } from "../../../shared/icons/ShuffleIcon.jsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.jsx";
import { pickRandomAvatarUrl } from "../agentsPageHelpers.js";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { PencilLineIcon } from "../../../services/storage/ChatStorage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { PromptTagsInput } from "../PromptTagsInput.jsx";
import { Trans } from "@lingui/react";
import { Menu, MenuItem } from "@headlessui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { GrayCaptionBlock } from "../../../shared/ui/common/GrayCaptionBlock.jsx";
import { OrangeNote } from "../../../shared/ui/common/OrangeNote.jsx";
import { CaptionedHeading } from "../../../shared/ui/common/CaptionedHeading.jsx";
import { AgentTextArea } from "../../../shared/ui/fields/AgentTextArea.jsx";
import {
  AgentsEditorAvatarButton,
  AgentsEditorAvatarMenu,
  AgentsEditorAvatarRotateMenuItem,
  AiCharactersPictureurlInput,
  AiCharactersSystemInstructionTextArea,
  AiCharactersTitle,
  CharactersSection,
  IconUploadOverlay,
  RotateAvatarCard,
} from "./AgentIdentityElements.jsx";

export function AgentIdentity({
  agentEditorRenderers,
  inputRef,
  _,
  handleKeyDown,
  characterTitle,
  setState,
  agentEditorStateFlag,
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
  handleLoadingStateChanged,
  uploadAvatarAsPublic,
  textareaRef,
  instruction,
  renderSpan,
  showOrgUserVisibilityLabel,
  setInstruction,
  isOrgAdmin,
  enabled,
  setEnabled,
}) {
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
                  value={characterTitle}
                  onChange={(event) => setState(event.target.value)}
                  disabled={agentEditorStateFlag || isUpdating}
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
                  disabled={agentEditorStateFlag || isUpdating}
                  rows={2}
                  placeholder={_({
                    id: "XBquZG" /* E.g., A life coach who can help you set and achieve personal and professional goals. */,
                  })}
                  value={characterDescription}
                  onChange={(event) =>
                    setCharacterDescription(event.target.value)
                  }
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
              <Row justify="start" gap="2" fullWidth>
                <RotateAvatarCard>
                  <ResolvedImageAndCharacterAvatar
                    character={{
                      avatarURL,
                    }}
                  />
                  {isAvatarUploading || isAvatarShuffling ? (
                    <IconUploadOverlay>
                      <RadialSpinnerIcon className="w-5 h-5" />
                    </IconUploadOverlay>
                  ) : null}
                  <Menu>
                    <AgentsEditorAvatarButton
                      data-element-id="agents-editor-avatar-button"
                      disabled={
                        isAvatarShuffling ||
                        isAvatarUploading ||
                        agentEditorStateFlag ||
                        isUpdating
                      }
                    >
                      <PencilLineIcon className="w-5 h-5" />
                    </AgentsEditorAvatarButton>
                    <AgentsEditorAvatarMenu
                      data-element-id="agents-editor-avatar-menu"
                      modal={false}
                      anchor={{
                        to: "left end",
                      }}
                      width="44"
                    >
                      <div>
                        <MenuItem>
                          <AgentsEditorAvatarRotateMenuItem
                            data-element-id="agents-editor-avatar-rotate-menu-item"
                            onClick={() => {
                              setIsAvatarShuffling(true);
                              setAvatarURL(pickRandomAvatarUrl());
                              setTimeout(
                                () => setIsAvatarShuffling(false),
                                200,
                              );
                            }}
                          >
                            <ShuffleIcon className="w-5 h-5" />
                            <Trans id="inqLC_" /* Rotate avatar */ />
                          </AgentsEditorAvatarRotateMenuItem>
                        </MenuItem>
                      </div>
                    </AgentsEditorAvatarMenu>
                  </Menu>
                </RotateAvatarCard>
                <Stack fullWidth space="2">
                  <CaptionedHeading
                    data-element-id="ai-characters-pictureurl"
                    title={<Trans id="Szskbr" /* Profile Picture */ />}
                    caption={
                      <Trans
                        id="DLjqVh" /* Enter the AI agent's profile picture URL */
                      />
                    }
                  />
                  <CenteredRow fullWidth gap="2">
                    <AiCharactersPictureurlInput
                      dir="ltr"
                      data-element-id="ai-characters-pictureurl-input"
                      disabled={
                        agentEditorStateFlag ||
                        isUpdating ||
                        isAvatarUploading ||
                        isAvatarShuffling
                      }
                      rows={2}
                      placeholder={_({
                        id: "vXtlks" /* https:// */,
                      })}
                      value={
                        avatarURL?.startsWith("/assets/ai-characters")
                          ? window.location.origin + avatarURL
                          : avatarURL
                      }
                      onChange={(event) => setAvatarURL(event.target.value)}
                    />
                    <ImageUploader
                      onLoadingStateChanged={handleLoadingStateChanged}
                      onUploaded={(event) => setAvatarURL(event)}
                      isPublic={uploadAvatarAsPublic}
                    />
                  </CenteredRow>
                </Stack>
              </Row>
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
              return renderSpan(
                _({
                  id: "G16TnL" /* {instructionLength} characters */,
                  values: {
                    instructionLength: instruction.length,
                  },
                }),
              );
          },
          children: (
            <Stack space="3">
              <Stack space="2">
                <SplitRow gap="5" fullWidth>
                  <WrappingRow gap="1">
                    <GrayCaptionBlock>
                      <Trans
                        id="BHoBQr" /* This will be used as the system instruction for the AI agent. */
                      />
                    </GrayCaptionBlock>
                    {showOrgUserVisibilityLabel ? (
                      <OrangeNote>
                        <Trans
                          id="t03RMp" /* Your users will not see this instruction. */
                        />
                      </OrangeNote>
                    ) : null}
                  </WrappingRow>
                  {renderFieldset("system-instruction")}
                </SplitRow>
                <AiCharactersSystemInstructionTextArea
                  ref={textareaRef}
                  data-element-id="ai-characters-system-instruction-input"
                  disabled={agentEditorStateFlag || isUpdating}
                  rows={10}
                  placeholder={_({
                    id: "mLbNlk" /* E.g., You are a life coach, you help the user identify and achieve their goals, motivate t... */,
                  })}
                  value={instruction}
                  onChange={(event) => setInstruction(event.target.value)}
                  onKeyDown={handleKeyDown}
                />
                {instruction ? (
                  <CharactersSection>
                    <Trans
                      id="bVQ97w"
                      /* {0} characters */ values={{
                        0: instruction.length?.toLocaleString(),
                      }}
                    />
                  </CharactersSection>
                ) : null}
              </Stack>
              <LabeledToggleSwitch
                data-element-id="agents-editor-override-instructions-checkbox"
                className="text-gray-200"
                label={_({
                  id: "kzRPrD" /* Override system instructions */,
                })}
                description={
                  isOrgAdmin
                    ? _({
                        id: "DkI3Vf" /* By default, the AI agent's instruction will be appended to the global default system instr... */,
                      })
                    : _({
                        id: "nn8KcR" /* By default, the AI agent's instruction will be appended to the app's default system instru... */,
                      })
                }
                enabled={enabled}
                setEnabled={setEnabled}
              />
            </Stack>
          ),
        })}
      </Stack>
    </Stack>
  );
}
