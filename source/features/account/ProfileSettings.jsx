import { ProfileTextField } from "./ProfileTextField.jsx";
import { UserProfileList } from "./UserProfileList.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.jsx";

import { MUTED_TEXT_CLASS, LINK_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useGenerator } from "../chat/generation/useGenerator.js";
import { useProviders } from "../providers/useProviders.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { useMemo } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";

import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";

import { Button } from "../../shared/ui/Button.jsx";

import { ProfilePictureRow } from "./ProfilePictureRow.jsx";
import { ProfileApiKeySettings } from "./ProfileApiKeySettings.jsx";
import { useProfileEditor } from "./useProfileEditor.js";

export function ProfileSettings({ hostConfig, onDone }) {
  const { i18n } = useLingui();
  const { providers, getProviderInfoByID, getProviderWithSettingsByID } = useProviders();
  const { createGenerator } = useGenerator();
  const providersNeedingKeys = useMemo(
    () =>
      providers.filter((provider) =>
        provider.settingDefinitions?.some((settingDefinition) => settingDefinition.required),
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
    isMissing,
    updateProfile,
    updateProfileField,
    handleTestSettings,
    handlePatchSettings,
    hasMatchingProviderSetting,
    clearCurrentProfile,
  } = useProfileEditor({ getProviderInfoByID, createGenerator, getProviderWithSettingsByID, i18n });
  return (
    <Stack antialiased>
      <DialogHeading data-element-id="profile-setting-title" tone="strong">
        {selectedProfile ? (
          isAddingProfile ? (
            <Trans id="aoFVdB" /* Add profile */ />
          ) : (
            <Trans id="9OpVZg" /* Edit profile */ />
          )
        ) : (
          <Trans id="rguv_K" /* Chat profiles */ />
        )}
      </DialogHeading>
      {selectedProfile ? (
        <>
          <Stack
            data-element-id="profile-setting-description"
            mt="1"
            className={joinClassNames(MUTED_TEXT_CLASS)}
          >
            <Trans id="IaRlsW" /* The AI will remember your information on all future chats. */ />
          </Stack>
          <Stack mt="4" space="4">
            <Button
              data-element-id="profile-setting-back-button"
              disabled={isUploadingPicture}
              onClick={() => {
                setSelectedProfile(null);
                setIsAddingProfile(false);
              }}
              layout="inlineRow"
              gap="1"
              className={joinClassNames(LINK_BUTTON_CLASS)}
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <span>
                <Trans id="tgg7_2" /* Back to profiles */ />
              </span>
            </Button>
            <Stack space="2">
              <FormLabel data-element-id="profile-setting-name" htmlFor={nameInputID}>
                <Trans id="q8yluz" /* Your name */ />
              </FormLabel>
              <StyledTextInput
                data-element-id="profile-setting-name-input"
                id={nameInputID}
                ref={nameInputRef}
                name="name"
                value={selectedProfile.name || ""}
                placeholder={CoreI18n._({
                  id: "Yo1JjQ" /* e.g., John */,
                })}
                onChange={(event) => updateProfileField("name", event.target.value)}
              />
            </Stack>
            <ProfilePictureRow
              selectedProfile={selectedProfile}
              isMissing={isMissing}
              setIsUploadingPicture={setIsUploadingPicture}
              updateProfileField={updateProfileField}
              isUploadingPicture={isUploadingPicture}
            />
            <ProfileTextField
              elementId="profile-setting-information"
              id={informationInputID}
              name="information"
              rows={5}
              label={<Trans id="4B4RQ4" /* Your information */ />}
              hint={
                <Trans
                  id="sbk2AF" /* Enter any information you want the AI assistant to remember about you here: */
                />
              }
              placeholder={CoreI18n._({
                id: "SO1bqa" /* e.g., I am a sales manager, I live in New York, I love playing guitar... */,
              })}
              value={selectedProfile.information}
              onValueChange={(value) => updateProfileField("information", value)}
            />
            <ProfileTextField
              elementId="profile-setting-custom-instruction"
              id={customInstructionInputID}
              name="custom-instruction"
              rows={3}
              label={<Trans id="_VY1tU" /* Custom instruction */ />}
              hint={
                <Trans
                  id="A2go2m" /* Let the AI know how to respond when this profile is used. */
                />
              }
              placeholder={CoreI18n._({
                id: "7VW6TH" /* e.g., Respond casually. Use professional tone. Use short responses... */,
              })}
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
            <Row justify="end" pt="2" align="none">
              <ThemedButton
                data-element-id="profile-setting-save-button"
                disabled={isUploadingPicture}
                onClick={() => {
                  setSelectedProfile(null);
                  setIsAddingProfile(false);
                }}
              >
                <Trans id="DPfwMq" /* Done */ />
              </ThemedButton>
            </Row>
          </Stack>
        </>
      ) : (
        <>
          <Stack
            data-element-id="profile-setting-description"
            space="1"
            mt="1"
            className={joinClassNames(MUTED_TEXT_CLASS)}
          >
            <div>
              <Trans
                id="2B2riu" /* Chat profiles help the AI understand more about you. You can create multiple profiles for... */
              />
            </div>
            <Stack pt="6">
              {userProfiles?.length ? (
                <Trans id="8vh_DW" /* Click a profile to use it */ />
              ) : (
                <Trans
                  id="8nSiib" /* You don't have any profiles, click "Add profile" to create a new one. */
                />
              )}
            </Stack>
          </Stack>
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
          <Row mt="6" justify="end" align="none">
            <ThemedButton
              data-element-id="profile-setting-save-button"
              theme="slate"
              onClick={() => {
                if (onDone) {
                  onDone();
                }
              }}
            >
              <Trans id="yz7wBu" /* Close */ />
            </ThemedButton>
          </Row>
        </>
      )}
    </Stack>
  );
}
