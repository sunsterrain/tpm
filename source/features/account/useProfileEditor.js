import { useUserProfiles } from "./accountPreferences.js";
import { useState, useRef, useId, useEffect } from "react";
import Cookies from "js-cookie";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "../providers/ProviderCatalog.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { couldNotConnectToApiFromMessage } from "../../shared/constants/errorMessages.js";

/** The profile being edited with its picture and API keys. */
export function useProfileEditor({
  getProviderInfoByID,
  createGenerator,
  getProviderWithSettingsByID,
  i18n,
}) {
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [isAddingProfile, setIsAddingProfile] = useState(false);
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
  const hasLoginToken = !!(Cookies.get("typingmindcloud_token") || Cookies.get("org_token"));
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
  return {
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
  };
}
