import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { ShuffleIcon } from "../../icons/ShuffleIcon.jsx";
import { RadialSpinnerIcon } from "../../icons/RadialSpinnerIcon.jsx";
import { pickRandomAvatarUrl } from "../../Agents.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { PencilLineIcon } from "../../ChatStorage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { Trans } from "@lingui/react";
import TextareaAutosize from "react-textarea-autosize";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { TextAreaField } from "../../components/ui/TextAreaField.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
import { OrangeNote } from "../../components/common/OrangeNote.jsx";
import { CaptionedHeading } from "../../components/common/CaptionedHeading.jsx";
export function AgentIdentity({
  agentEditorRenderers,
  inputRef,
  D10,
  handleKeyDown,
  agentEditorState,
  setState,
  agentEditorStateFlag,
  isUpdating,
  renderFieldset,
  agentEditorState2,
  setState2,
  tags,
  setTags,
  suggestions,
  agentEditorState3,
  agentEditorStateFlag2,
  agentEditorStateFlag3,
  setFlag,
  setState3,
  handleLoadingStateChanged,
  uploadAvatarAsPublic,
  textareaRef,
  agentEditorState4,
  renderSpan,
  showOrgUserVisibilityLabel,
  setState4,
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
          title: D10({
            id: "a-arkZ" /* General information */,
          }),
          isOpenByDefault: true,
          children: (
            <>
              <Stack space="2">
                <Stack data-element-id="ai-characters-title" weight="medium">
                  <Trans id="6YtxFj" /* Name */ /> <Text tone="error">*</Text>
                </Stack>
                <Field
                  data-element-id="ai-characters-title-input"
                  onKeyDown={handleKeyDown}
                  ref={inputRef}
                  type="text"
                  placeholder={D10({
                    id: "TzYT6y" /* E.g., Life Coach */,
                  })}
                  scale="roomy"
                  rounded="md"
                  layout="animated"
                  className="border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700"
                  value={agentEditorState}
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
                <TextareaAutosize
                  data-element-id="ai-characters-description-input"
                  disabled={agentEditorStateFlag || isUpdating}
                  className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                  rows={2}
                  placeholder={D10({
                    id: "XBquZG" /* E.g., A life coach who can help you set and achieve personal and professional goals. */,
                  })}
                  value={agentEditorState2}
                  onChange={(event) => setState2(event.target.value)}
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
                    newTagText={D10({
                      id: "Z3mBOA" /* Create new category */,
                    })}
                    suggestions={suggestions}
                    placeholder={D10({
                      id: "17SKb6" /* Enter categories or create new one */,
                    })}
                  />
                </div>
              </Stack>
              <Row justify="start" gap="2" fullWidth>
                <div className="relative group/avatar w-20 h-20 shrink-0">
                  <ResolvedImageAndCharacterAvatar
                    character={{
                      avatarURL: agentEditorState3,
                    }}
                  />
                  {agentEditorStateFlag2 || agentEditorStateFlag3 ? (
                    <span className="bg-white/60 flex items-center justify-center w-full h-full absolute top-0 start-0">
                      <RadialSpinnerIcon className="w-5 h-5" />
                    </span>
                  ) : null}
                  <Menu>
                    <MenuButton
                      data-element-id="agents-editor-avatar-button"
                      disabled={
                        agentEditorStateFlag3 ||
                        agentEditorStateFlag2 ||
                        agentEditorStateFlag ||
                        isUpdating
                      }
                      className="text-slate-900 disabled:hover:bg-gray-200 disabled:text-neutral-400 dark:disabled:text-neutral-500 -me-1 -mb-1.5 absolute bottom-0 end-0 p-1.5 rounded-full bg-slate-200 hover:bg-slate-300 transition-colors flex items-center justify-center"
                    >
                      <PencilLineIcon className="w-5 h-5" />
                    </MenuButton>
                    <MenuItems
                      data-element-id="agents-editor-avatar-menu"
                      modal={false}
                      anchor={{
                        to: "left end",
                      }}
                      className="mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] z-50 w-44 rounded-xl bg-white shadow-lg focus:outline-none"
                    >
                      <div>
                        <MenuItem>
                          <button
                            data-element-id="agents-editor-avatar-rotate-menu-item"
                            onClick={() => {
                              setFlag(true);
                              setState3(pickRandomAvatarUrl());
                              setTimeout(() => setFlag(false), 200);
                            }}
                            className="data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center gap-2 px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                          >
                            <ShuffleIcon className="w-5 h-5" />
                            <Trans id="inqLC_" /* Rotate avatar */ />
                          </button>
                        </MenuItem>
                      </div>
                    </MenuItems>
                  </Menu>
                </div>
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
                    <input
                      dir="ltr"
                      data-element-id="ai-characters-pictureurl-input"
                      disabled={
                        agentEditorStateFlag ||
                        isUpdating ||
                        agentEditorStateFlag2 ||
                        agentEditorStateFlag3
                      }
                      className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 w-full border border-gray-300 dark:border-gray-500 focus:ring-1 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none dark:focus:ring-blue-500 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                      rows={2}
                      placeholder={D10({
                        id: "vXtlks" /* https:// */,
                      })}
                      value={
                        agentEditorState3?.startsWith("/assets/ai-characters")
                          ? window.location.origin + agentEditorState3
                          : agentEditorState3
                      }
                      onChange={(event) => setState3(event.target.value)}
                    />
                    <ImageUploader
                      onLoadingStateChanged={handleLoadingStateChanged}
                      onUploaded={(event) => setState3(event)}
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
          title: D10({
            id: "WUMeSt" /* System instruction */,
          }),
          isRequiredSection: true,
          isOpenByDefault: true,
          indicator: () => {
            if (agentEditorState4?.length > 0)
              return renderSpan(
                D10({
                  id: "G16TnL" /* {instructionLength} characters */,
                  values: {
                    instructionLength: agentEditorState4.length,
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
                <TextAreaField
                  ref={textareaRef}
                  data-element-id="ai-characters-system-instruction-input"
                  disabled={agentEditorStateFlag || isUpdating}
                  scale="roomy"
                  rounded="md"
                  layout="animated"
                  className="block border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700"
                  rows={10}
                  placeholder={D10({
                    id: "mLbNlk" /* E.g., You are a life coach, you help the user identify and achieve their goals, motivate t... */,
                  })}
                  value={agentEditorState4}
                  onChange={(event) => setState4(event.target.value)}
                  onKeyDown={handleKeyDown}
                />
                {agentEditorState4 ? (
                  <Stack
                    textSize="xs"
                    className="text-gray-500"
                    mt="1"
                    textAlign="end"
                  >
                    <Trans
                      id="bVQ97w"
                      /* {0} characters */ values={{
                        0: agentEditorState4.length?.toLocaleString(),
                      }}
                    />
                  </Stack>
                ) : null}
              </Stack>
              <LabeledToggleSwitch
                data-element-id="agents-editor-override-instructions-checkbox"
                className="text-gray-200"
                label={D10({
                  id: "kzRPrD" /* Override system instructions */,
                })}
                description={
                  isOrgAdmin
                    ? D10({
                        id: "DkI3Vf" /* By default, the AI agent's instruction will be appended to the global default system instr... */,
                      })
                    : D10({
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
