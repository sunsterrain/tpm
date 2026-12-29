import type { I18n } from "@lingui/core";
import { useUserProfiles } from "./accountPreferences.ts";
import { useState, useRef, useId, useEffect } from "react";
import Cookies from "js-cookie";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  testProviderConnection,
} from "../providers/ProviderCatalog.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { couldNotConnectToApiFromMessage } from "../../shared/constants/errorMessages.ts";

/** The profile being edited with its picture and API keys. */
export function useProfileEditor({
  getProviderInfoByID,
  createGenerator,
  getProviderWithSettingsByID,
  i18n,
}: {
  getProviderInfoByID: (providerID: string) => any;
  createGenerator: (...args: any[]) => any;
  getProviderWithSettingsByID: (providerID: string) => void;
  i18n: I18n;
}) {
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [isAddingProfile, setIsAddingProfile] = useState(false);
  const matchingUserProfile = (userProfiles || []).find((userProfile) => userProfile.isCurrent);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [isUploadingPicture, setIsUploadingPicture] = useState(false);
  const nameInputRef = useRef<any>(null);
  const divRef = useRef<any>(null);
  const nameInputID = useId();
  const informationInputID = useId();
  const customInstructionInputID = useId();
  const id = selectedProfile?.id ?? null;
  const activeProfileIDRef = useRef(id);
  const hasLoginToken = !!(Cookies.get("typingmindcloud_token") || Cookies.get("org_token"));
  useEffect(() => {
    if (activeProfileIDRef.current === id) return;
    const previousProfileID = activeProfileIDRef.current;
    activeProfileIDRef.current = id;
    if (id) {
      nameInputRef.current?.focus();
      return;
    }
    if (!previousProfileID) return;
    const profileElement = divRef.current?.querySelector(
      `[data-profile-edit-id="${CSS.escape(previousProfileID)}"]`,
    );
    if (profileElement) {
      profileElement.focus();
    } else {
      divRef.current?.querySelector("button")?.focus();
    }
  }, [id]);
  const updateProfile = (selectedProfileID: string, updater: (profile: any) => any) => {
    setUserProfiles((previousUserProfiles: any[]) =>
      Array.isArray(previousUserProfiles)
        ? previousUserProfiles.map(updater)
        : previousUserProfiles,
    );
    setSelectedProfile((previousSelectedProfile: any) =>
      previousSelectedProfile && previousSelectedProfile.id === selectedProfileID
        ? updater(previousSelectedProfile)
        : previousSelectedProfile,
    );
  };
  const updateProfileField = (fieldName: string, inputValue: any) => {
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
  const handleTestSettings = async ({
    providerID,
    settings = {},
  }: {
    providerID: string;
    settings?: Record<string, any>;
  }) => {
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
        getProviderWithSettingsByID: (targetProviderID: string) =>
          targetProviderID === providerID
            ? providerEndpoints
            : getProviderWithSettingsByID(targetProviderID),
      });
      await testProviderConnection({
        providerInfoWithSettings: providerEndpoints,
        testModel: ({ modelID }: { modelID: string }) =>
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
    } catch (error: any) {
      throw Error(
        handleI18nMessage({
          i18n,
          message: error?.message,
        }) || i18n._(couldNotConnectToApiFromMessage),
      );
    }
  };
  const handlePatchSettings = async ({
    providerID,
    settings,
    shouldTest,
  }: {
    providerID: string;
    settings: Record<string, any>;
    shouldTest: boolean;
  }) => {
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
  const hasMatchingProviderSetting = (selectedProfile: any) =>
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
