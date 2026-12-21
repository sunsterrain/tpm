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
export function renderAgentIdentity({
  se,
  inputRef,
  D,
  tZ,
  F,
  U,
  en,
  isUpdating,
  t6,
  Q,
  W,
  tags,
  setTags,
  t4,
  H,
  ec,
  tS,
  tC,
  V,
  eu,
  uploadAvatarAsPublic,
  textareaRef,
  Y,
  t3,
  showOrgUserVisibilityLabel,
  K,
  isOrgAdmin,
  enabled,
  setEnabled,
}) {
  return (
    <section className="h-full py-3">
      <div className="mx-3">
        {se({
          sectionCode: "general-information",
          autoFocusedRef: inputRef,
          title: D({
            id: "a-arkZ",
          }),
          isOpenByDefault: true,
          children: (
            <ReactJsxRuntime.Fragment>
              <div className="space-y-2">
                <div
                  data-element-id="ai-characters-title"
                  className="font-medium"
                >
                  <Trans id="6YtxFj" /> <span className="text-red-500">*</span>
                </div>
                <input
                  data-element-id="ai-characters-title-input"
                  onKeyDown={tZ}
                  ref={inputRef}
                  type="text"
                  placeholder={D({
                    id: "TzYT6y",
                  })}
                  className="w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                  value={F}
                  onChange={(e) => U(e.target.value)}
                  disabled={en || isUpdating}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div
                      data-element-id="ai-characters-description"
                      className="font-medium"
                    >
                      <Trans id="Nu4oKW" />
                    </div>
                    <div className="text-xs text-gray-500">
                      <Trans id="w3qvqD" />
                    </div>
                  </div>
                  <div>{t6("description")}</div>
                </div>
                <ReactTextareaAutosizeReactTextareaAutosize
                  data-element-id="ai-characters-description-input"
                  disabled={en || isUpdating}
                  className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                  rows={2}
                  placeholder={D({
                    id: "XBquZG",
                  })}
                  value={Q}
                  onChange={(e) => W(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <div>
                  <div
                    data-element-id="ai-characters-description"
                    className="font-medium"
                  >
                    <Trans id="vweTgW" />
                  </div>
                  <div className="text-xs text-gray-500">
                    <Trans id="Hb1otQ" />
                  </div>
                </div>
                <div>
                  <PromptTagsInput
                    data-element-id="agents-editor-categories-input"
                    tags={tags}
                    setTags={setTags}
                    allowNew={true}
                    newTagText={D({
                      id: "Z3mBOA",
                    })}
                    suggestions={t4}
                    placeholder={D({
                      id: "17SKb6",
                    })}
                  />
                </div>
              </div>
              <div className="flex items-center justify-start gap-2 w-full">
                <div className="relative group/avatar w-20 h-20 shrink-0">
                  <ResolvedImageAndCharacterAvatar
                    character={{
                      avatarURL: H,
                    }}
                  />
                  {ec || tS ? (
                    <span className="bg-white/60 flex items-center justify-center w-full h-full absolute top-0 start-0">
                      <RadialSpinnerIcon className="w-5 h-5" />
                    </span>
                  ) : null}
                  <Menu>
                    <MenuButton
                      data-element-id="agents-editor-avatar-button"
                      disabled={tS || ec || en || isUpdating}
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
                              tC(true);
                              V(pickRandomAvatarUrl());
                              setTimeout(() => tC(false), 200);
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
                <div className="w-full space-y-2">
                  <div>
                    <div
                      data-element-id="ai-characters-pictureurl"
                      className="font-medium"
                    >
                      <Trans id="Szskbr" />
                    </div>
                    <div className="text-xs text-gray-500">
                      <Trans id="DLjqVh" />
                    </div>
                  </div>
                  <div className="flex items-center justify-center w-full gap-2">
                    <input
                      dir="ltr"
                      data-element-id="ai-characters-pictureurl-input"
                      disabled={en || isUpdating || ec || tS}
                      className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 w-full border border-gray-300 dark:border-gray-500 focus:ring-1 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none dark:focus:ring-blue-500 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                      rows={2}
                      placeholder={D({
                        id: "vXtlks",
                      })}
                      value={
                        H?.startsWith("/assets/ai-characters")
                          ? window.location.origin + H
                          : H
                      }
                      onChange={(e) => V(e.target.value)}
                    />
                    <ImageUploader
                      onLoadingStateChanged={eu}
                      onUploaded={(e) => V(e)}
                      isPublic={uploadAvatarAsPublic}
                    />
                  </div>
                </div>
              </div>
            </ReactJsxRuntime.Fragment>
          ),
        })}
        {se({
          sectionCode: "system-instruction",
          autoFocusedRef: textareaRef,
          title: D({
            id: "WUMeSt",
          }),
          isRequiredSection: true,
          isOpenByDefault: true,
          indicator: () => {
            if (Y?.length > 0)
              return t3(
                D({
                  id: "G16TnL",
                  values: {
                    instructionLength: Y.length,
                  },
                }),
              );
          },
          children: (
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-5 w-full justify-between">
                  <div className="flex flex-wrap gap-1">
                    <div className="text-xs text-gray-500">
                      <Trans id="BHoBQr" />
                    </div>
                    {showOrgUserVisibilityLabel ? (
                      <div className="text-xs text-orange-500">
                        <Trans id="t03RMp" />
                      </div>
                    ) : null}
                  </div>
                  {t6("system-instruction")}
                </div>
                <textarea
                  ref={textareaRef}
                  data-element-id="ai-characters-system-instruction-input"
                  disabled={en || isUpdating}
                  className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                  rows={10}
                  placeholder={D({
                    id: "mLbNlk",
                  })}
                  value={Y}
                  onChange={(e) => K(e.target.value)}
                  onKeyDown={tZ}
                />
                {Y ? (
                  <div className="text-xs text-gray-500 mt-1 text-end">
                    <Trans
                      id="bVQ97w"
                      values={{
                        0: Y.length?.toLocaleString(),
                      }}
                    />
                  </div>
                ) : null}
              </div>
              <LabeledToggleSwitch
                data-element-id="agents-editor-override-instructions-checkbox"
                className="text-gray-200"
                label={D({
                  id: "kzRPrD",
                })}
                description={
                  isOrgAdmin
                    ? D({
                        id: "DkI3Vf",
                      })
                    : D({
                        id: "nn8KcR",
                      })
                }
                enabled={enabled}
                setEnabled={setEnabled}
              />
            </div>
          ),
        })}
      </div>
    </section>
  );
}
