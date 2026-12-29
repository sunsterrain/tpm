import type { Translate } from "../../../shared/types";
import { Row } from "../../../shared/ui/Row.tsx";
import {
  RotateAvatarCard,
  IconUploadOverlay,
  AgentsEditorAvatarButton,
  AgentsEditorAvatarMenu,
  AgentsEditorAvatarRotateMenuItem,
  AiCharactersPictureurlInput,
} from "./AgentIdentityElements.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.tsx";
import { pickRandomAvatarUrl } from "../agentsPageHelpers.ts";
import { ShuffleIcon } from "../../../shared/icons/ShuffleIcon.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { CaptionedHeading } from "../../../shared/ui/common/CaptionedHeading.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { ImageUploader } from "../../attachments/ImageUploader.tsx";
import type { Dispatch, SetStateAction } from "react";

interface AgentAvatarFieldProps {
  avatarURL: string;
  isAvatarUploading: boolean;
  isAvatarShuffling: boolean;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  setIsAvatarShuffling: Dispatch<SetStateAction<boolean>>;
  setAvatarURL: Dispatch<SetStateAction<string>>;
  _: Translate;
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
  _,
  setIsAvatarUploading,
  uploadAvatarAsPublic,
}: AgentAvatarFieldProps) {
  return (
    <Row justify="start" gap="2" fullWidth>
      <RotateAvatarCard>
        <ResolvedImageAndCharacterAvatar
          character={{
            avatarURL,
          }}
        />
        {isAvatarUploading || isAvatarShuffling ? (
          <IconUploadOverlay>
            <RadialSpinnerIcon size="5" />
          </IconUploadOverlay>
        ) : null}
        <Menu>
          <AgentsEditorAvatarButton
            data-element-id="agents-editor-avatar-button"
            disabled={isAvatarShuffling || isAvatarUploading || isGeneratingFields || isUpdating}
          >
            <PencilLineIcon size="5" />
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
                    setTimeout(() => setIsAvatarShuffling(false), 200);
                  }}
                >
                  <ShuffleIcon size="5" />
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
          caption={<Trans id="DLjqVh" /* Enter the AI agent's profile picture URL */ />}
        />
        <CenteredRow fullWidth gap="2">
          <AiCharactersPictureurlInput
            dir="ltr"
            data-element-id="ai-characters-pictureurl-input"
            disabled={isGeneratingFields || isUpdating || isAvatarUploading || isAvatarShuffling}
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
            onLoadingStateChanged={setIsAvatarUploading}
            onUploaded={(event) => setAvatarURL(event)}
            isPublic={uploadAvatarAsPublic}
          />
        </CenteredRow>
      </Stack>
    </Row>
  );
}
