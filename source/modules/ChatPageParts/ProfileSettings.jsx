import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import {
  useUserProfiles5,
  messageMLMCnb,
  ProfileLeafIcon,
} from "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { v4 as uuidv4 } from "uuid";
import { KeyVerticalIcon } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import {
  ApiKeysEncryptCheckboxView,
  ProvidersProviderSettingsView,
} from "../ProviderSettings.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import {
  MUTED_TEXT_CLASS,
  LINK_BUTTON_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { FormLabel } from "../components/ui/FormLabel.jsx";
import { NeutralButton } from "../components/ui/NeutralButton.jsx";
import { WarningNotice } from "../components/ui/WarningNotice.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "../ProviderCatalog.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { FieldHeading } from "../components/common/FieldHeading.jsx";
export function ProfileSettings({ hostConfig, onDone }) {
  const { i18n } = useLingui();
  const [userProfiles, setUserProfiles] = useUserProfiles5([]);
  const [isAddingProfile, setIsAddingProfile] = useState(false);
  const { providers, getProviderInfoByID, getProviderWithSettingsByID } =
    useProviders();
  const { createGenerator } = useGenerator();
  const providers2 = useMemo(
    () =>
      providers.filter((provider) =>
        provider.settingDefinitions?.some(
          (settingDefinition) => settingDefinition.required,
        ),
      ),
    [providers],
  );
  const found = (userProfiles || []).find(
    (userProfile) => userProfile.isCurrent,
  );
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const styledTextInputRef = useRef(null);
  const divRef = useRef(null);
  const nameInputID = useId();
  const htmlFor = useId();
  const htmlFor2 = useId();
  const id = selectedProfile?.id ?? null;
  const _ = useRef(id);
  const isMissing = !!(
    Cookies.get("typingmindcloud_token") || Cookies.get("org_token")
  );
  useEffect(() => {
    if (_.current === id) return;
    const current = _.current;
    _.current = id;
    if (id) {
      styledTextInputRef.current?.focus();
      return;
    }
    if (!current) return;
    const element = divRef.current?.querySelector(
      `[data-profile-edit-id="${CSS.escape(current)}"]`,
    );
    if (element) {
      element.focus();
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
      previousSelectedProfile &&
      previousSelectedProfile.id === selectedProfileID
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
        }) || i18n._(messageMLMCnb),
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
    Object.values(selectedProfile.providerSettings || {}).some(
      (providerSetting) => Object.values(providerSetting || {}).some(Boolean),
    );
  const handleClick = () => {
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
            <Trans
              id="IaRlsW" /* The AI will remember your information on all future chats. */
            />
          </Stack>
          <Stack mt="4" space="4">
            <Button
              data-element-id="profile-setting-back-button"
              disabled={isDisabled}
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
              <FormLabel
                data-element-id="profile-setting-name"
                htmlFor={nameInputID}
              >
                <Trans id="q8yluz" /* Your name */ />
              </FormLabel>
              <StyledTextInput
                data-element-id="profile-setting-name-input"
                id={nameInputID}
                ref={styledTextInputRef}
                name="name"
                value={selectedProfile.name || ""}
                placeholder={CoreI18n._({
                  id: "Yo1JjQ" /* e.g., John */,
                })}
                onChange={(event) =>
                  updateProfileField("name", event.target.value)
                }
              />
            </Stack>
            <Row align="start" gap="4">
              <Stack
                fill="slate"
                layout="row"
                align="center"
                justify="center"
                noShrink
                rounded="xl"
                overflow="hidden"
                className="w-[72px] h-[72px] text-slate-400"
              >
                {selectedProfile.picURL ? (
                  <img
                    src={selectedProfile.picURL}
                    alt={""}
                    className="w-full h-full object-cover error-fallback-gray"
                  />
                ) : (
                  <UserOutlineIcon className="h-8 w-8" />
                )}
              </Stack>
              <Stack minZero grow space="2">
                <FormLabel data-element-id="profile-setting-image">
                  <Trans id="evVq27" /* Profile image */ />
                </FormLabel>
                <WrappingRow align="center" gap="2">
                  <ImageUploader
                    isPublic={true}
                    disabled={!isMissing}
                    onLoadingStateChanged={setIsDisabled}
                    onUploaded={(event) => updateProfileField("picURL", event)}
                  />
                  {selectedProfile.picURL ? (
                    <NeutralButton
                      data-element-id="profile-setting-remove-image-button"
                      type="button"
                      disabled={isDisabled}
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
            <Stack space="2">
              <FieldHeading
                data-element-id="profile-setting-information"
                htmlFor={htmlFor}
                label={<Trans id="4B4RQ4" /* Your information */ />}
                hint={
                  <Trans
                    id="sbk2AF" /* Enter any information you want the AI assistant to remember about you here: */
                  />
                }
              />
              <StyledTextarea
                data-element-id="profile-setting-information-input"
                id={htmlFor}
                rows={5}
                name="information"
                value={selectedProfile.information || ""}
                placeholder={CoreI18n._({
                  id: "SO1bqa" /* e.g., I am a sales manager, I live in New York, I love playing guitar... */,
                })}
                onChange={(event) =>
                  updateProfileField("information", event.target.value)
                }
              />
            </Stack>
            <Stack space="2">
              <FieldHeading
                data-element-id="profile-setting-custom-instruction"
                htmlFor={htmlFor2}
                label={<Trans id="_VY1tU" /* Custom instruction */ />}
                hint={
                  <Trans
                    id="A2go2m" /* Let the AI know how to respond when this profile is used. */
                  />
                }
              />
              <StyledTextarea
                data-element-id="profile-setting-custom-instruction-input"
                id={htmlFor2}
                rows={3}
                name="custom-instruction"
                value={selectedProfile.customInstruction || ""}
                placeholder={CoreI18n._({
                  id: "7VW6TH" /* e.g., Respond casually. Use professional tone. Use short responses... */,
                })}
                onChange={(event) =>
                  updateProfileField("customInstruction", event.target.value)
                }
              />
            </Stack>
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
                              providerSettings: profile.providerSettings
                                ? null
                                : {},
                            },
                      );
                    }
                  }}
                />
                {selectedProfile.providerSettings ? (
                  <Stack space="4">
                    <ProvidersProviderSettingsView
                      providers={providers2}
                      providerSettings={selectedProfile.providerSettings}
                      onPatchSettings={handlePatchSettings}
                      onTestSettings={handleTestSettings}
                    />
                    {hasMatchingProviderSetting(selectedProfile) ? (
                      <ApiKeysEncryptCheckboxView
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
                disabled={isDisabled}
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
                <Column
                  data-element-id="profile-setting-profile-item"
                  data-element-key={userProfile.id}
                  gap="2"
                  key={userProfile.id}
                >
                  <Stack position="relative">
                    {found?.id === userProfile.id ? (
                      <Button
                        data-element-id="profile-setting-deselect-profile-button"
                        type="button"
                        aria-label={CoreI18n._({
                          id: "kWdFj-" /* Active profile. Click to deselect */,
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "8J70rq" /* Click to deselect the profile */,
                        })}
                        tone="positive"
                        rounded="full"
                        padding="iconMd"
                        position="absolute"
                        layer="10"
                        outlineColor="blue"
                        edge="top2"
                        pull="2"
                        className="end-2 hover:text-green-700 dark:hover:text-green-300"
                        onClick={handleClick}
                      >
                        <CheckCircleFilledIcon className="h-5 w-5" />
                      </Button>
                    ) : null}
                    <Button
                      data-element-id="profile-setting-select-profile-button"
                      type="button"
                      aria-pressed={found?.id === userProfile.id}
                      aria-label={CoreI18n._({
                        id: "xv2qIs" /* Use profile {profileName} */,
                        values: {
                          profileName: name,
                        },
                      })}
                      rounded="xl"
                      layout="rowCenter"
                      gap="2"
                      fullWidth
                      transition="all"
                      box="square"
                      cursor="pointer"
                      border
                      overflowHidden
                      outlineOffset
                      ring
                      line="slate"
                      group
                      outlineColor="blue"
                      outlineWidth="2"
                      fullHeight
                      className="hover:bg-slate-900/5 dark:hover:bg-white/5"
                      onClick={() => {
                        setUserProfiles(
                          userProfiles.map((userProfile2) => ({
                            ...userProfile2,
                            isCurrent: userProfile.id === userProfile2.id,
                          })),
                        );
                        onDone();
                        if (userProfile.id !== found?.id) {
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
                        <img
                          src={userProfile.picURL}
                          alt={""}
                          data-element-id="user-profile-image"
                          className="w-full h-full object-cover error-fallback-gray"
                        />
                      ) : (
                        <ProfileLeafIcon
                          data-element-id="user-profile-symbol"
                          className="h-6 w-6"
                        />
                      )}
                    </Button>
                  </Stack>
                  <Column align="center" gap="1">
                    <Paragraph
                      tone="strong"
                      scale="sm"
                      weight="semibold"
                      layout="row"
                      gap="1"
                      fullWidth
                      justify="center"
                    >
                      {hasMatchingProviderSetting(userProfile) ? (
                        <span
                          role="img"
                          aria-label={CoreI18n._({
                            id: "9uPju4" /* This profile has custom API keys linked */,
                          })}
                          data-tooltip-id="global"
                          data-tooltip-content={CoreI18n._({
                            id: "9uPju4" /* This profile has custom API keys linked */,
                          })}
                        >
                          <KeyVerticalIcon className="rotate-45 h-4 w-4 text-orange-600 dark:text-orange-400" />
                        </span>
                      ) : null}
                      <Text truncate>{name}</Text>
                    </Paragraph>
                    <CenteredRow gap="1">
                      <Button
                        data-element-id="profile-setting-edit-profile-button"
                        type="button"
                        data-profile-edit-id={userProfile.id}
                        aria-label={CoreI18n._({
                          id: "mMR0o_" /* Edit {profileName} */,
                          values: {
                            profileName: name,
                          },
                        })}
                        rounded="lg"
                        layout="rowCenter"
                        transition="colors"
                        box="square"
                        outlineOffset
                        ring
                        hoverFill="glassSoft"
                        h="9"
                        outlineColor="blue"
                        outlineWidth="2"
                        onClick={() => {
                          setSelectedProfile(userProfile);
                        }}
                      >
                        <EditPencilIcon className="w-[18px] h-[18px]" />
                      </Button>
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
                            userProfiles.filter(
                              (userProfile2) =>
                                userProfile2.id !== userProfile.id,
                            ),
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
                          <Text
                            data-tooltip-id="global"
                            data-tooltip-content={CoreI18n._({
                              id: "GdhD7H" /* Click again to confirm */,
                            })}
                            tone="error"
                            className="dark:text-red-400"
                            weight="semibold"
                            extraClassName="hover:underline"
                          >
                            <Trans id="Aqw8Kb" /* Sure? */ />
                          </Text>
                        )}
                      >
                        <TrashIcon className="w-[18px] h-[18px]" />
                      </ConfirmationButton>
                    </CenteredRow>
                  </Column>
                </Column>
              );
            })}
            <Column align="center" gap="2">
              <Button
                data-element-id="profile-setting-add-profile-button"
                aria-label={CoreI18n._({
                  id: "aoFVdB" /* Add profile */,
                })}
                rounded="xl"
                layout="rowCenter"
                gap="2"
                fullWidth
                transition="all"
                box="square"
                cursor="pointer"
                border
                line="blueStrong"
                group
                className="border-dashed dark:border-blue-400 hover:bg-slate-900/5 dark:hover:bg-white/5"
                onClick={() => {
                  const selectedProfile = {
                    id: uuidv4(),
                  };
                  setUserProfiles([...userProfiles, selectedProfile]);
                  setSelectedProfile(selectedProfile);
                  setIsAddingProfile(true);
                }}
              >
                <PlusIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </Button>
              <Paragraph scale="sm" weight="semibold" tone="strong">
                <Trans id="aoFVdB" /* Add profile */ />
              </Paragraph>
            </Column>
          </ResponsiveGrid>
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
