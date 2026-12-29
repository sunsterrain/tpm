import type { ComponentProps, MouseEventHandler, ReactNode } from "react";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { KeyVerticalIcon } from "../../shared/icons/KeyVerticalIcon.tsx";
import type { UserProfile } from "../../shared/types";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { i18n as CoreI18n } from "@lingui/core";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { toast } from "react-hot-toast";
import { CoverAvatarImage } from "./ui/CoverAvatarImage.tsx";
import { ProfileLeafIcon } from "../../shared/icons/ProfileLeafIcon.tsx";

import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { Trans } from "@lingui/react";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";

interface UserProfileItemProps {
  userProfile: UserProfile;
  matchingUserProfile: UserProfile;
  clearCurrentProfile: MouseEventHandler<HTMLButtonElement>;
  name: ReactNode;
  setUserProfiles: (nextStateOrUpdater: any[]) => void;
  userProfiles: UserProfile[];
  onDone: () => void;
  hasMatchingProviderSetting: (selectedProfile: { id: string }) => any;
  setSelectedProfile: (selectedProfile: { id: string }) => void;
}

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
}: UserProfileItemProps) {
  return (
    <div
      data-element-id="profile-setting-profile-item"
      data-element-key={userProfile.id}
      className="flex flex-col gap-2"
      key={userProfile.id}
    >
      <div className="relative">
        {matchingUserProfile?.id === userProfile.id ? (
          <ProfileSettingDeselectProfileButton
            data-element-id="profile-setting-deselect-profile-button"
            type="button"
            aria-label={CoreI18n._("Active profile. Click to deselect")}
            {...tooltip(CoreI18n._("Click to deselect the profile"))}
            onClick={clearCurrentProfile}
          >
            <CheckCircleFilledIcon className="w-5 h-5" />
          </ProfileSettingDeselectProfileButton>
        ) : null}
        <ProfileSettingSelectProfileButton
          data-element-id="profile-setting-select-profile-button"
          type="button"
          aria-pressed={matchingUserProfile?.id === userProfile.id}
          aria-label={CoreI18n._("Use profile {profileName}", {
            profileName: name,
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
                  CoreI18n._('You are now using profile "{0}"', {
                    0: userProfile.name,
                  }),
                );
              } else {
                toast.success(CoreI18n._('You are now using profile "Unnamed"'));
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
            <ProfileLeafIcon data-element-id="user-profile-symbol" className="w-6 h-6" />
          )}
        </ProfileSettingSelectProfileButton>
      </div>
      <div className="flex flex-col items-center gap-1">
        <ProfileKeyNotice>
          {hasMatchingProviderSetting(userProfile) ? (
            <span
              role="img"
              aria-label={CoreI18n._("This profile has custom API keys linked")}
              {...tooltip(CoreI18n._("This profile has custom API keys linked"))}
            >
              <KeyVerticalIcon className="rotate-45 h-4 w-4 text-orange-600 dark:text-orange-400" />
            </span>
          ) : null}
          <span className="truncate">{name}</span>
        </ProfileKeyNotice>
        <div className="flex items-center justify-center gap-1">
          <ProfileSettingEditProfileButton
            data-element-id="profile-setting-edit-profile-button"
            type="button"
            data-profile-edit-id={userProfile.id}
            aria-label={CoreI18n._("Edit {profileName}", {
              profileName: name,
            })}
            onClick={() => {
              setSelectedProfile(userProfile);
            }}
          >
            <EditPencilIcon className="w-[18px] h-[18px]" />
          </ProfileSettingEditProfileButton>
          <ConfirmationButton
            data-element-id="profile-setting-delete-profile-button"
            aria-label={CoreI18n._("Delete {profileName}", {
              profileName: name,
            })}
            onConfirmed={() => {
              setUserProfiles(
                userProfiles.filter((otherProfile) => otherProfile.id !== userProfile.id),
              );
            }}
            className="flex items-center justify-center hover:bg-slate-900/10 dark:hover:bg-white/10 rounded-lg transition-colors focus-visible:outline-offset-2 focus-visible:outline h-9 focus-visible:outline-blue-600 focus-visible:outline-2 px-2.5"
            confirmText={() => (
              <span
                className="text-red-500 dark:text-red-400 font-semibold hover:underline"
                {...tooltip(CoreI18n._("Click again to confirm"))}
              >
                <Trans id="Sure?" />
              </span>
            )}
          >
            <TrashIcon className="w-[18px] h-[18px]" />
          </ConfirmationButton>
        </div>
      </div>
    </div>
  );
}

function ProfileSettingDeselectProfileButton(props: ButtonProps) {
  return (
    <Button
      className="text-green-600 dark:text-green-400 rounded-full p-2 absolute z-10 focus-visible:outline-blue-600 top-2 -m-2 end-2 hover:text-green-700 dark:hover:text-green-300"
      {...props}
    />
  );
}

function ProfileSettingSelectProfileButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-xl flex items-center justify-center gap-2 w-full transition-all aspect-square cursor-pointer border overflow-hidden focus-visible:outline-offset-2 focus-visible:outline border-slate-200 dark:border-slate-700 group focus-visible:outline-blue-600 focus-visible:outline-2 h-full hover:bg-slate-900/5 dark:hover:bg-white/5"
      {...props}
    />
  );
}

function ProfileKeyNotice(props: ComponentProps<"p">) {
  return (
    <p
      className="text-slate-900 dark:text-white text-sm font-semibold flex items-center gap-1 w-full justify-center"
      {...props}
    />
  );
}

function ProfileSettingEditProfileButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-lg flex items-center justify-center transition-colors aspect-square focus-visible:outline-offset-2 focus-visible:outline hover:bg-slate-900/10 dark:hover:bg-white/10 h-9 focus-visible:outline-blue-600 focus-visible:outline-2"
      {...props}
    />
  );
}
