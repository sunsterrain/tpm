import { U } from "../ProviderSettings.jsx";
import {
  getProvidedRequiredSettings,
  normalizeDraftSettings,
  splitProviderSettings,
} from "../ProviderCatalog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { handleI18nText } from "./handleI18nText.jsx";
import { ProviderSettingsCardEditButtonView } from "./ProviderSettingsCardEditButtonView.jsx";
export function ProvidersProviderSettingsView({
  providers,
  providerSettings,
  onPatchSettings,
  onTestSettings,
  onCompleted,
  showActionsMenu = true,
}) {
  let { i18n, _: u } = useLingui(),
    [c, h] = React.useState({}),
    [f, p] = React.useState({}),
    [g, m] = React.useState({}),
    y = React.useMemo(
      () =>
        (providers || []).filter((e) =>
          e.settingDefinitions?.some((e) => e.required),
        ),
      [providers],
    ),
    b = ({ providerID, loading }) => {
      h((n) => ({
        ...n,
        [providerID]: loading,
      }));
    },
    w = ({ providerID, error }) => {
      p((n) => ({
        ...n,
        [providerID]: error,
      }));
    },
    k = (e) => {
      m((t) => {
        let n = {
          ...t,
        };
        delete n[e];
        return n;
      });
    },
    j = ({ provider, settings }) =>
      !!(provider.testModelID || provider.testAPIKeyEndpoint) &&
      Object.values(settings).some(Boolean),
    C = async ({ provider, settings, shouldTest, successMessage }) => {
      if (c[provider.id]) return false;
      w({
        providerID: provider.id,
        error: "",
      });
      try {
        b({
          providerID: provider.id,
          loading: true,
        });
        await onPatchSettings({
          providerID: provider.id,
          settings,
          shouldTest,
        });
        toast.success(successMessage);
        k(provider.id);
        return true;
      } catch (error) {
        w({
          providerID: provider.id,
          error:
            handleI18nMessage({
              i18n,
              message: error?.message,
            }) || i18n._(U),
        });
        return false;
      } finally {
        b({
          providerID: provider.id,
          loading: false,
        });
      }
    },
    D = async ({ event, provider }) => {
      event.preventDefault();
      let n = g[provider.id] || {},
        r = getProvidedRequiredSettings({
          provider,
          draftSettings: n,
        })[0];
      if (r)
        return void w({
          providerID: provider.id,
          error: u({
            id: "qz0KKG",
            values: {
              0: handleI18nText({
                i18n,
                text: r.label,
              }),
            },
          }),
        });
      let i = normalizeDraftSettings({
        provider,
        draftSettings: n,
      });
      Object.keys(i).length
        ? (await C({
            provider,
            settings: i,
            shouldTest: j({
              provider,
              settings: i,
            }),
            successMessage: u({
              id: "seU89R",
            }),
          })) && onCompleted?.()
        : w({
            providerID: provider.id,
            error: u({
              id: "uqMh5_",
            }),
          });
    },
    E = async (e) => {
      if (!c[e.id]) {
        w({
          providerID: e.id,
          error: "",
        });
        try {
          b({
            providerID: e.id,
            loading: true,
          });
          await onTestSettings({
            providerID: e.id,
            settings: normalizeDraftSettings({
              provider: e,
              draftSettings: g[e.id] || {},
            }),
          });
          toast.success(
            u({
              id: "7U78Tk",
            }),
          );
        } catch (error) {
          w({
            providerID: e.id,
            error:
              handleI18nMessage({
                i18n,
                message: error?.message,
              }) || i18n._(U),
          });
        } finally {
          b({
            providerID: e.id,
            loading: false,
          });
        }
      }
    };
  return (
    <div className="mt-6 space-y-3">
      {y.map((e) => {
        let n = g[e.id] || {},
          i = normalizeDraftSettings({
            provider: e,
            draftSettings: n,
          }),
          { optionalSettings, requiredSettings } = splitProviderSettings(e);
        return (
          <ProviderSettingsCardEditButtonView
            provider={e}
            settings={providerSettings?.[e.id]}
            draftSettings={n}
            requiredSettings={requiredSettings}
            optionalSettings={optionalSettings}
            editing={Object.keys(n).length > 0}
            loading={!!c[e.id]}
            shouldTest={j({
              provider: e,
              settings: i,
            })}
            error={f[e.id]}
            showActionsMenu={showActionsMenu}
            onSettingFieldChange={(t, n) => {
              (({ providerID, field, value }) => {
                w({
                  providerID,
                  error: "",
                });
                m((r) => ({
                  ...r,
                  [providerID]: {
                    ...(r[providerID] || {}),
                    [field]: value,
                  },
                }));
              })({
                providerID: e.id,
                field: t,
                value: n,
              });
            }}
            onSubmit={(t) =>
              D({
                event: t,
                provider: e,
              })
            }
            onCancel={() => {
              var t;
              w({
                providerID: (t = e.id),
                error: "",
              });
              k(t);
            }}
            onClearSettings={() => {
              let t;
              t = Object.fromEntries(
                (e.settingDefinitions || []).map((e) => [e.name, ""]),
              );
              return void C({
                provider: e,
                settings: t,
                shouldTest: false,
                successMessage: u({
                  id: "KESN48",
                }),
              });
            }}
            onTestConnection={onTestSettings ? () => E(e) : void 0}
            key={e.id}
          />
        );
      })}
    </div>
  );
}
