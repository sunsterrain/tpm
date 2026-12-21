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
import { Translation, useUserProfiles5, ProviderSettingsHookApi, ModelResponseApi, JsCookie, ProviderCatalogApi, ApiErrorTranslationsApi, mO, ChatUtilitiesApi, AccountFormStylesApi, ChevronLeftIconApi, StyledTextInputApi, Locale, UserOutlineIconApi, ImageUploaderApi, StyledTextareaApi, ConfigurableToggleSwitchApi, ProviderSettingsSection1, ProviderSettingsSection5, ThemedButtonApi, CheckCircleFilledIconApi, ReactHotToast, WidthHeightView25, AccountLocaleAndAuthIconsSection1, EditPencilIconApi, ConfirmationButtonApi, TrashIconApi, UuidUtilitiesApi, ChatStorageSection13 } from "../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ProfileSettings({
  hostConfig,
  onDone
}) {
  let {
      i18n
    } = (0, Translation.z)(),
    [userProfiles5, setUserProfiles5] = useUserProfiles5([]),
    [i, r] = (0, React.useState)(false),
    {
      providers,
      getProviderInfoByID,
      getProviderWithSettingsByID
    } = (0, ProviderSettingsHookApi.f)(),
    {
      createGenerator
    } = (0, ModelResponseApi.f)(),
    u = (0, React.useMemo)(() => providers.filter(e => e.settingDefinitions?.some(e => e.required)), [providers]),
    m = (userProfiles5 || []).find(e => e.isCurrent),
    [selectedProfile, setSelectedProfile] = (0, React.useState)(null),
    [b, j] = (0, React.useState)(false),
    v = (0, React.useRef)(null),
    divRef = (0, React.useRef)(null),
    y = (0, React.useId)(),
    k = (0, React.useId)(),
    N = (0, React.useId)(),
    C = selectedProfile?.id ?? null,
    _ = (0, React.useRef)(C),
    O = !!(JsCookie.f.get("typingmindcloud_token") || JsCookie.f.get("org_token"));
  (0, React.useEffect)(() => {
    if (_.current === C) return;
    let e = _.current;
    if (_.current = C, C) return void v.current?.focus();
    if (!e) return;
    let t = divRef.current?.querySelector(`[data-profile-edit-id="${CSS.escape(e)}"]`);
    t ? t.focus() : divRef.current?.querySelector("button")?.focus();
  }, [C]);
  let S = (e, t) => {
      setUserProfiles5(e => Array.isArray(e) ? e.map(t) : e), setSelectedProfile(s => s && s.id === e ? t(s) : s);
    },
    L = (e, t) => {
      let s = selectedProfile?.id;
      s && S(s, a => a.id !== s ? a : {
        ...a,
        [e]: t
      });
    },
    M = async ({
      providerID,
      settings = {}
    }) => {
      try {
        let s = getProviderInfoByID(providerID),
          a = (0, ProviderCatalogApi.e)({
            providerInfo: s,
            settingValues: (0, ProviderCatalogApi.N)({
              settingDefinitions: s.settingDefinitions,
              settingsValues: {
                ...(selectedProfile.providerSettings?.[providerID] || {}),
                ...settings
              }
            })
          }),
          n = createGenerator({
            getProviderWithSettingsByID: t => t === providerID ? a : getProviderWithSettingsByID(t)
          });
        await (0, ProviderCatalogApi.h)({
          providerInfoWithSettings: a,
          testModel: ({
            modelID
          }) => n.getFirstResponseMessage({
            model: modelID,
            historyMessages: [{
              role: "user",
              content: "Hello"
            }]
          })
        });
      } catch (error) {
        throw Error((0, ApiErrorTranslationsApi.f)({
          i18n,
          message: error?.message
        }) || i18n._(mO));
      }
    },
    I = async ({
      providerID,
      settings,
      shouldTest
    }) => {
      shouldTest && (await M({
        providerID,
        settings
      }));
      let a = selectedProfile?.id;
      a && S(a, s => s.id !== a ? s : {
        ...s,
        providerSettings: {
          ...(s.providerSettings || {}),
          [providerID]: {
            ...(s.providerSettings?.[providerID] || {}),
            ...settings
          }
        }
      });
    },
    A = e => Object.values(e.providerSettings || {}).some(e => Object.values(e || {}).some(Boolean)),
    P = () => {
      setUserProfiles5(userProfiles5.map(e => ({
        ...e,
        isCurrent: void 0
      })));
    };
  return <div className={"antialiased"}>
      {[<h2 data-element-id={"profile-setting-title"} className={"text-xl text-center font-semibold text-slate-900 dark:text-white"}>
          {selectedProfile ? i ? <Translation.O id={"aoFVdB"} /> : <Translation.O id={"9OpVZg"} /> : <Translation.O id={"rguv_K"} />}
        </h2>, selectedProfile ? <ReactJsxRuntime.Fragment>
            {[<div data-element-id={"profile-setting-description"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                {<Translation.O id={"IaRlsW"} />}
              </div>, <div className={"mt-4 space-y-4"}>
                {[<button data-element-id={"profile-setting-back-button"} disabled={b} onClick={() => {
          setSelectedProfile(null), r(false);
        }} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "inline-flex items-center gap-1")}>
                    {[<ChevronLeftIcon className={"w-4 h-4"} />, <span>{<Translation.O id={"tgg7_2"} />}</span>]}
                  </button>, <div className={"space-y-2"}>
                    {[<label data-element-id={"profile-setting-name"} className={AccountFormStylesApi.P} htmlFor={y}>
                        {<Translation.O id={"q8yluz"} />}
                      </label>, <StyledTextInput data-element-id={"profile-setting-name-input"} id={y} ref={v} name={"name"} value={selectedProfile.name || ""} placeholder={Locale.f._({
            id: "Yo1JjQ"
          })} onChange={e => L("name", e.target.value)} />]}
                  </div>, <div className={"flex items-start gap-4"}>
                    {[<div className={"w-[72px] h-[72px] shrink-0 rounded-xl bg-slate-100 dark:bg-white/10 overflow-hidden flex items-center justify-center text-slate-400"}>
                        {selectedProfile.picURL ? <img src={selectedProfile.picURL} alt={""} className={"w-full h-full object-cover error-fallback-gray"} /> : <UserOutlineIcon className={"h-8 w-8"} />}
                      </div>, <div className={"min-w-0 flex-1 space-y-2"}>
                        {[<label data-element-id={"profile-setting-image"} className={AccountFormStylesApi.P}>
                            {<Translation.O id={"evVq27"} />}
                          </label>, <div className={"flex flex-wrap items-center gap-2"}>
                            {[<ImageUploaderApi.f isPublic={true} disabled={!O} onLoadingStateChanged={j} onUploaded={e => L("picURL", e)} />, selectedProfile.picURL ? <button data-element-id={"profile-setting-remove-image-button"} type={"button"} disabled={b} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.T, "disabled:text-neutral-400 disabled:hover:bg-transparent")} onClick={() => L("picURL", "")}>
                                  {<Translation.O id={"t_YqKh"} />}
                                </button> : null]}
                          </div>, O ? null : <div className={AccountFormStylesApi.E}>
                              {<Translation.O id={"H7F5bT"} />}
                            </div>]}
                      </div>]}
                  </div>, <div className={"space-y-2"}>
                    {[<div>
                        {[<label data-element-id={"profile-setting-information"} className={AccountFormStylesApi.P} htmlFor={k}>
                            {<Translation.O id={"4B4RQ4"} />}
                          </label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                            {<Translation.O id={"sbk2AF"} />}
                          </div>]}
                      </div>, <StyledTextarea data-element-id={"profile-setting-information-input"} id={k} rows={5} name={"information"} value={selectedProfile.information || ""} placeholder={Locale.f._({
            id: "SO1bqa"
          })} onChange={e => L("information", e.target.value)} />]}
                  </div>, <div className={"space-y-2"}>
                    {[<div>
                        {[<label data-element-id={"profile-setting-custom-instruction"} className={AccountFormStylesApi.P} htmlFor={N}>
                            {<Translation.O id={"_VY1tU"} />}
                          </label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                            {<Translation.O id={"A2go2m"} />}
                          </div>]}
                      </div>, <StyledTextarea data-element-id={"profile-setting-custom-instruction-input"} id={N} rows={3} name={"custom-instruction"} value={selectedProfile.customInstruction || ""} placeholder={Locale.f._({
            id: "7VW6TH"
          })} onChange={e => L("customInstruction", e.target.value)} />]}
                  </div>, !hostConfig.managed || hostConfig.allowUserAPIKey ? <div className={"space-y-4"} key={selectedProfile.id}>
                      {[<ConfigurableToggleSwitch data-element-id={"profile-setting-assign-api-keys-toggle"} size={"small"} labelOrder={"last"} labelClassName={"text-sm font-semibold"} label={Locale.f._({
            id: "veO8PQ"
          })} description={Locale.f._({
            id: "tkUj2P"
          })} enabled={!!selectedProfile.providerSettings} setEnabled={() => {
            let e = selectedProfile?.id;
            e && S(e, t => t.id !== e ? t : {
              ...t,
              providerSettings: t.providerSettings ? null : {}
            });
          }} />, selectedProfile.providerSettings ? <div className={"space-y-4"}>
                            {[<ProviderSettingsSection1.f providers={u} providerSettings={selectedProfile.providerSettings} onPatchSettings={I} onTestSettings={M} />, A(selectedProfile) ? <ProviderSettingsSection5.f selectedProfile={selectedProfile} setSelectedProfile={setSelectedProfile} /> : null]}
                          </div> : null]}
                    </div> : null, <div className={"flex justify-end pt-2"}>
                    {<ThemedButton data-element-id={"profile-setting-save-button"} disabled={b} onClick={() => {
            setSelectedProfile(null), r(false);
          }}>
                        {<Translation.O id={"DPfwMq"} />}
                      </ThemedButton>}
                  </div>]}
              </div>]}
          </ReactJsxRuntime.Fragment> : <ReactJsxRuntime.Fragment>
            {[<div data-element-id={"profile-setting-description"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1 space-y-1")}>
                {[<div>{<Translation.O id={"2B2riu"} />}</div>, <div className={"pt-6"}>
                    {userProfiles5?.length ? <Translation.O id={"8vh_DW"} /> : <Translation.O id={"8nSiib"} />}
                  </div>]}
              </div>, <div data-element-id={"profile-setting-profile-list"} ref={divRef} className={"mt-2 grid grid-cols-3 sm:grid-cols-4 gap-4"}>
                {[userProfiles5.map(e => {
          let s = e.name || Locale.f._({
            id: "MEIAzV"
          });
          return <div data-element-id={"profile-setting-profile-item"} data-element-key={e.id} className={"flex flex-col gap-2"} key={e.id}>
                        {[<div className={"relative"}>
                            {[m?.id === e.id ? <button data-element-id={"profile-setting-deselect-profile-button"} type={"button"} aria-label={Locale.f._({
                id: "kWdFj-"
              })} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                id: "8J70rq"
              })} className={"absolute top-2 end-2 z-10 -m-2 rounded-full p-2 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 focus-visible:outline-blue-600"} onClick={P}>
                                  {<CheckCircleFilledIcon className={"h-5 w-5"} />}
                                </button> : null, <button data-element-id={"profile-setting-select-profile-button"} type={"button"} aria-pressed={m?.id === e.id} aria-label={Locale.f._({
                id: "xv2qIs",
                values: {
                  profileName: s
                }
              })} className={"border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center w-full h-full aspect-square gap-2 rounded-xl border overflow-hidden group cursor-pointer hover:bg-slate-900/5 dark:hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"} onClick={() => {
                setUserProfiles5(userProfiles5.map(t => ({
                  ...t,
                  isCurrent: e.id === t.id
                }))), onDone(), e.id !== m?.id && (e.name ? ReactHotToast.U.success(Locale.f._({
                  id: "kW6uow",
                  values: {
                    0: e.name
                  }
                })) : ReactHotToast.U.success(Locale.f._({
                  id: "qzMmix"
                })));
              }}>
                                {e.picURL ? <img src={e.picURL} alt={""} data-element-id={"user-profile-image"} className={"w-full h-full object-cover error-fallback-gray"} /> : <WidthHeightView25 data-element-id={"user-profile-symbol"} className={"h-6 w-6"} />}
                              </button>]}
                          </div>, <div className={"flex flex-col items-center gap-1"}>
                            {[<p className={"flex w-full items-center justify-center gap-1 text-sm font-semibold text-slate-900 dark:text-white"}>
                                {[A(e) ? <span role={"img"} aria-label={Locale.f._({
                  id: "9uPju4"
                })} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                  id: "9uPju4"
                })}>
                                      {<AccountLocaleAndAuthIconsSection1.f className={"rotate-45 h-4 w-4 text-orange-600 dark:text-orange-400"} />}
                                    </span> : null, <span className={"truncate"}>{s}</span>]}
                              </p>, <div className={"flex items-center justify-center gap-1"}>
                                {[<button data-element-id={"profile-setting-edit-profile-button"} type={"button"} data-profile-edit-id={e.id} aria-label={Locale.f._({
                  id: "mMR0o_",
                  values: {
                    profileName: s
                  }
                })} className={"h-9 aspect-square flex items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"} onClick={() => {
                  setSelectedProfile(e);
                }}>
                                    {<EditPencilIcon className={"w-[18px] h-[18px]"} />}
                                  </button>, <ConfirmationButton data-element-id={"profile-setting-delete-profile-button"} aria-label={Locale.f._({
                  id: "EB3Sdu",
                  values: {
                    profileName: s
                  }
                })} onConfirmed={() => {
                  setUserProfiles5(userProfiles5.filter(t => t.id !== e.id));
                }} className={"h-9 px-2.5 flex items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"} confirmText={() => <span data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
                  id: "GdhD7H"
                })} className={"text-red-500 dark:text-red-400 font-semibold hover:underline"}>
                                        {<Translation.O id={"Aqw8Kb"} />}
                                      </span>}>
                                    {<TrashIcon className={"w-[18px] h-[18px]"} />}
                                  </ConfirmationButton>]}
                              </div>]}
                          </div>]}
                      </div>;
        }), <div className={"flex flex-col items-center gap-2"}>
                    {[<button data-element-id={"profile-setting-add-profile-button"} aria-label={Locale.f._({
            id: "aoFVdB"
          })} className={"border-dashed border-blue-600 dark:border-blue-400 transition-all flex items-center justify-center w-full aspect-square gap-2 rounded-xl border group cursor-pointer hover:bg-slate-900/5 dark:hover:bg-white/5"} onClick={() => {
            let e = {
              id: (0, UuidUtilitiesApi.f)()
            };
            setUserProfiles5([...userProfiles5, e]), setSelectedProfile(e), r(true);
          }}>
                        {<ChatStorageSection13.f className={"h-6 w-6 text-blue-600 dark:text-blue-400"} />}
                      </button>, <p className={"text-sm font-semibold text-slate-900 dark:text-white"}>
                        {<Translation.O id={"aoFVdB"} />}
                      </p>]}
                  </div>]}
              </div>, <div className={"mt-6 flex justify-end"}>
                {<ThemedButton data-element-id={"profile-setting-save-button"} theme={"slate"} onClick={() => {
          onDone && onDone();
        }}>
                    {<Translation.O id={"yz7wBu"} />}
                  </ThemedButton>}
              </div>]}
          </ReactJsxRuntime.Fragment>]}
    </div>;
}
