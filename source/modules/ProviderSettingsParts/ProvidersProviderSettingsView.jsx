import { LinguiReact, ReactHotToast, ApiErrorTranslationsApi, U, ProviderCatalogApi } from "../ProviderSettings.jsx";
import * as React from "react";
import { handleI18nText } from "./handleI18nText.jsx";
import { ProviderSettingsCardEditButtonView } from "./ProviderSettingsCardEditButtonView.jsx";
export function ProvidersProviderSettingsView({
  providers,
  providerSettings,
  onPatchSettings,
  onTestSettings,
  onCompleted,
  showActionsMenu = true
}) {
  let {
      i18n,
      _: u
    } = (0, LinguiReact.z)(),
    [c, h] = (0, React.useState)({}),
    [f, p] = (0, React.useState)({}),
    [g, m] = (0, React.useState)({}),
    y = (0, React.useMemo)(() => (providers || []).filter(e => e.settingDefinitions?.some(e => e.required)), [providers]),
    b = ({
      providerID,
      loading
    }) => {
      h(n => ({
        ...n,
        [providerID]: loading
      }));
    },
    w = ({
      providerID,
      error
    }) => {
      p(n => ({
        ...n,
        [providerID]: error
      }));
    },
    k = e => {
      m(t => {
        let n = {
          ...t
        };
        return delete n[e], n;
      });
    },
    j = ({
      provider,
      settings
    }) => !!(provider.testModelID || provider.testAPIKeyEndpoint) && Object.values(settings).some(Boolean),
    C = async ({
      provider,
      settings,
      shouldTest,
      successMessage
    }) => {
      if (c[provider.id]) return false;
      w({
        providerID: provider.id,
        error: ""
      });
      try {
        return b({
          providerID: provider.id,
          loading: true
        }), await onPatchSettings({
          providerID: provider.id,
          settings,
          shouldTest
        }), ReactHotToast.c.success(successMessage), k(provider.id), true;
      } catch (error) {
        return w({
          providerID: provider.id,
          error: (0, ApiErrorTranslationsApi.f)({
            i18n,
            message: error?.message
          }) || i18n._(U)
        }), false;
      } finally {
        b({
          providerID: provider.id,
          loading: false
        });
      }
    },
    D = async ({
      event,
      provider
    }) => {
      event.preventDefault();
      let n = g[provider.id] || {},
        r = (0, ProviderCatalogApi.y)({
          provider,
          draftSettings: n
        })[0];
      if (r) return void w({
        providerID: provider.id,
        error: u({
          id: "qz0KKG",
          values: {
            0: handleI18nText({
              i18n,
              text: r.label
            })
          }
        })
      });
      let i = (0, ProviderCatalogApi.Z)({
        provider,
        draftSettings: n
      });
      Object.keys(i).length ? (await C({
        provider,
        settings: i,
        shouldTest: j({
          provider,
          settings: i
        }),
        successMessage: u({
          id: "seU89R"
        })
      })) && onCompleted?.() : w({
        providerID: provider.id,
        error: u({
          id: "uqMh5_"
        })
      });
    },
    E = async e => {
      if (!c[e.id]) {
        w({
          providerID: e.id,
          error: ""
        });
        try {
          b({
            providerID: e.id,
            loading: true
          }), await onTestSettings({
            providerID: e.id,
            settings: (0, ProviderCatalogApi.Z)({
              provider: e,
              draftSettings: g[e.id] || {}
            })
          }), ReactHotToast.c.success(u({
            id: "7U78Tk"
          }));
        } catch (error) {
          w({
            providerID: e.id,
            error: (0, ApiErrorTranslationsApi.f)({
              i18n,
              message: error?.message
            }) || i18n._(U)
          });
        } finally {
          b({
            providerID: e.id,
            loading: false
          });
        }
      }
    };
  return <div className={"mt-6 space-y-3"}>
      {y.map(e => {
      let n = g[e.id] || {},
        i = (0, ProviderCatalogApi.Z)({
          provider: e,
          draftSettings: n
        }),
        {
          optionalSettings,
          requiredSettings
        } = (0, ProviderCatalogApi.b)(e);
      return <ProviderSettingsCardEditButtonView provider={e} settings={providerSettings?.[e.id]} draftSettings={n} requiredSettings={requiredSettings} optionalSettings={optionalSettings} editing={Object.keys(n).length > 0} loading={!!c[e.id]} shouldTest={j({
        provider: e,
        settings: i
      })} error={f[e.id]} showActionsMenu={showActionsMenu} onSettingFieldChange={(t, n) => {
        (({
          providerID,
          field,
          value
        }) => {
          w({
            providerID,
            error: ""
          }), m(r => ({
            ...r,
            [providerID]: {
              ...(r[providerID] || {}),
              [field]: value
            }
          }));
        })({
          providerID: e.id,
          field: t,
          value: n
        });
      }} onSubmit={t => D({
        event: t,
        provider: e
      })} onCancel={() => {
        var t;
        w({
          providerID: t = e.id,
          error: ""
        }), k(t);
      }} onClearSettings={() => {
        let t;
        return t = Object.fromEntries((e.settingDefinitions || []).map(e => [e.name, ""])), void C({
          provider: e,
          settings: t,
          shouldTest: false,
          successMessage: u({
            id: "KESN48"
          })
        });
      }} onTestConnection={onTestSettings ? () => E(e) : void 0} key={e.id} />;
    })}
    </div>;
}
