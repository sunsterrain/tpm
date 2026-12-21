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
import { useUserProfiles5, mO, ProfileLeafIcon } from "../ChatPage.jsx";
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
export function ProfileSettings({ hostConfig, onDone }) {
  let { i18n } = useLingui(),
    [userProfiles5, setUserProfiles5] = useUserProfiles5([]),
    [i, r] = React.useState(false),
    { providers, getProviderInfoByID, getProviderWithSettingsByID } =
      ProviderSettingsHook(),
    { createGenerator } = useGenerator(),
    u = React.useMemo(
      () =>
        providers.filter((e) => e.settingDefinitions?.some((e) => e.required)),
      [providers],
    ),
    m = (userProfiles5 || []).find((e) => e.isCurrent),
    [selectedProfile, setSelectedProfile] = React.useState(null),
    [b, j] = React.useState(false),
    v = React.useRef(null),
    divRef = React.useRef(null),
    y = React.useId(),
    k = React.useId(),
    N = React.useId(),
    C = selectedProfile?.id ?? null,
    _ = React.useRef(C),
    O = !!(
      JsCookieJsCookie.get("typingmindcloud_token") ||
      JsCookieJsCookie.get("org_token")
    );
  React.useEffect(() => {
    if (_.current === C) return;
    let e = _.current;
    _.current = C;
    if (C) return void v.current?.focus();
    if (!e) return;
    let t = divRef.current?.querySelector(
      `[data-profile-edit-id="${CSS.escape(e)}"]`,
    );
    t ? t.focus() : divRef.current?.querySelector("button")?.focus();
  }, [C]);
  let S = (e, t) => {
      setUserProfiles5((e) => (Array.isArray(e) ? e.map(t) : e));
      setSelectedProfile((s) => (s && s.id === e ? t(s) : s));
    },
    L = (e, t) => {
      let s = selectedProfile?.id;
      s &&
        S(s, (a) =>
          a.id !== s
            ? a
            : {
                ...a,
                [e]: t,
              },
        );
    },
    M = async ({ providerID, settings = {} }) => {
      try {
        let s = getProviderInfoByID(providerID),
          a = resolveProviderEndpoints({
            providerInfo: s,
            settingValues: getDefaultProviderSettings({
              settingDefinitions: s.settingDefinitions,
              settingsValues: {
                ...(selectedProfile.providerSettings?.[providerID] || {}),
                ...settings,
              },
            }),
          }),
          n = createGenerator({
            getProviderWithSettingsByID: (t) =>
              t === providerID ? a : getProviderWithSettingsByID(t),
          });
        await handleProviderInfoWithSettingsTestModel({
          providerInfoWithSettings: a,
          testModel: ({ modelID }) =>
            n.getFirstResponseMessage({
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
          }) || i18n._(mO),
        );
      }
    },
    I = async ({ providerID, settings, shouldTest }) => {
      shouldTest &&
        (await M({
          providerID,
          settings,
        }));
      let a = selectedProfile?.id;
      a &&
        S(a, (s) =>
          s.id !== a
            ? s
            : {
                ...s,
                providerSettings: {
                  ...(s.providerSettings || {}),
                  [providerID]: {
                    ...(s.providerSettings?.[providerID] || {}),
                    ...settings,
                  },
                },
              },
        );
    },
    A = (e) =>
      Object.values(e.providerSettings || {}).some((e) =>
        Object.values(e || {}).some(Boolean),
      ),
    P = () => {
      setUserProfiles5(
        userProfiles5.map((e) => ({
          ...e,
          isCurrent: void 0,
        })),
      );
    };
  return (
    <div className="antialiased">
      <h2
        data-element-id="profile-setting-title"
        className="text-xl text-center font-semibold text-slate-900 dark:text-white"
      >
        {selectedProfile ? (
          i ? (
            <Trans id="aoFVdB" />
          ) : (
            <Trans id="9OpVZg" />
          )
        ) : (
          <Trans id="rguv_K" />
        )}
      </h2>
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
              disabled={b}
              onClick={() => {
                setSelectedProfile(null);
                r(false);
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
            <div className="space-y-2">
              <label
                data-element-id="profile-setting-name"
                className={FIELD_LABEL_CLASS}
                htmlFor={y}
              >
                <Trans id="q8yluz" />
              </label>
              <StyledTextInput
                data-element-id="profile-setting-name-input"
                id={y}
                ref={v}
                name="name"
                value={selectedProfile.name || ""}
                placeholder={CoreI18n._({
                  id: "Yo1JjQ",
                })}
                onChange={(e) => L("name", e.target.value)}
              />
            </div>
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
                <div className="flex flex-wrap items-center gap-2">
                  <ImageUploader
                    isPublic={true}
                    disabled={!O}
                    onLoadingStateChanged={j}
                    onUploaded={(e) => L("picURL", e)}
                  />
                  {selectedProfile.picURL ? (
                    <button
                      data-element-id="profile-setting-remove-image-button"
                      type="button"
                      disabled={b}
                      className={joinClassNames(
                        NEUTRAL_BUTTON_CLASS,
                        "disabled:text-neutral-400 disabled:hover:bg-transparent",
                      )}
                      onClick={() => L("picURL", "")}
                    >
                      <Trans id="t_YqKh" />
                    </button>
                  ) : null}
                </div>
                {O ? null : (
                  <div className={WARNING_NOTICE_CLASS}>
                    <Trans id="H7F5bT" />
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <div>
                <label
                  data-element-id="profile-setting-information"
                  className={FIELD_LABEL_CLASS}
                  htmlFor={k}
                >
                  <Trans id="4B4RQ4" />
                </label>
                <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                  <Trans id="sbk2AF" />
                </div>
              </div>
              <StyledTextarea
                data-element-id="profile-setting-information-input"
                id={k}
                rows={5}
                name="information"
                value={selectedProfile.information || ""}
                placeholder={CoreI18n._({
                  id: "SO1bqa",
                })}
                onChange={(e) => L("information", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <div>
                <label
                  data-element-id="profile-setting-custom-instruction"
                  className={FIELD_LABEL_CLASS}
                  htmlFor={N}
                >
                  <Trans id="_VY1tU" />
                </label>
                <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                  <Trans id="A2go2m" />
                </div>
              </div>
              <StyledTextarea
                data-element-id="profile-setting-custom-instruction-input"
                id={N}
                rows={3}
                name="custom-instruction"
                value={selectedProfile.customInstruction || ""}
                placeholder={CoreI18n._({
                  id: "7VW6TH",
                })}
                onChange={(e) => L("customInstruction", e.target.value)}
              />
            </div>
            {!hostConfig.managed || hostConfig.allowUserAPIKey ? (
              <div className="space-y-4" key={selectedProfile.id}>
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
                    let e = selectedProfile?.id;
                    e &&
                      S(e, (t) =>
                        t.id !== e
                          ? t
                          : {
                              ...t,
                              providerSettings: t.providerSettings ? null : {},
                            },
                      );
                  }}
                />
                {selectedProfile.providerSettings ? (
                  <div className="space-y-4">
                    <ProvidersProviderSettingsView
                      providers={u}
                      providerSettings={selectedProfile.providerSettings}
                      onPatchSettings={I}
                      onTestSettings={M}
                    />
                    {A(selectedProfile) ? (
                      <ApiKeysEncryptCheckboxView
                        selectedProfile={selectedProfile}
                        setSelectedProfile={setSelectedProfile}
                      />
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="flex justify-end pt-2">
              <ThemedButton
                data-element-id="profile-setting-save-button"
                disabled={b}
                onClick={() => {
                  setSelectedProfile(null);
                  r(false);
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
          <div
            data-element-id="profile-setting-profile-list"
            ref={divRef}
            className="mt-2 grid grid-cols-3 sm:grid-cols-4 gap-4"
          >
            {userProfiles5.map((e) => {
              let s =
                e.name ||
                CoreI18n._({
                  id: "MEIAzV",
                });
              return (
                <div
                  data-element-id="profile-setting-profile-item"
                  data-element-key={e.id}
                  className="flex flex-col gap-2"
                  key={e.id}
                >
                  <div className="relative">
                    {m?.id === e.id ? (
                      <button
                        data-element-id="profile-setting-deselect-profile-button"
                        type="button"
                        aria-label={CoreI18n._({
                          id: "kWdFj-",
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "8J70rq",
                        })}
                        className="absolute top-2 end-2 z-10 -m-2 rounded-full p-2 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 focus-visible:outline-blue-600"
                        onClick={P}
                      >
                        <CheckCircleFilledIcon className="h-5 w-5" />
                      </button>
                    ) : null}
                    <button
                      data-element-id="profile-setting-select-profile-button"
                      type="button"
                      aria-pressed={m?.id === e.id}
                      aria-label={CoreI18n._({
                        id: "xv2qIs",
                        values: {
                          profileName: s,
                        },
                      })}
                      className="border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center w-full h-full aspect-square gap-2 rounded-xl border overflow-hidden group cursor-pointer hover:bg-slate-900/5 dark:hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      onClick={() => {
                        setUserProfiles5(
                          userProfiles5.map((t) => ({
                            ...t,
                            isCurrent: e.id === t.id,
                          })),
                        );
                        onDone();
                        e.id !== m?.id &&
                          (e.name
                            ? toast.success(
                                CoreI18n._({
                                  id: "kW6uow",
                                  values: {
                                    0: e.name,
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
                      {e.picURL ? (
                        <img
                          src={e.picURL}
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
                    </button>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <p className="flex w-full items-center justify-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {A(e) ? (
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
                      <span className="truncate">{s}</span>
                    </p>
                    <div className="flex items-center justify-center gap-1">
                      <button
                        data-element-id="profile-setting-edit-profile-button"
                        type="button"
                        data-profile-edit-id={e.id}
                        aria-label={CoreI18n._({
                          id: "mMR0o_",
                          values: {
                            profileName: s,
                          },
                        })}
                        className="h-9 aspect-square flex items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        onClick={() => {
                          setSelectedProfile(e);
                        }}
                      >
                        <EditPencilIcon className="w-[18px] h-[18px]" />
                      </button>
                      <ConfirmationButton
                        data-element-id="profile-setting-delete-profile-button"
                        aria-label={CoreI18n._({
                          id: "EB3Sdu",
                          values: {
                            profileName: s,
                          },
                        })}
                        onConfirmed={() => {
                          setUserProfiles5(
                            userProfiles5.filter((t) => t.id !== e.id),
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
                </div>
              );
            })}
            <div className="flex flex-col items-center gap-2">
              <button
                data-element-id="profile-setting-add-profile-button"
                aria-label={CoreI18n._({
                  id: "aoFVdB",
                })}
                className="border-dashed border-blue-600 dark:border-blue-400 transition-all flex items-center justify-center w-full aspect-square gap-2 rounded-xl border group cursor-pointer hover:bg-slate-900/5 dark:hover:bg-white/5"
                onClick={() => {
                  let e = {
                    id: uuidv4(),
                  };
                  setUserProfiles5([...userProfiles5, e]);
                  setSelectedProfile(e);
                  r(true);
                }}
              >
                <PlusIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </button>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                <Trans id="aoFVdB" />
              </p>
            </div>
          </div>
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
