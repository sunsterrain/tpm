import { tooltip } from "../../shared/ui/tooltip.ts";
import { Column } from "../../shared/ui/Column.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import {
  ProfileSettingDeselectProfileButton,
  ProfileSettingSelectProfileButton,
  ProfileKeyNotice,
  ProfileKeyIcon,
  ProfileSettingEditProfileButton,
  SureText,
} from "./ProfileSettingsElements.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.jsx";
import { toast } from "react-hot-toast";
import { CoverAvatarImage } from "./ui/CoverAvatarImage.jsx";
import { ProfileLeafIcon } from "../../shared/icons/ProfileLeafIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { Trans } from "@lingui/react";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

export function UserProfileItem({
  userProfile,
  matchingUserProfile,
  clearCurrentProfile,
  name,
  setUserProfiles,
  userProfiles,
  onDone,
  hasMatchingProviderSetting,
  setSelectedProfile,
}) {
  return (
    <Column
      data-element-id="profile-setting-profile-item"
      data-element-key={userProfile.id}
      gap="2"
      key={userProfile.id}
    >
      <Stack position="relative">
        {matchingUserProfile?.id === userProfile.id ? (
          <ProfileSettingDeselectProfileButton
            data-element-id="profile-setting-deselect-profile-button"
            type="button"
            aria-label={CoreI18n._({
              id: "kWdFj-" /* Active profile. Click to deselect */,
            })}
            {...tooltip(
              CoreI18n._({
                id: "8J70rq" /* Click to deselect the profile */,
              }),
            )}
            onClick={clearCurrentProfile}
          >
            <CheckCircleFilledIcon className="h-5 w-5" />
          </ProfileSettingDeselectProfileButton>
        ) : null}
        <ProfileSettingSelectProfileButton
          data-element-id="profile-setting-select-profile-button"
          type="button"
          aria-pressed={matchingUserProfile?.id === userProfile.id}
          aria-label={CoreI18n._({
            id: "xv2qIs" /* Use profile {profileName} */,
            values: {
              profileName: name,
            },
          })}
          onClick={() => {
            setUserProfiles(
              userProfiles.map((otherProfile) => ({
                ...otherProfile,
                isCurrent: userProfile.id === otherProfile.id,
              })),
            );
            onDone();
            if (userProfile.id !== matchingUserProfile?.id) {
              if (userProfile.name) {
                toast.success(
                  CoreI18n._({
                    id: "kW6uow" /* You are now using profile "{0}" */,
                    values: {
                      0: userProfile.name,
                    },
                  }),
                );
              } else {
                toast.success(
                  CoreI18n._({
                    id: "qzMmix" /* You are now using profile "Unnamed" */,
                  }),
                );
              }
            }
          }}
        >
          {userProfile.picURL ? (
            <CoverAvatarImage
              src={userProfile.picURL}
              alt={""}
              data-element-id="user-profile-image"
            />
          ) : (
            <ProfileLeafIcon data-element-id="user-profile-symbol" className="h-6 w-6" />
          )}
        </ProfileSettingSelectProfileButton>
      </Stack>
      <Column align="center" gap="1">
        <ProfileKeyNotice>
          {hasMatchingProviderSetting(userProfile) ? (
            <span
              role="img"
              aria-label={CoreI18n._({
                id: "9uPju4" /* This profile has custom API keys linked */,
              })}
              {...tooltip(
                CoreI18n._({
                  id: "9uPju4" /* This profile has custom API keys linked */,
                }),
              )}
            >
              <ProfileKeyIcon />
            </span>
          ) : null}
          <Text truncate>{name}</Text>
        </ProfileKeyNotice>
        <CenteredRow gap="1">
          <ProfileSettingEditProfileButton
            data-element-id="profile-setting-edit-profile-button"
            type="button"
            data-profile-edit-id={userProfile.id}
            aria-label={CoreI18n._({
              id: "mMR0o_" /* Edit {profileName} */,
              values: {
                profileName: name,
              },
            })}
            onClick={() => {
              setSelectedProfile(userProfile);
            }}
          >
            <EditPencilIcon className="w-[18px] h-[18px]" />
          </ProfileSettingEditProfileButton>
          <ConfirmationButton
            data-element-id="profile-setting-delete-profile-button"
            aria-label={CoreI18n._({
              id: "EB3Sdu" /* Delete {profileName} */,
              values: {
                profileName: name,
              },
            })}
            onConfirmed={() => {
              setUserProfiles(
                userProfiles.filter((otherProfile) => otherProfile.id !== userProfile.id),
              );
            }}
            layout="rowCenter"
            hoverFill="glassSoft"
            rounded="lg"
            transition="colors"
            outlineOffset
            ring
            h="9"
            outlineColor="blue"
            outlineWidth="2"
            px="2.5"
            confirmText={() => (
              <SureText
                {...tooltip(
                  CoreI18n._({
                    id: "GdhD7H" /* Click again to confirm */,
                  }),
                )}
              >
                <Trans id="Aqw8Kb" /* Sure? */ />
              </SureText>
            )}
          >
            <TrashIcon className="w-[18px] h-[18px]" />
          </ConfirmationButton>
        </CenteredRow>
      </Column>
    </Column>
  );
}
