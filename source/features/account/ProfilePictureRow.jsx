import { Row } from "../../shared/ui/Row.jsx";
import { LargeAvatarTile } from "../../shared/ui/layout/LargeAvatarTile.jsx";
import { CoverAvatarImage } from "./ui/CoverAvatarImage.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { Trans } from "@lingui/react";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import { NeutralButton } from "../../shared/ui/NeutralButton.jsx";
import { WarningNotice } from "../../shared/ui/WarningNotice.jsx";

/** The picture of the profile, with the upload button. */
export function ProfilePictureRow({
  selectedProfile,
  hasLoginToken,
  setIsUploadingPicture,
  updateProfileField,
  isUploadingPicture,
}) {
  return (
    <Row align="start" gap="4">
      <LargeAvatarTile>
        {selectedProfile.picURL ? (
          <CoverAvatarImage src={selectedProfile.picURL} alt={""} />
        ) : (
          <UserOutlineIcon className="h-8 w-8" />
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
              className="disabled:text-neutral-400 disabled:hover:bg-transparent"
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
