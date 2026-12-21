import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LinguiReact, ProviderCatalogApi, ProviderSettingsSection3, ReactHotToast, DialogApi, ProviderSettingsSection2, ThemedButtonApi } from "../Models.jsx";
import * as React from "react";
export const ProviderSettingsDialogView = ({
  provider,
  settings,
  onPatchSettings,
  onTestSettings,
  open,
  onClose
}) => {
  let {
      i18n,
      _: c
    } = (0, LinguiReact.z)(),
    [loading, setLoading] = (0, React.useState)(false),
    [error, setError] = (0, React.useState)(""),
    [draftSettings, setDraftSettings] = (0, React.useState)({});
  (0, React.useEffect)(() => {
    open && (setDraftSettings({}), setError(""));
  }, [open]);
  let j = Object.keys(draftSettings).length > 0,
    b = (0, ProviderCatalogApi.Z)({
      provider,
      draftSettings
    }),
    v = !!(provider?.testModelID || provider?.testAPIKeyEndpoint) && Object.values(b).some(Boolean),
    y = (0, React.useCallback)((e, t) => {
      setError(""), null === t ? setDraftSettings(t => {
        let s = {
          ...t
        };
        return delete s[e], s;
      }) : setDraftSettings(s => ({
        ...s,
        [e]: t
      }));
    }, []),
    w = async t => {
      t.preventDefault(), setError("");
      let s = (0, ProviderCatalogApi.y)({
        provider,
        draftSettings
      })[0];
      if (s) return void setError(c({
        id: "qz0KKG",
        values: {
          0: (0, ProviderSettingsSection3.f)({
            i18n,
            text: s.label
          })
        }
      }));
      if (!Object.keys(b).length) return void setError(c({
        id: "uqMh5_"
      }));
      setLoading(true);
      try {
        await onPatchSettings({
          settings: b,
          shouldTest: v
        }), setDraftSettings({}), ReactHotToast.U.success(c({
          id: "oqLZ23"
        })), onClose();
      } catch (e) {
        setError(e?.message || c({
          id: "m-zVUp"
        }));
      } finally {
        setLoading(false);
      }
    },
    k = async () => {
      setError(""), setLoading(true);
      try {
        let t = Object.fromEntries((provider.settingDefinitions || []).map(e => [e.name, ""]));
        await onPatchSettings({
          settings: t,
          shouldTest: false
        }), ReactHotToast.U.success(c({
          id: "KESN48"
        })), onClose();
      } catch (e) {
        setError(e?.message || c({
          id: "m-zVUp"
        }));
      } finally {
        setLoading(false);
      }
    },
    N = async () => {
      setError(""), setLoading(true);
      try {
        await onTestSettings({
          settings: b
        }), ReactHotToast.U.success(c({
          id: "7U78Tk"
        }));
      } catch (e) {
        setError(e?.message || c({
          id: "7zzUYe"
        }));
      } finally {
        setLoading(false);
      }
    },
    {
      optionalSettings,
      requiredSettings
    } = (0, ProviderCatalogApi.b)(provider);
  return <DialogApi.f data-element-id={"provider-settings-dialog"} position={"top"} open={open} setOpen={onClose} wide2={true} showCloseButton={false}>
        {<div className={"flex flex-col gap-4"}>
            {[<h2 className={"text-base text-center sm:text-xl font-semibold shrink-0"}>
                {[provider?.title, " ", c({
          id: "ywFj2D"
        })]}
              </h2>, provider ? <ProviderSettingsSection2.f provider={provider} settings={settings} draftSettings={draftSettings} requiredSettings={requiredSettings} optionalSettings={optionalSettings} editing={j} loading={loading} shouldTest={v} error={error} variant={"popup"} autoFocus={open} onSettingFieldChange={y} onSubmit={w} onCancel={() => {
        setDraftSettings({}), setError("");
      }} onClearSettings={k} onTestConnection={onTestSettings ? N : void 0} key={provider.id} /> : null, j ? null : <div className={"flex justify-end"}>
                  {<ThemedButton data-element-id={"provider-settings-close-button"} variant={"secondary"} onClick={onClose} disabled={loading} theme={"slate"} className={"flex-1 md:flex-none"}>
                      {<LinguiReact.O id={"yz7wBu"} />}
                    </ThemedButton>}
                </div>]}
          </div>}
      </DialogApi.f>;
};
