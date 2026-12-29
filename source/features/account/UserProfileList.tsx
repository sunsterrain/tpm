import type { UserProfile } from "../../shared/types";
import { UserProfileItem } from "./UserProfileItem.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Column } from "../../shared/ui/Column.tsx";

import { ProfileSettingAddProfileButton } from "./ProfileSettingsElements.tsx";

import { Trans } from "@lingui/react";

import { v4 as uuidv4 } from "uuid";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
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
    <ResponsiveGrid
      data-element-id="profile-setting-profile-list"
      ref={divRef}
      columns={{
        base: 3,
        sm: 4,
      }}
      gap={4}
      mt="2"
    >
      {userProfiles.map((userProfile) => {
        const name =
          userProfile.name ||
          CoreI18n._({
            id: "MEIAzV" /* Unnamed */,
          });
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
      <Column align="center" gap="2">
        <ProfileSettingAddProfileButton
          data-element-id="profile-setting-add-profile-button"
          aria-label={CoreI18n._({
            id: "aoFVdB" /* Add profile */,
          })}
          onClick={() => {
            const selectedProfile = {
              id: uuidv4(),
            };
            setUserProfiles([...userProfiles, selectedProfile]);
            setSelectedProfile(selectedProfile);
            setIsAddingProfile(true);
          }}
        >
          <PlusIcon size="6" tone="blue-600 | blue-400" />
        </ProfileSettingAddProfileButton>
        <Paragraph scale="sm" weight="semibold" tone="strong">
          <Trans id="aoFVdB" /* Add profile */ />
        </Paragraph>
      </Column>
    </ResponsiveGrid>
  );
}
