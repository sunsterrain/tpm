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
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { KeyVerticalIcon } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { ApiKeysEncryptCheckboxView } from "../ProviderSettings.jsx";
import { ProvidersProviderSettingsView } from "../ProviderSettings.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import {
  MUTED_TEXT_CLASS,
  LINK_BUTTON_CLASS,
  FIELD_LABEL_CLASS,
  NEUTRAL_BUTTON_CLASS,
  WARNING_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "../ProviderCatalog.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProfileSettingTitle } from "../components/text/ProfileSettingTitle.jsx";
import { Stack2, Stack4 } from "../components/layout/Stack.jsx";
import { WrappingRow2 } from "../components/layout/Row.jsx";
import { ProfileSettingProfileList } from "../components/layout/ProfileSettingProfileList.jsx";
import { Column2 } from "../components/layout/Column.jsx";
import { ProfileSettingDeselectProfileButton } from "../components/buttons/ProfileSettingDeselectProfileButton.jsx";
import { ProfileSettingSelectProfileButton } from "../components/buttons/ProfileSettingSelectProfileButton.jsx";
import { UserProfileImage } from "../components/media/UserProfileImage.jsx";
import { ProfileSettingEditProfileButton } from "../components/buttons/ProfileSettingEditProfileButton.jsx";
import { ProfileSettingAddProfileButton } from "../components/buttons/ProfileSettingAddProfileButton.jsx";
export function ProfileSettings({ hostConfig, onDone }) {
  let { i18n } = useLingui(),
    [userProfiles5, setUserProfiles5] = useUserProfiles5([]),
    [flag, setFlag] = React.useState(false),
    { providers, getProviderInfoByID, getProviderWithSettingsByID } =
      ProviderSettingsHook(),
    { createGenerator } = useGenerator(),
    providers2 = React.useMemo(
      () =>
        providers.filter((provider) =>
          provider.settingDefinitions?.some((value) => value.required),
        ),
      [providers],
    ),
    found = (userProfiles5 || []).find((item) => item.isCurrent),
    [selectedProfile, setSelectedProfile] = React.useState(null),
    [isDisabled, setIsDisabled] = React.useState(false),
    ref = React.useRef(null),
    divRef = React.useRef(null),
    value2 = React.useId(),
    value3 = React.useId(),
    value4 = React.useId(),
    id = selectedProfile?.id ?? null,
    _ = React.useRef(id),
    isMissing = !!(
      JsCookieJsCookie.get("typingmindcloud_token") ||
      JsCookieJsCookie.get("org_token")
    );
  React.useEffect(() => {
    if (_.current === id) return;
    let current = _.current;
    _.current = id;
    if (id) return void ref.current?.focus();
    if (!current) return;
    let element = divRef.current?.querySelector(
      `[data-profile-edit-id="${CSS.escape(current)}"]`,
    );
    element
      ? element.focus()
      : divRef.current?.querySelector("button")?.focus();
  }, [id]);
  let callback = (value, callback2) => {
      setUserProfiles5((previousUserProfiles5) =>
        Array.isArray(previousUserProfiles5)
          ? previousUserProfiles5.map(callback2)
          : previousUserProfiles5,
      );
      setSelectedProfile((previousSelectedProfile) =>
        previousSelectedProfile && previousSelectedProfile.id === value
          ? callback2(previousSelectedProfile)
          : previousSelectedProfile,
      );
    },
    callback3 = (value, value5) => {
      let value6 = selectedProfile?.id;
      value6 &&
        callback(value6, (value7) =>
          value7.id !== value6
            ? value7
            : {
                ...value7,
                [value]: value5,
              },
        );
    },
    handleTestSettings = async ({ providerID, settings = {} }) => {
      try {
        let providerInfoByID = getProviderInfoByID(providerID),
          providerEndpoints = resolveProviderEndpoints({
            providerInfo: providerInfoByID,
            settingValues: getDefaultProviderSettings({
              settingDefinitions: providerInfoByID.settingDefinitions,
              settingsValues: {
                ...(selectedProfile.providerSettings?.[providerID] || {}),
                ...settings,
              },
            }),
          }),
          generator = createGenerator({
            getProviderWithSettingsByID: (value) =>
              value === providerID
                ? providerEndpoints
                : getProviderWithSettingsByID(value),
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
    },
    handlePatchSettings = async ({ providerID, settings, shouldTest }) => {
      shouldTest &&
        (await handleTestSettings({
          providerID,
          settings,
        }));
      let value = selectedProfile?.id;
      value &&
        callback(value, (value5) =>
          value5.id !== value
            ? value5
            : {
                ...value5,
                providerSettings: {
                  ...(value5.providerSettings || {}),
                  [providerID]: {
                    ...(value5.providerSettings?.[providerID] || {}),
                    ...settings,
                  },
                },
              },
        );
    },
    callback4 = (value) =>
      Object.values(value.providerSettings || {}).some((item) =>
        Object.values(item || {}).some(Boolean),
      ),
    handleClick = () => {
      setUserProfiles5(
        userProfiles5.map((item) => ({
          ...item,
          isCurrent: void 0,
        })),
      );
    };
  return (
    <div className="antialiased">
      <ProfileSettingTitle>
        {selectedProfile ? (
          flag ? (
            <Trans id="aoFVdB" />
          ) : (
            <Trans id="9OpVZg" />
          )
        ) : (
          <Trans id="rguv_K" />
        )}
      </ProfileSettingTitle>
      {selectedProfile ? (
        <ReactJsxRuntime.Fragment>
          <div
            data-element-id="profile-setting-description"
            className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}
          >
            <Trans id="IaRlsW" />
          </div>
          <div className="mt-4 space-y-4">
            <button
              data-element-id="profile-setting-back-button"
              disabled={isDisabled}
              onClick={() => {
                setSelectedProfile(null);
                setFlag(false);
              }}
              className={joinClassNames(
                LINK_BUTTON_CLASS,
                "inline-flex items-center gap-1",
              )}
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <span>
                <Trans id="tgg7_2" />
              </span>
            </button>
            <Stack2>
              <label
                data-element-id="profile-setting-name"
                className={FIELD_LABEL_CLASS}
                htmlFor={value2}
              >
                <Trans id="q8yluz" />
              </label>
              <StyledTextInput
                data-element-id="profile-setting-name-input"
                id={value2}
                ref={ref}
                name="name"
                value={selectedProfile.name || ""}
                placeholder={CoreI18n._({
                  id: "Yo1JjQ",
                })}
                onChange={(event) => callback3("name", event.target.value)}
              />
            </Stack2>
            <div className="flex items-start gap-4">
              <div className="w-[72px] h-[72px] shrink-0 rounded-xl bg-slate-100 dark:bg-white/10 overflow-hidden flex items-center justify-center text-slate-400">
                {selectedProfile.picURL ? (
                  <img
                    src={selectedProfile.picURL}
                    alt={""}
                    className="w-full h-full object-cover error-fallback-gray"
                  />
                ) : (
                  <UserOutlineIcon className="h-8 w-8" />
                )}
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <label
                  data-element-id="profile-setting-image"
                  className={FIELD_LABEL_CLASS}
                >
                  <Trans id="evVq27" />
                </label>
                <WrappingRow2>
                  <ImageUploader
                    isPublic={true}
                    disabled={!isMissing}
                    onLoadingStateChanged={setIsDisabled}
                    onUploaded={(event) => callback3("picURL", event)}
                  />
                  {selectedProfile.picURL ? (
                    <button
                      data-element-id="profile-setting-remove-image-button"
                      type="button"
                      disabled={isDisabled}
                      className={joinClassNames(
                        NEUTRAL_BUTTON_CLASS,
                        "disabled:text-neutral-400 disabled:hover:bg-transparent",
                      )}
                      onClick={() => callback3("picURL", "")}
                    >
                      <Trans id="t_YqKh" />
                    </button>
                  ) : null}
                </WrappingRow2>
                {isMissing ? null : (
                  <div className={WARNING_NOTICE_CLASS}>
                    <Trans id="H7F5bT" />
                  </div>
                )}
              </div>
            </div>
            <Stack2>
              <div>
                <label
                  data-element-id="profile-setting-information"
                  className={FIELD_LABEL_CLASS}
                  htmlFor={value3}
                >
                  <Trans id="4B4RQ4" />
                </label>
                <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                  <Trans id="sbk2AF" />
                </div>
              </div>
              <StyledTextarea
                data-element-id="profile-setting-information-input"
                id={value3}
                rows={5}
                name="information"
                value={selectedProfile.information || ""}
                placeholder={CoreI18n._({
                  id: "SO1bqa",
                })}
                onChange={(event) =>
                  callback3("information", event.target.value)
                }
              />
            </Stack2>
            <Stack2>
              <div>
                <label
                  data-element-id="profile-setting-custom-instruction"
                  className={FIELD_LABEL_CLASS}
                  htmlFor={value4}
                >
                  <Trans id="_VY1tU" />
                </label>
                <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                  <Trans id="A2go2m" />
                </div>
              </div>
              <StyledTextarea
                data-element-id="profile-setting-custom-instruction-input"
                id={value4}
                rows={3}
                name="custom-instruction"
                value={selectedProfile.customInstruction || ""}
                placeholder={CoreI18n._({
                  id: "7VW6TH",
                })}
                onChange={(event) =>
                  callback3("customInstruction", event.target.value)
                }
              />
            </Stack2>
            {!hostConfig.managed || hostConfig.allowUserAPIKey ? (
              <Stack4 key={selectedProfile.id}>
                <ConfigurableToggleSwitch
                  data-element-id="profile-setting-assign-api-keys-toggle"
                  size="small"
                  labelOrder="last"
                  labelClassName="text-sm font-semibold"
                  label={CoreI18n._({
                    id: "veO8PQ",
                  })}
                  description={CoreI18n._({
                    id: "tkUj2P",
                  })}
                  enabled={!!selectedProfile.providerSettings}
                  setEnabled={() => {
                    let value = selectedProfile?.id;
                    value &&
                      callback(value, (value5) =>
                        value5.id !== value
                          ? value5
                          : {
                              ...value5,
                              providerSettings: value5.providerSettings
                                ? null
                                : {},
                            },
                      );
                  }}
                />
                {selectedProfile.providerSettings ? (
                  <Stack4>
                    <ProvidersProviderSettingsView
                      providers={providers2}
                      providerSettings={selectedProfile.providerSettings}
                      onPatchSettings={handlePatchSettings}
                      onTestSettings={handleTestSettings}
                    />
                    {callback4(selectedProfile) ? (
                      <ApiKeysEncryptCheckboxView
                        selectedProfile={selectedProfile}
                        setSelectedProfile={setSelectedProfile}
                      />
                    ) : null}
                  </Stack4>
                ) : null}
              </Stack4>
            ) : null}
            <div className="flex justify-end pt-2">
              <ThemedButton
                data-element-id="profile-setting-save-button"
                disabled={isDisabled}
                onClick={() => {
                  setSelectedProfile(null);
                  setFlag(false);
                }}
              >
                <Trans id="DPfwMq" />
              </ThemedButton>
            </div>
          </div>
        </ReactJsxRuntime.Fragment>
      ) : (
        <ReactJsxRuntime.Fragment>
          <div
            data-element-id="profile-setting-description"
            className={joinClassNames(MUTED_TEXT_CLASS, "mt-1 space-y-1")}
          >
            <div>
              <Trans id="2B2riu" />
            </div>
            <div className="pt-6">
              {userProfiles5?.length ? (
                <Trans id="8vh_DW" />
              ) : (
                <Trans id="8nSiib" />
              )}
            </div>
          </div>
          <ProfileSettingProfileList ref={divRef}>
            {userProfiles5.map((item) => {
              let name =
                item.name ||
                CoreI18n._({
                  id: "MEIAzV",
                });
              return (
                <Column2
                  data-element-id="profile-setting-profile-item"
                  data-element-key={item.id}
                  key={item.id}
                >
                  <div className="relative">
                    {found?.id === item.id ? (
                      <ProfileSettingDeselectProfileButton
                        type="button"
                        aria-label={CoreI18n._({
                          id: "kWdFj-",
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "8J70rq",
                        })}
                        onClick={handleClick}
                      >
                        <CheckCircleFilledIcon className="h-5 w-5" />
                      </ProfileSettingDeselectProfileButton>
                    ) : null}
                    <ProfileSettingSelectProfileButton
                      type="button"
                      aria-pressed={found?.id === item.id}
                      aria-label={CoreI18n._({
                        id: "xv2qIs",
                        values: {
                          profileName: name,
                        },
                      })}
                      onClick={() => {
                        setUserProfiles5(
                          userProfiles5.map((item2) => ({
                            ...item2,
                            isCurrent: item.id === item2.id,
                          })),
                        );
                        onDone();
                        item.id !== found?.id &&
                          (item.name
                            ? toast.success(
                                CoreI18n._({
                                  id: "kW6uow",
                                  values: {
                                    0: item.name,
                                  },
                                }),
                              )
                            : toast.success(
                                CoreI18n._({
                                  id: "qzMmix",
                                }),
                              ));
                      }}
                    >
                      {item.picURL ? (
                        <UserProfileImage src={item.picURL} alt={""} />
                      ) : (
                        <ProfileLeafIcon
                          data-element-id="user-profile-symbol"
                          className="h-6 w-6"
                        />
                      )}
                    </ProfileSettingSelectProfileButton>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <p className="flex w-full items-center justify-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {callback4(item) ? (
                        <span
                          role="img"
                          aria-label={CoreI18n._({
                            id: "9uPju4",
                          })}
                          data-tooltip-id="global"
                          data-tooltip-content={CoreI18n._({
                            id: "9uPju4",
                          })}
                        >
                          <KeyVerticalIcon className="rotate-45 h-4 w-4 text-orange-600 dark:text-orange-400" />
                        </span>
                      ) : null}
                      <span className="truncate">{name}</span>
                    </p>
                    <div className="flex items-center justify-center gap-1">
                      <ProfileSettingEditProfileButton
                        type="button"
                        data-profile-edit-id={item.id}
                        aria-label={CoreI18n._({
                          id: "mMR0o_",
                          values: {
                            profileName: name,
                          },
                        })}
                        onClick={() => {
                          setSelectedProfile(item);
                        }}
                      >
                        <EditPencilIcon className="w-[18px] h-[18px]" />
                      </ProfileSettingEditProfileButton>
                      <ConfirmationButton
                        data-element-id="profile-setting-delete-profile-button"
                        aria-label={CoreI18n._({
                          id: "EB3Sdu",
                          values: {
                            profileName: name,
                          },
                        })}
                        onConfirmed={() => {
                          setUserProfiles5(
                            userProfiles5.filter(
                              (item2) => item2.id !== item.id,
                            ),
                          );
                        }}
                        className="h-9 px-2.5 flex items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        confirmText={() => (
                          <span
                            data-tooltip-id="global"
                            data-tooltip-content={CoreI18n._({
                              id: "GdhD7H",
                            })}
                            className="text-red-500 dark:text-red-400 font-semibold hover:underline"
                          >
                            <Trans id="Aqw8Kb" />
                          </span>
                        )}
                      >
                        <TrashIcon className="w-[18px] h-[18px]" />
                      </ConfirmationButton>
                    </div>
                  </div>
                </Column2>
              );
            })}
            <div className="flex flex-col items-center gap-2">
              <ProfileSettingAddProfileButton
                aria-label={CoreI18n._({
                  id: "aoFVdB",
                })}
                onClick={() => {
                  let selectedProfile2 = {
                    id: uuidv4(),
                  };
                  setUserProfiles5([...userProfiles5, selectedProfile2]);
                  setSelectedProfile(selectedProfile2);
                  setFlag(true);
                }}
              >
                <PlusIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </ProfileSettingAddProfileButton>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                <Trans id="aoFVdB" />
              </p>
            </div>
          </ProfileSettingProfileList>
          <div className="mt-6 flex justify-end">
            <ThemedButton
              data-element-id="profile-setting-save-button"
              theme="slate"
              onClick={() => {
                onDone && onDone();
              }}
            >
              <Trans id="yz7wBu" />
            </ThemedButton>
          </div>
        </ReactJsxRuntime.Fragment>
      )}
    </div>
  );
}
