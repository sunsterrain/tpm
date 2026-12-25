import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { ShuffleIcon } from "../../icons/ShuffleIcon.jsx";
import { RadialSpinnerIcon } from "../../icons/RadialSpinnerIcon.jsx";
import { pickRandomAvatarUrl } from "../../Agents.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { PencilLineIcon } from "../../ChatStorage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { Trans } from "@lingui/react";
import { Menu, MenuItem } from "@headlessui/react";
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
import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { GrowingTextArea } from "../../components/ui/GrowingTextArea.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
export function AgentIdentity({
  agentEditorRenderers,
  inputRef,
  _,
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
                <Field
                  data-element-id="ai-characters-title-input"
                  onKeyDown={handleKeyDown}
                  ref={inputRef}
                  type="text"
                  placeholder={_({
                    id: "TzYT6y" /* E.g., Life Coach */,
                  })}
                  scale="roomy"
                  rounded="md"
                  layout="animated"
                  line="gray"
                  focusLine="blueRing"
                  fill="zincDark"
                  focusLineDark="blue"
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
                <GrowingTextArea
                  data-element-id="ai-characters-description-input"
                  disabled={agentEditorStateFlag || isUpdating}
                  scale="roomy"
                  layout="animated"
                  line="gray"
                  focusLine="blueRing"
                  rounded="md"
                  fill="zincDark"
                  block
                  focusLineDark="blue"
                  rows={2}
                  placeholder={_({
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
                <Box
                  noShrink
                  position="relative"
                  w="20"
                  className="group/avatar h-20"
                >
                  <ResolvedImageAndCharacterAvatar
                    character={{
                      avatarURL: agentEditorState3,
                    }}
                  />
                  {agentEditorStateFlag2 || agentEditorStateFlag3 ? (
                    <Text
                      layout="row"
                      edges="topStart"
                      position="absolute"
                      fullWidth
                      justify="center"
                      fullHeight
                      className="bg-white/60"
                    >
                      <RadialSpinnerIcon className="w-5 h-5" />
                    </Text>
                  ) : null}
                  <Menu>
                    <MenuTrigger
                      data-element-id="agents-editor-avatar-button"
                      disabled={
                        agentEditorStateFlag3 ||
                        agentEditorStateFlag2 ||
                        agentEditorStateFlag ||
                        isUpdating
                      }
                      layout="rowCenter"
                      mutedWhenDisabled
                      edges="bottomEnd"
                      rounded="full"
                      transition="colors"
                      padding="iconLg"
                      position="absolute"
                      tone="slateStrong"
                      fill="slatePlain"
                      className="disabled:hover:bg-gray-200 -me-1 -mb-1.5 hover:bg-slate-300"
                    >
                      <PencilLineIcon className="w-5 h-5" />
                    </MenuTrigger>
                    <MenuPanel
                      data-element-id="agents-editor-avatar-menu"
                      modal={false}
                      anchor={{
                        to: "left end",
                      }}
                      surface="popup"
                      rounded="xl"
                      padding="2"
                      anchorGap="4"
                      layer="50"
                      width="44"
                      flushSides
                    >
                      <div>
                        <MenuItem>
                          <Button
                            data-element-id="agents-editor-avatar-rotate-menu-item"
                            onClick={() => {
                              setFlag(true);
                              setState3(pickRandomAvatarUrl());
                              setTimeout(() => setFlag(false), 200);
                            }}
                            layout="row"
                            hoverFill="glass"
                            focusRow="glass"
                            rounded="tenPx"
                            weight="normal"
                            gap="2"
                            fullWidth
                            transition="colors"
                            scale="base"
                            padding="chip"
                            cursor="pointer"
                            py="2.5"
                            scaleSm="sm"
                            className="active:bg-slate-900/[15%] dark:active:bg-white/25"
                          >
                            <ShuffleIcon className="w-5 h-5" />
                            <Trans id="inqLC_" /* Rotate avatar */ />
                          </Button>
                        </MenuItem>
                      </div>
                    </MenuPanel>
                  </Menu>
                </Box>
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
                    <Field
                      dir="ltr"
                      data-element-id="ai-characters-pictureurl-input"
                      disabled={
                        agentEditorStateFlag ||
                        isUpdating ||
                        agentEditorStateFlag2 ||
                        agentEditorStateFlag3
                      }
                      scale="roomy"
                      layout="animated"
                      focusLine="blue"
                      line="gray"
                      dimmedWhenDisabled="dark"
                      greyWhenDisabled
                      rounded="md"
                      fill="zincDark"
                      className="focus:ring-1"
                      rows={2}
                      placeholder={_({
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
          title: _({
            id: "WUMeSt" /* System instruction */,
          }),
          isRequiredSection: true,
          isOpenByDefault: true,
          indicator: () => {
            if (agentEditorState4?.length > 0)
              return renderSpan(
                _({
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
                  line="gray"
                  focusLine="blueRing"
                  fill="zincDark"
                  block
                  focusLineDark="blue"
                  rows={10}
                  placeholder={_({
                    id: "mLbNlk" /* E.g., You are a life coach, you help the user identify and achieve their goals, motivate t... */,
                  })}
                  value={agentEditorState4}
                  onChange={(event) => setState4(event.target.value)}
                  onKeyDown={handleKeyDown}
                />
                {agentEditorState4 ? (
                  <Stack
                    textSize="xs"
                    tone="captionGray"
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
