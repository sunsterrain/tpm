import { ProfileTextField } from "./ProfileTextField.tsx";
import { UserProfileList } from "./UserProfileList.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";

import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { useGenerator } from "../chat/generation/useGenerator.ts";
import { useProviders } from "../providers/useProviders.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { useMemo } from "react";

import { Button } from "../../shared/ui/Button.tsx";

import { ProfilePictureRow } from "./ProfilePictureRow.tsx";
import { ProfileApiKeySettings } from "./ProfileApiKeySettings.tsx";
import { useProfileEditor } from "./useProfileEditor.ts";
import type { HostConfig, PluginSettingDefinition } from "../../shared/types";

export function ProfileSettings({
  hostConfig,
  onDone,
}: {
  hostConfig: HostConfig;
  onDone: () => void;
}) {
  const { i18n } = useLingui();
  const { providers, getProviderInfoByID, getProviderWithSettingsByID } = useProviders();
  const { createGenerator } = useGenerator();
  const providersNeedingKeys = useMemo(
    () =>
      providers.filter((provider) =>
        provider.settingDefinitions?.some(
          (settingDefinition: PluginSettingDefinition) => settingDefinition.required,
        ),
      ),
    [providers],
  );
  const {
    userProfiles,
    setUserProfiles,
    isAddingProfile,
    setIsAddingProfile,
    matchingUserProfile,
    selectedProfile,
    setSelectedProfile,
    isUploadingPicture,
    setIsUploadingPicture,
    nameInputRef,
    divRef,
    nameInputID,
    informationInputID,
    customInstructionInputID,
    hasLoginToken,
    updateProfile,
    updateProfileField,
    handleTestSettings,
    handlePatchSettings,
    hasMatchingProviderSetting,
    clearCurrentProfile,
  }: any = useProfileEditor({
    getProviderInfoByID,
    createGenerator,
    getProviderWithSettingsByID,
    i18n,
  });
  return (
    <div className="antialiased">
      <h2
        data-element-id="profile-setting-title"
        className="text-center text-xl font-semibold text-slate-900 dark:text-white"
      >
        {selectedProfile ? (
          isAddingProfile ? (
            <Trans id="Add profile" />
          ) : (
            <Trans id="Edit profile" />
          )
        ) : (
          <Trans id="Chat profiles" />
        )}
      </h2>
      {selectedProfile ? (
        <>
          <div
            data-element-id="profile-setting-description"
            className="mt-1 text-slate-600 dark:text-slate-400 text-sm"
          >
            <Trans id="The AI will remember your information on all future chats." />
          </div>
          <div className="mt-4 space-y-4">
            <Button
              icon={<ChevronLeftIcon className="w-4 h-4" />}
              data-element-id="profile-setting-back-button"
              disabled={isUploadingPicture}
              onClick={() => {
                setSelectedProfile(null);
                setIsAddingProfile(false);
              }}
              className="inline-flex items-center gap-1"
              variant="textLink"
            >
              <Trans id="Back to profiles" />
            </Button>
            <div className="space-y-2">
              <FormLabel data-element-id="profile-setting-name" htmlFor={nameInputID}>
                <Trans id="Your name" />
              </FormLabel>
              <StyledTextInput
                data-element-id="profile-setting-name-input"
                id={nameInputID}
                ref={nameInputRef}
                name="name"
                value={selectedProfile.name || ""}
                placeholder={CoreI18n._("e.g., John")}
                onChange={(event) => updateProfileField("name", event.target.value)}
              />
            </div>
            <ProfilePictureRow
              selectedProfile={selectedProfile}
              hasLoginToken={hasLoginToken}
              setIsUploadingPicture={setIsUploadingPicture}
              updateProfileField={updateProfileField}
              isUploadingPicture={isUploadingPicture}
            />
            <ProfileTextField
              elementId="profile-setting-information"
              id={informationInputID}
              name="information"
              rows={5}
              label={<Trans id="Your information" />}
              hint={
                <Trans id="Enter any information you want the AI assistant to remember about you here:" />
              }
              placeholder={CoreI18n._(
                "e.g., I am a sales manager, I live in New York, I love playing guitar...",
              )}
              value={selectedProfile.information}
              onValueChange={(value) => updateProfileField("information", value)}
            />
            <ProfileTextField
              elementId="profile-setting-custom-instruction"
              id={customInstructionInputID}
              name="custom-instruction"
              rows={3}
              label={<Trans id="Custom instruction" />}
              hint={<Trans id="Let the AI know how to respond when this profile is used." />}
              placeholder={CoreI18n._(
                "e.g., Respond casually. Use professional tone. Use short responses...",
              )}
              value={selectedProfile.customInstruction}
              onValueChange={(value) => updateProfileField("customInstruction", value)}
            />
            {!hostConfig.managed || hostConfig.allowUserAPIKey ? (
              <ProfileApiKeySettings
                key={selectedProfile.id}
                selectedProfile={selectedProfile}
                updateProfile={updateProfile}
                providersNeedingKeys={providersNeedingKeys}
                handlePatchSettings={handlePatchSettings}
                handleTestSettings={handleTestSettings}
                hasMatchingProviderSetting={hasMatchingProviderSetting}
                setSelectedProfile={setSelectedProfile}
              />
            ) : null}
            <div className="flex justify-end pt-2">
              <ThemedButton
                data-element-id="profile-setting-save-button"
                disabled={isUploadingPicture}
                onClick={() => {
                  setSelectedProfile(null);
                  setIsAddingProfile(false);
                }}
              >
                <Trans id="Done" />
              </ThemedButton>
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            data-element-id="profile-setting-description"
            className="space-y-1 mt-1 text-slate-600 dark:text-slate-400 text-sm"
          >
            <div>
              <Trans id="Chat profiles help the AI understand more about you. You can create multiple profiles for different scenarios (Personal, Work, etc.)." />
            </div>
            <div className="pt-6">
              {userProfiles?.length ? (
                <Trans id="Click a profile to use it" />
              ) : (
                <Trans
                  id={'You don\'t have any profiles, click "Add profile" to create a new one.'}
                />
              )}
            </div>
          </div>
          <UserProfileList
            divRef={divRef}
            userProfiles={userProfiles}
            matchingUserProfile={matchingUserProfile}
            clearCurrentProfile={clearCurrentProfile}
            setUserProfiles={setUserProfiles}
            onDone={onDone}
            hasMatchingProviderSetting={hasMatchingProviderSetting}
            setSelectedProfile={setSelectedProfile}
            setIsAddingProfile={setIsAddingProfile}
          />
          <div className="flex mt-6 justify-end">
            <ThemedButton
              data-element-id="profile-setting-save-button"
              theme="slate"
              onClick={() => {
                if (onDone) {
                  onDone();
                }
              }}
            >
              <Trans id="Close" />
            </ThemedButton>
          </div>
        </>
      )}
    </div>
  );
}
