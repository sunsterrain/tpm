import { ProfileTextField } from "./ProfileTextField.jsx";
import { UserProfileList } from "./UserProfileList.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.jsx";
import { couldNotConnectToApiFromMessage } from "../../shared/constants/errorMessages.js";

import { useUserProfiles } from "./accountPreferences.js";

import { ApiKeyEncryption } from "../providers/ApiKeyEncryption.jsx";
import { ProviderSettingsList } from "../providers/ProviderSettingsList.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import { MUTED_TEXT_CLASS, LINK_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { NeutralButton } from "../../shared/ui/NeutralButton.jsx";
import { WarningNotice } from "../../shared/ui/WarningNotice.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "../providers/ProviderCatalog.js";
import { useGenerator } from "../chat/generation/useGenerator.js";
import { useProviders } from "../providers/useProviders.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";

import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";

import { Button } from "../../shared/ui/Button.jsx";

import { CoverAvatarImage } from "./ui/CoverAvatarImage.jsx";
import { LargeAvatarTile } from "../../shared/ui/layout/LargeAvatarTile.jsx";

export function ProfileSettings({ hostConfig, onDone }) {
  const { i18n } = useLingui();
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [isAddingProfile, setIsAddingProfile] = useState(false);
  const { providers, getProviderInfoByID, getProviderWithSettingsByID } = useProviders();
  const { createGenerator } = useGenerator();
  const providersNeedingKeys = useMemo(
    () =>
      providers.filter((provider) =>
        provider.settingDefinitions?.some((settingDefinition) => settingDefinition.required),
      ),
    [providers],
  );
  const matchingUserProfile = (userProfiles || []).find((userProfile) => userProfile.isCurrent);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [isUploadingPicture, setIsUploadingPicture] = useState(false);
  const nameInputRef = useRef(null);
  const divRef = useRef(null);
  const nameInputID = useId();
  const informationInputID = useId();
  const customInstructionInputID = useId();
  const id = selectedProfile?.id ?? null;
  const activeProfileIDRef = useRef(id);
  const isMissing = !!(Cookies.get("typingmindcloud_token") || Cookies.get("org_token"));
  useEffect(() => {
    if (activeProfileIDRef.current === id) return;
    const current = activeProfileIDRef.current;
    activeProfileIDRef.current = id;
    if (id) {
      nameInputRef.current?.focus();
      return;
    }
    if (!current) return;
    const profileElement = divRef.current?.querySelector(
      `[data-profile-edit-id="${CSS.escape(current)}"]`,
    );
    if (profileElement) {
      profileElement.focus();
    } else {
      divRef.current?.querySelector("button")?.focus();
    }
  }, [id]);
  const updateProfile = (selectedProfileID, updater) => {
    setUserProfiles((previousUserProfiles) =>
      Array.isArray(previousUserProfiles)
        ? previousUserProfiles.map(updater)
        : previousUserProfiles,
    );
    setSelectedProfile((previousSelectedProfile) =>
      previousSelectedProfile && previousSelectedProfile.id === selectedProfileID
        ? updater(previousSelectedProfile)
        : previousSelectedProfile,
    );
  };
  const updateProfileField = (fieldName, inputValue) => {
    const selectedProfileID = selectedProfile?.id;
    if (selectedProfileID) {
      updateProfile(selectedProfileID, (profile) =>
        profile.id !== selectedProfileID
          ? profile
          : {
              ...profile,
              [fieldName]: inputValue,
            },
      );
    }
  };
  const handleTestSettings = async ({ providerID, settings = {} }) => {
    try {
      const providerInfoByID = getProviderInfoByID(providerID);
      const providerEndpoints = resolveProviderEndpoints({
        providerInfo: providerInfoByID,
        settingValues: getDefaultProviderSettings({
          settingDefinitions: providerInfoByID.settingDefinitions,
          settingsValues: {
            ...(selectedProfile.providerSettings?.[providerID] || {}),
            ...settings,
          },
        }),
      });
      const generator = createGenerator({
        getProviderWithSettingsByID: (targetProviderID) =>
          targetProviderID === providerID
            ? providerEndpoints
            : getProviderWithSettingsByID(targetProviderID),
      });
      await handleProviderInfoWithSettingsTestModel({
        providerInfoWithSettings: providerEndpoints,
        testModel: ({ modelID }) =>
          generator.getFirstResponseMessage({
            model: modelID,
            historyMessages: [
              {
                role: "user",
                content: "Hello",
              },
            ],
          }),
      });
    } catch (error) {
      throw Error(
        handleI18nMessage({
          i18n,
          message: error?.message,
        }) || i18n._(couldNotConnectToApiFromMessage),
      );
    }
  };
  const handlePatchSettings = async ({ providerID, settings, shouldTest }) => {
    if (shouldTest) {
      await handleTestSettings({
        providerID,
        settings,
      });
    }
    const selectedProfileID = selectedProfile?.id;
    if (selectedProfileID) {
      updateProfile(selectedProfileID, (profile) =>
        profile.id !== selectedProfileID
          ? profile
          : {
              ...profile,
              providerSettings: {
                ...(profile.providerSettings || {}),
                [providerID]: {
                  ...(profile.providerSettings?.[providerID] || {}),
                  ...settings,
                },
              },
            },
      );
    }
  };
  const hasMatchingProviderSetting = (selectedProfile) =>
    Object.values(selectedProfile.providerSettings || {}).some((providerSetting) =>
      Object.values(providerSetting || {}).some(Boolean),
    );
  const clearCurrentProfile = () => {
    setUserProfiles(
      userProfiles.map((userProfile) => ({
        ...userProfile,
        isCurrent: undefined,
      })),
    );
  };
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
                    disabled={!isMissing}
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
                {isMissing ? null : (
                  <WarningNotice>
                    <Trans
                      id="H7F5bT" /* Sign in to TypingMind Cloud to upload a profile picture. */
                    />
                  </WarningNotice>
                )}
              </Stack>
            </Row>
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
              <Stack space="4" key={selectedProfile.id}>
                <ConfigurableToggleSwitch
                  data-element-id="profile-setting-assign-api-keys-toggle"
                  size="small"
                  labelOrder="last"
                  labelClassName="text-sm font-semibold"
                  label={CoreI18n._({
                    id: "veO8PQ" /* Assign API keys for this profile */,
                  })}
                  description={CoreI18n._({
                    id: "tkUj2P" /* The assigned API keys will be used for the respective features. */,
                  })}
                  enabled={!!selectedProfile.providerSettings}
                  setEnabled={() => {
                    const selectedProfileID = selectedProfile?.id;
                    if (selectedProfileID) {
                      updateProfile(selectedProfileID, (profile) =>
                        profile.id !== selectedProfileID
                          ? profile
                          : {
                              ...profile,
                              providerSettings: profile.providerSettings ? null : {},
                            },
                      );
                    }
                  }}
                />
                {selectedProfile.providerSettings ? (
                  <Stack space="4">
                    <ProviderSettingsList
                      providers={providersNeedingKeys}
                      providerSettings={selectedProfile.providerSettings}
                      onPatchSettings={handlePatchSettings}
                      onTestSettings={handleTestSettings}
                    />
                    {hasMatchingProviderSetting(selectedProfile) ? (
                      <ApiKeyEncryption
                        selectedProfile={selectedProfile}
                        setSelectedProfile={setSelectedProfile}
                      />
                    ) : null}
                  </Stack>
                ) : null}
              </Stack>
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
