import type { UserProfile } from "../../shared/types";

import { LargeAvatarTile } from "../../shared/ui/layout/LargeAvatarTile.tsx";
import { CoverAvatarImage } from "./ui/CoverAvatarImage.tsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";

import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { Trans } from "@lingui/react";

import { ImageUploader } from "../attachments/ImageUploader.tsx";
import { NeutralButton } from "../../shared/ui/NeutralButton.tsx";
import { WarningNotice } from "../../shared/ui/WarningNotice.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ProfilePictureRowProps {
  selectedProfile: UserProfile;
  hasLoginToken: boolean;
  setIsUploadingPicture: Dispatch<SetStateAction<boolean>>;
  updateProfileField: (fieldName: string, inputValue: SetStateAction<string> | string) => void;
  isUploadingPicture: boolean;
}

/** The picture of the profile, with the upload button. */
export function ProfilePictureRow({
  selectedProfile,
  hasLoginToken,
  setIsUploadingPicture,
  updateProfileField,
  isUploadingPicture,
}: ProfilePictureRowProps) {
  return (
    <div className="flex items-start gap-4">
      <LargeAvatarTile>
        {selectedProfile.picURL ? (
          <CoverAvatarImage src={selectedProfile.picURL} alt={""} />
        ) : (
          <UserOutlineIcon className="w-8 h-8" />
        )}
      </LargeAvatarTile>
      <div className="min-w-0 flex-1 space-y-2">
        <FormLabel data-element-id="profile-setting-image">
          <Trans id="Profile image" />
        </FormLabel>
        <div className="flex flex-wrap items-center gap-2">
          <ImageUploader
            isPublic={true}
            disabled={!hasLoginToken}
            onLoadingStateChanged={setIsUploadingPicture}
            onUploaded={(event) => updateProfileField("picURL", event)}
          />
          {selectedProfile.picURL ? (
            <NeutralButton
              data-element-id="profile-setting-remove-image-button"
              type="button"
              disabled={isUploadingPicture}
              className="disabled:text-neutral-400 disabled:hover:bg-transparent"
              onClick={() => updateProfileField("picURL", "")}
            >
              <Trans id="Remove" />
            </NeutralButton>
          ) : null}
        </div>
        {hasLoginToken ? null : (
          <WarningNotice>
            <Trans id="Sign in to TypingMind Cloud to upload a profile picture." />
          </WarningNotice>
        )}
      </div>
    </div>
  );
}
