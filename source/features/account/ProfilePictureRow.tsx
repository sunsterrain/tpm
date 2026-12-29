import type { UserProfile } from "../../shared/types";
import { Row } from "../../shared/ui/Row.tsx";
import { LargeAvatarTile } from "../../shared/ui/layout/LargeAvatarTile.tsx";
import { CoverAvatarImage } from "./ui/CoverAvatarImage.tsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { Trans } from "@lingui/react";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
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
    <Row align="start" gap="4">
      <LargeAvatarTile>
        {selectedProfile.picURL ? (
          <CoverAvatarImage src={selectedProfile.picURL} alt={""} />
        ) : (
          <UserOutlineIcon size="8" />
        )}
      </LargeAvatarTile>
      <Stack minZero grow space="2">
        <FormLabel data-element-id="profile-setting-image">
          <Trans id="evVq27" /* Profile image */ />
        </FormLabel>
        <WrappingRow align="center" gap="2">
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
              mutedText="light"
              disabledFill="hoverClear"
              onClick={() => updateProfileField("picURL", "")}
            >
              <Trans id="t_YqKh" /* Remove */ />
            </NeutralButton>
          ) : null}
        </WrappingRow>
        {hasLoginToken ? null : (
          <WarningNotice>
            <Trans id="H7F5bT" /* Sign in to TypingMind Cloud to upload a profile picture. */ />
          </WarningNotice>
        )}
      </Stack>
    </Row>
  );
}
