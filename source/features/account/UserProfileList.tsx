import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import type { UserProfile } from "../../shared/types";
import { UserProfileItem } from "./UserProfileItem.tsx";

import { i18n as CoreI18n } from "@lingui/core";

import { Trans } from "@lingui/react";

import { v4 as uuidv4 } from "uuid";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";

import type { Dispatch, MouseEventHandler, RefObject, SetStateAction } from "react";

interface UserProfileListProps {
  divRef: RefObject<any>;
  userProfiles: UserProfile[];
  matchingUserProfile: any;
  clearCurrentProfile: MouseEventHandler<HTMLButtonElement>;
  setUserProfiles: (nextStateOrUpdater: any[]) => void;
  onDone: () => void;
  hasMatchingProviderSetting: () => boolean;
  setSelectedProfile: (selectedProfile: { id: string }) => void;
  setIsAddingProfile: Dispatch<SetStateAction<boolean>>;
}

export function UserProfileList({
  divRef,
  userProfiles,
  matchingUserProfile,
  clearCurrentProfile,
  setUserProfiles,
  onDone,
  hasMatchingProviderSetting,
  setSelectedProfile,
  setIsAddingProfile,
}: UserProfileListProps) {
  return (
    <div
      data-element-id="profile-setting-profile-list"
      ref={divRef}
      className="grid grid-cols-3 sm:grid-cols-4 gap-4 mt-2"
    >
      {userProfiles.map((userProfile) => {
        const name = userProfile.name || CoreI18n._("Unnamed");
        return (
          <UserProfileItem
            key={userProfile.id}
            userProfile={userProfile}
            matchingUserProfile={matchingUserProfile}
            clearCurrentProfile={clearCurrentProfile}
            name={name}
            setUserProfiles={setUserProfiles}
            userProfiles={userProfiles}
            onDone={onDone}
            hasMatchingProviderSetting={hasMatchingProviderSetting}
            setSelectedProfile={setSelectedProfile}
          />
        );
      })}
      <div className="flex flex-col items-center gap-2">
        <ProfileSettingAddProfileButton
          data-element-id="profile-setting-add-profile-button"
          aria-label={CoreI18n._("Add profile")}
          onClick={() => {
            const selectedProfile = {
              id: uuidv4(),
            };
            setUserProfiles([...userProfiles, selectedProfile]);
            setSelectedProfile(selectedProfile);
            setIsAddingProfile(true);
          }}
        >
          <PlusIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </ProfileSettingAddProfileButton>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          <Trans id="Add profile" />
        </p>
      </div>
    </div>
  );
}

function ProfileSettingAddProfileButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-xl flex items-center justify-center gap-2 w-full transition-all aspect-square cursor-pointer border border-blue-600 group border-dashed dark:border-blue-400 hover:bg-slate-900/5 dark:hover:bg-white/5"
      {...props}
    />
  );
}
