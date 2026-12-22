import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { ShuffleIcon } from "../../icons/ShuffleIcon.jsx";
import { RadialSpinnerIcon } from "../../icons/RadialSpinnerIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { pickRandomAvatarUrl } from "../../Agents.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { PencilLineIcon } from "../../ChatStorage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { Trans } from "@lingui/react";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
import { OrangeNote } from "../../components/common/OrangeNote.jsx";
export function AgentIdentity({
  se: se2,
  inputRef,
  D: D10,
  tZ: tZ2,
  F: F10,
  U: U10,
  en: en2,
  isUpdating,
  t6: callback,
  Q: Q10,
  W: W10,
  tags,
  setTags,
  t4: value,
  H: H10,
  ec: ec2,
  tS: tS2,
  tC: tC2,
  V: V10,
  eu: eu2,
  uploadAvatarAsPublic,
  textareaRef,
  Y: Y10,
  t3: callback2,
  showOrgUserVisibilityLabel,
  K: K10,
  isOrgAdmin,
  enabled,
  setEnabled,
}) {
  return (
    <Stack as="section" fullHeight py="3">
      <Stack mx="3">
        {se2({
          sectionCode: "general-information",
          autoFocusedRef: inputRef,
          title: D10({
            id: "a-arkZ",
          }),
          isOpenByDefault: true,
          children: (
            <ReactJsxRuntime.Fragment>
              <Stack space="2">
                <Stack data-element-id="ai-characters-title" weight="medium">
                  <Trans id="6YtxFj" /> <Text tone="error">*</Text>
                </Stack>
                <Field
                  data-element-id="ai-characters-title-input"
                  onKeyDown={tZ2}
                  ref={inputRef}
                  type="text"
                  placeholder={D10({
                    id: "TzYT6y",
                  })}
                  scale="roomy"
                  rounded="md"
                  layout="animated"
                  className="border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700"
                  value={F10}
                  onChange={(event) => U10(event.target.value)}
                  disabled={en2 || isUpdating}
                />
              </Stack>
              <Stack space="2">
                <Stack layout="row" align="center" justify="between" gap="4">
                  <div>
                    <Stack
                      data-element-id="ai-characters-description"
                      weight="medium"
                    >
                      <Trans id="Nu4oKW" />
                    </Stack>
                    <GrayCaptionBlock>
                      <Trans id="w3qvqD" />
                    </GrayCaptionBlock>
                  </div>
                  <div>{callback("description")}</div>
                </Stack>
                <ReactTextareaAutosizeReactTextareaAutosize
                  data-element-id="ai-characters-description-input"
                  disabled={en2 || isUpdating}
                  className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                  rows={2}
                  placeholder={D10({
                    id: "XBquZG",
                  })}
                  value={Q10}
                  onChange={(event) => W10(event.target.value)}
                />
              </Stack>
              <Stack space="2">
                <div>
                  <Stack
                    data-element-id="ai-characters-description"
                    weight="medium"
                  >
                    <Trans id="vweTgW" />
                  </Stack>
                  <GrayCaptionBlock>
                    <Trans id="Hb1otQ" />
                  </GrayCaptionBlock>
                </div>
                <div>
                  <PromptTagsInput
                    data-element-id="agents-editor-categories-input"
                    tags={tags}
                    setTags={setTags}
                    allowNew={true}
                    newTagText={D10({
                      id: "Z3mBOA",
                    })}
                    suggestions={value}
                    placeholder={D10({
                      id: "17SKb6",
                    })}
                  />
                </div>
              </Stack>
              <Stack
                layout="row"
                align="center"
                justify="start"
                gap="2"
                fullWidth
              >
                <div className="relative group/avatar w-20 h-20 shrink-0">
                  <ResolvedImageAndCharacterAvatar
                    character={{
                      avatarURL: H10,
                    }}
                  />
                  {ec2 || tS2 ? (
                    <span className="bg-white/60 flex items-center justify-center w-full h-full absolute top-0 start-0">
                      <RadialSpinnerIcon className="w-5 h-5" />
                    </span>
                  ) : null}
                  <Menu>
                    <MenuButton
                      data-element-id="agents-editor-avatar-button"
                      disabled={tS2 || ec2 || en2 || isUpdating}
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
                              tC2(true);
                              V10(pickRandomAvatarUrl());
                              setTimeout(() => tC2(false), 200);
                            }}
                            className="data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center gap-2 px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                          >
                            <ShuffleIcon className="w-5 h-5" />
                            <Trans id="inqLC_" />
                          </button>
                        </MenuItem>
                      </div>
                    </MenuItems>
                  </Menu>
                </div>
                <Stack fullWidth space="2">
                  <div>
                    <Stack
                      data-element-id="ai-characters-pictureurl"
                      weight="medium"
                    >
                      <Trans id="Szskbr" />
                    </Stack>
                    <GrayCaptionBlock>
                      <Trans id="DLjqVh" />
                    </GrayCaptionBlock>
                  </div>
                  <Stack
                    layout="row"
                    align="center"
                    justify="center"
                    fullWidth
                    gap="2"
                  >
                    <input
                      dir="ltr"
                      data-element-id="ai-characters-pictureurl-input"
                      disabled={en2 || isUpdating || ec2 || tS2}
                      className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 w-full border border-gray-300 dark:border-gray-500 focus:ring-1 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none dark:focus:ring-blue-500 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                      rows={2}
                      placeholder={D10({
                        id: "vXtlks",
                      })}
                      value={
                        H10?.startsWith("/assets/ai-characters")
                          ? window.location.origin + H10
                          : H10
                      }
                      onChange={(event) => V10(event.target.value)}
                    />
                    <ImageUploader
                      onLoadingStateChanged={eu2}
                      onUploaded={(event) => V10(event)}
                      isPublic={uploadAvatarAsPublic}
                    />
                  </Stack>
                </Stack>
              </Stack>
            </ReactJsxRuntime.Fragment>
          ),
        })}
        {se2({
          sectionCode: "system-instruction",
          autoFocusedRef: textareaRef,
          title: D10({
            id: "WUMeSt",
          }),
          isRequiredSection: true,
          isOpenByDefault: true,
          indicator: () => {
            if (Y10?.length > 0)
              return callback2(
                D10({
                  id: "G16TnL",
                  values: {
                    instructionLength: Y10.length,
                  },
                }),
              );
          },
          children: (
            <Stack space="3">
              <Stack space="2">
                <Stack
                  layout="row"
                  align="center"
                  gap="5"
                  fullWidth
                  justify="between"
                >
                  <Stack layout="wrap" gap="1">
                    <GrayCaptionBlock>
                      <Trans id="BHoBQr" />
                    </GrayCaptionBlock>
                    {showOrgUserVisibilityLabel ? (
                      <OrangeNote>
                        <Trans id="t03RMp" />
                      </OrangeNote>
                    ) : null}
                  </Stack>
                  {callback("system-instruction")}
                </Stack>
                <Field
                  as="textarea"
                  ref={textareaRef}
                  data-element-id="ai-characters-system-instruction-input"
                  disabled={en2 || isUpdating}
                  scale="roomy"
                  rounded="md"
                  layout="animated"
                  className="block border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700"
                  rows={10}
                  placeholder={D10({
                    id: "mLbNlk",
                  })}
                  value={Y10}
                  onChange={(event) => K10(event.target.value)}
                  onKeyDown={tZ2}
                />
                {Y10 ? (
                  <Stack
                    textSize="xs"
                    className="text-gray-500"
                    mt="1"
                    textAlign="end"
                  >
                    <Trans
                      id="bVQ97w"
                      values={{
                        0: Y10.length?.toLocaleString(),
                      }}
                    />
                  </Stack>
                ) : null}
              </Stack>
              <LabeledToggleSwitch
                data-element-id="agents-editor-override-instructions-checkbox"
                className="text-gray-200"
                label={D10({
                  id: "kzRPrD",
                })}
                description={
                  isOrgAdmin
                    ? D10({
                        id: "DkI3Vf",
                      })
                    : D10({
                        id: "nn8KcR",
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
