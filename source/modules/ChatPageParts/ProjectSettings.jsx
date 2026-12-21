import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { ChatRuntimeContextApi, SessionApi, useSyncSettingsEnabledMap2, HostedUserProviderApi, useMemorySettings2, MemoryCommandRuntimeSection5, uX, ChatUtilitiesApi, InstalledModelsHookApi, UserCharactersHookApi, UuidUtilitiesApi, Locale, ChatStorageSection8, ReactHotToast, WidthHeightView16, Translation, ExamplesFolderLocalizationApi, EditPencilIconApi, FeatureUpgradeNoticeApi, ModelSelectorApi, ConfigurableToggleSwitchApi, TrainingDataFileUploaderApi, AttachmentAndImageViewerApi, DynamicContextEndpointEditorApi, ConfirmationButtonApi, ThemedButtonApi } from "../ChatPage.jsx";
import * as React from "react";
import { AgentSelector } from "./AgentSelector.jsx";
export function ProjectSettings({
  folder,
  onSaved,
  showDynamicContextSection = true,
  showMemorySection
}) {
  let n = (0, ChatRuntimeContextApi.s)(),
    {
      scheduleSync,
      syncStats
    } = (0, SessionApi.S)(),
    [syncSettingsEnabledMap2] = useSyncSettingsEnabledMap2({}),
    {
      cloudTokenPayload
    } = (0, HostedUserProviderApi.y)(),
    d = folder?.settings?.systemMessage || "",
    c = folder?.settings?.model || null,
    u = folder?.settings?.files || [],
    m = folder?.settings?.assignedAgentID || null,
    x = folder?.settings?.dynamicContextEndpoints || [],
    p = !!folder?.settings?.memoryEnabled,
    [b, j] = (0, React.useState)(d),
    [model, setModel] = (0, React.useState)(c),
    [y, k] = (0, React.useState)(u),
    [selectedAgentID, setSelectedAgentID] = (0, React.useState)(m),
    [dynamicContextEndpoints, setDynamicContextEndpoints] = (0, React.useState)(x),
    [enabled, setEnabled] = (0, React.useState)(p),
    [M, I] = (0, React.useState)(folder?.title || ""),
    [A, P] = (0, React.useState)(false),
    [memorySettings2] = useMemorySettings2({
      ...MemoryCommandRuntimeSection5.l
    }),
    D = memorySettings2?.enableProject ?? MemoryCommandRuntimeSection5.l.enableProject,
    U = (0, React.useEffectEvent)(() => {
      uX(y);
    });
  (0, React.useEffect)(() => () => {
    U();
  }, []);
  let R = syncStats?.apis?.blobv2 && cloudTokenPayload && (syncSettingsEnabledMap2.attachments ?? ChatUtilitiesApi.defaultExportSelections.attachments),
    z = (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", n.serverHostConfig?.chatFeatures),
    {
      installedModels
    } = (0, InstalledModelsHookApi.f)(),
    [B] = (0, UserCharactersHookApi.f)(null),
    q = (0, React.useMemo)(() => n?.serverHostConfig?.systemCharacters || [], [n?.serverHostConfig?.systemCharacters]),
    G = (0, React.useMemo)(() => B ? [...B, ...q] : q, [B, q]),
    K = async () => {
      let e = [];
      return {
        files: await Promise.all(y.map(async t => {
          let s,
            a = t.metadata?.memoryBlobURL;
          if (!a) return t;
          let n = t.metadata?.localBlobID || t.id || (0, UuidUtilitiesApi.f)(),
            i = t.metadata?.name || Locale.f._({
              id: "-K1Lj4"
            });
          if (!a.startsWith("blob:")) throw {
            userMessage: Locale.f._({
              id: "e0KUgA",
              values: {
                fileName: i
              }
            })
          };
          try {
            let e = await fetch(a);
            s = await e.blob();
          } catch (error) {
            console.error("Failed to load memory blob:", error);
          }
          if (!s || t.metadata?.size > 0 && 0 === s.size) throw {
            userMessage: Locale.f._({
              id: "e0KUgA",
              values: {
                fileName: i
              }
            })
          };
          return await (0, ChatStorageSection8.y)({
            id: n,
            blob: s
          }), e.push(a), {
            ...t,
            metadata: {
              ...t.metadata,
              localBlobID: n,
              memoryBlobURL: void 0
            }
          };
        })),
        memoryBlobURLs: e
      };
    },
    V = async () => {
      if ((dynamicContextEndpoints || []).some(e => !e.name || e?.source !== "static" && !e.url)) return void ReactHotToast.U.error(Locale.f._({
        id: "NdMF3Q"
      }));
      try {
        let {
          files,
          memoryBlobURLs
        } = await K();
        onSaved({
          title: M,
          settings: {
            systemMessage: b,
            model: z ? model : c,
            files,
            assignedAgentID: selectedAgentID,
            dynamicContextEndpoints,
            memoryEnabled: enabled
          }
        }), uX(memoryBlobURLs), scheduleSync();
      } catch (error) {
        console.error("Error saving project settings:", error), ReactHotToast.U.error(error.userMessage || error.message || Locale.f._({
          id: "TXBwm_"
        }));
      }
    },
    Y = e => e.map(e => e.id).join(""),
    J = M !== (folder?.title || "") || b !== d || z && model !== c || selectedAgentID !== m || Y(y) !== Y(u) || JSON.stringify(dynamicContextEndpoints) !== JSON.stringify(x) || enabled !== p;
  if (!folder) return null;
  let Z = !n.userCanUse("project"),
    X = ({
      title: title2,
      description
    }) => <div className={"flex flex-col gap-1 antialiased"}>
        {[<p className={"text-sm font-semibold leading-6 text-slate-900 dark:text-white"}>
            {title2}
          </p>, <p className={"text-slate-600 dark:text-slate-400 text-xs"}>{description}</p>]}
      </div>;
  return <div className={"flex flex-col gap-y-4"}>
      {[<div className={"flex items-center justify-start gap-2"}>
          {[<WidthHeightView16 className={"text-slate-600 dark:text-slate-400 h-8 w-8 flex-shrink-0"} aria-hidden={"true"} />, <div className={"flex-1 min-w-0"}>
              {[<div className={"text-slate-600 dark:text-slate-400 text-xs"}>
                  {<Translation.O id={"e0NrBM"} />}
                </div>, A ? <input data-element-id={"project-settings-title-input"} type={"text"} value={M} onChange={e => I(e.target.value)} onBlur={() => P(false)} onKeyDown={t => {
          "Enter" === t.key && P(false), "Escape" === t.key && (I(folder?.title || ""), P(false));
        }} autoFocus={true} className={"px-2 py-0.5 text-base font-semibold text-slate-900 dark:text-white bg-transparent border-b border-blue-500 outline-none rounded-md w-full"} /> : <div data-element-id={"project-settings-title-edit-button"} className={"text-base font-semibold text-slate-900 dark:text-white cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 group flex items-center gap-1"} onClick={() => !Z && P(true)}>
                    {[M && M !== folder.title ? M : (0, ExamplesFolderLocalizationApi.b)(folder), <EditPencilIcon className={"w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"} />]}
                  </div>]}
            </div>]}
        </div>, <div className={"text-slate-600 dark:text-slate-400"}>
          {<Translation.O id={"0_N6LP"} />}
        </div>, Z ? <FeatureUpgradeNoticeApi.f /> : null, <div className={"grid grid-cols-1 lg:grid-cols-2 gap-6"}>
          {[<div className={"flex flex-col gap-2"}>
              {[X({
          title: Locale.f._({
            id: "XC1WDF"
          }),
          description: Locale.f._({
            id: "g6OdIQ"
          })
        }), <textarea data-element-id={"new-system-instruction"} placeholder={Locale.f._({
          id: "ktuiaA"
        })} className={"disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none w-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl p-2.5 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base sm:text-sm font-normal leading-normal mt-2 flex-grow min-h-[280px] max-h-[400px] block"} value={b} onChange={e => j(e.target.value)} disabled={Z} />]}
            </div>, <div className={"flex flex-col gap-4"}>
              {[z ? <div className={"flex flex-col gap-2"}>
                    {[X({
            title: Locale.f._({
              id: "473JrP"
            }),
            description: Locale.f._({
              id: "6b-97c"
            })
          }), <ModelSelectorApi.f size={"small"} disabled={Z} model={model} setModel={e => {
            setModel(e);
          }} allModels={[{
            id: "",
            title: Locale.f._({
              id: "vAKr5N"
            })
          }, ...installedModels]} />]}
                  </div> : null, <div className={"flex flex-col gap-2"}>
                  {[X({
            title: Locale.f._({
              id: "c8gY9W"
            }),
            description: z ? Locale.f._({
              id: "XYFDKq"
            }) : Locale.f._({
              id: "ehOKt_"
            })
          }), <AgentSelector selectedAgentID={selectedAgentID} setSelectedAgentID={setSelectedAgentID} disabled={Z} allAgents={[{
            id: "",
            title: Locale.f._({
              id: "GJ5Aft"
            })
          }, ...G]} size={"small"} />]}
                </div>, showMemorySection ? <div className={"flex flex-col gap-2"}>
                    {[X({
            title: <span className={"flex items-center gap-1"}>
                            {<Translation.O id={"v8o-Rn"} />}
                          </span>,
            description: Locale.f._({
              id: "rPHtpe"
            })
          }), <ConfigurableToggleSwitch data-element-id={"project-settings-memory-toggle"} className={"w-full"} allowShrink={true} size={"small"} labelClassName={"text-sm font-medium"} label={Locale.f._({
            id: "m66F3F"
          })} enabled={enabled} setEnabled={setEnabled} locked={Z} />, D ? null : <div className={"rounded-lg bg-amber-50 dark:bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-400"}>
                          {<Translation.O id={"nQ0KdV"} />}
                        </div>]}
                  </div> : null, <div className={"flex flex-col gap-2"}>
                  {[X({
            title: Locale.f._({
              id: "IK1rrU"
            }),
            description: Locale.f._({
              id: "vadr8e"
            })
          }), <div className={"text-start"}>
                      {<TrainingDataFileUploaderApi.f forceUploadFile={R} storeAsMemoryBlob={!R} disabled={Z} onAttachmentsParsed={e => {
              k(t => [...t, ...e.map(e => ({
                id: (0, UuidUtilitiesApi.f)(),
                ...e
              }))]);
            }} />}
                    </div>, y.length > 0 ? <div className={"flex items-center justify-start gap-2 flex-wrap mt-2"}>
                        {y.map((e, t) => <AttachmentAndImageViewerApi.f attachmentFile={e} showDownload={true} onRemove={() => {
              uX([e]), k(e => e.filter((e, s) => s !== t));
            }} key={e.id} />)}
                      </div> : null]}
                </div>, showDynamicContextSection ? <div>
                    {[<div className={"text-sm font-semibold leading-6 text-slate-900 dark:text-white antialiased"}>
                        {<Translation.O id={"tonI3H"} />}
                      </div>, <DynamicContextEndpointEditorApi.f disabled={Z} dynamicContextEndpoints={dynamicContextEndpoints} setDynamicContextEndpoints={setDynamicContextEndpoints} hasCharacterIDVariable={false} />]}
                  </div> : null]}
            </div>]}
        </div>, <div className={"flex items-center justify-end gap-2"}>
          {[J ? <div className={"text-xs text-orange-600 dark:text-orange-500"}>
                {<Translation.O id={"TKppIR"} />}
              </div> : null, J ? <ConfirmationButton data-element-id={"project-settings-discard-button"} onConfirmed={() => void (uX(y), I(folder?.title || ""), j(d), setModel(c), k(u), setDynamicContextEndpoints(x), setSelectedAgentID(m), setEnabled(p), P(false))} className={"text-sm sm:text-base whitespace-nowrap antialiased h-10 px-4 rounded-xl bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 font-semibold"} confirmText={() => <span data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
        id: "GdhD7H"
      })}>
                    {<Translation.O id={"Aqw8Kb"} />}
                  </span>}>
                {<span>{<Translation.O id={"3EbjfR"} />}</span>}
              </ConfirmationButton> : null, <ThemedButton data-element-id={"project-settings-save-button"} onClick={V} theme={"slate"} size={"size10"}>
              {<span>{<Translation.O id={"tfDRzk"} />}</span>}
            </ThemedButton>]}
        </div>]}
    </div>;
}
