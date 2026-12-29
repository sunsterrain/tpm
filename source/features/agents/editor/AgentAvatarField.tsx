import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { type MenuTriggerProps, MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { type FieldProps, Field } from "../../../shared/ui/Field.tsx";

import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import type { Translate } from "../../../shared/types";

import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.tsx";
import { pickRandomAvatarUrl } from "../agentsPageHelpers.ts";
import { ShuffleIcon } from "../../../shared/icons/ShuffleIcon.tsx";
import { Trans } from "@lingui/react";

import { CaptionedHeading } from "../../../shared/ui/common/CaptionedHeading.tsx";

import { ImageUploader } from "../../attachments/ImageUploader.tsx";

interface AgentAvatarFieldProps {
  avatarURL: string;
  isAvatarUploading: boolean;
  isAvatarShuffling: boolean;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  setIsAvatarShuffling: Dispatch<SetStateAction<boolean>>;
  setAvatarURL: Dispatch<SetStateAction<string>>;
  translate: Translate;
  setIsAvatarUploading: Dispatch<SetStateAction<boolean>>;
  uploadAvatarAsPublic: boolean;
}

export function AgentAvatarField({
  avatarURL,
  isAvatarUploading,
  isAvatarShuffling,
  isGeneratingFields,
  isUpdating,
  setIsAvatarShuffling,
  setAvatarURL,
  translate,
  setIsAvatarUploading,
  uploadAvatarAsPublic,
}: AgentAvatarFieldProps) {
  return (
    <div className="flex items-center justify-start gap-2 w-full">
      <div className="shrink-0 relative w-20 group/avatar h-20">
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
            disabled={isAvatarShuffling || isAvatarUploading || isGeneratingFields || isUpdating}
          >
            <PencilLineIcon className="w-5 h-5" />
          </AgentsEditorAvatarButton>
          <MenuPanel
            surface="popup"
            className="rounded-xl p-2 [--anchor-gap:4px] z-50 mx-0 w-44"
            data-element-id="agents-editor-avatar-menu"
            modal={false}
            anchor={{
              to: "left end",
            }}
          >
            <div>
              <MenuItem>
                <AgentsEditorAvatarRotateMenuItem
                  data-element-id="agents-editor-avatar-rotate-menu-item"
                  onClick={() => {
                    setIsAvatarShuffling(true);
                    setAvatarURL(pickRandomAvatarUrl());
                    setTimeout(() => setIsAvatarShuffling(false), 200);
                  }}
                >
                  <ShuffleIcon className="w-5 h-5" />
                  <Trans id="Rotate avatar" />
                </AgentsEditorAvatarRotateMenuItem>
              </MenuItem>
            </div>
          </MenuPanel>
        </Menu>
      </div>
      <div className="w-full space-y-2">
        <CaptionedHeading
          data-element-id="ai-characters-pictureurl"
          title={<Trans id="Profile Picture" />}
          caption={<Trans id="Enter the AI agent's profile picture URL" />}
        />
        <div className="flex items-center justify-center w-full gap-2">
          <AiCharactersPictureurlInput
            dir="ltr"
            data-element-id="ai-characters-pictureurl-input"
            disabled={isGeneratingFields || isUpdating || isAvatarUploading || isAvatarShuffling}
            rows={2}
            placeholder={translate("https://")}
            value={
              avatarURL?.startsWith("/assets/ai-characters")
                ? window.location.origin + avatarURL
                : avatarURL
            }
            onChange={(event) => setAvatarURL(event.target.value)}
          />
          <ImageUploader
            onLoadingStateChanged={setIsAvatarUploading}
            onUploaded={(event) => setAvatarURL(event)}
            isPublic={uploadAvatarAsPublic}
          />
        </div>
      </div>
    </div>
  );
}

function IconUploadOverlay(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center top-0 start-0 absolute w-full justify-center h-full bg-white/60"
      {...props}
    />
  );
}

function AgentsEditorAvatarButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      className="flex items-center justify-center dark:disabled:text-neutral-500 disabled:text-neutral-400 bottom-0 end-0 rounded-full transition-colors p-1.5 absolute text-slate-900 bg-slate-200 disabled:hover:bg-gray-200 -me-1 -mb-1.5 hover:bg-slate-300"
      {...props}
    />
  );
}

function AgentsEditorAvatarRotateMenuItem(props: ButtonProps) {
  return (
    <Button
      className="flex items-center hover:bg-slate-900/10 dark:hover:bg-white/20 data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] font-normal gap-2 w-full transition-colors text-base px-2 cursor-pointer py-2.5 sm:text-sm active:bg-slate-900/[15%] dark:active:bg-white/25"
      {...props}
    />
  );
}

function AiCharactersPictureurlInput(props: FieldProps) {
  return (
    <Field
      scale="roomy"
      layout="animated"
      className="focus:ring-blue-500 focus:border-blue-500 dark:focus:border-blue-500 dark:focus:ring-blue-500 border border-gray-300 dark:border-gray-500 dark:disabled:bg-gray-700 dark:disabled:text-neutral-500 dark:disabled:opacity-50 disabled:bg-gray-200 disabled:text-neutral-400 rounded-md dark:bg-zinc-700 focus:ring-1"
      {...props}
    />
  );
}
