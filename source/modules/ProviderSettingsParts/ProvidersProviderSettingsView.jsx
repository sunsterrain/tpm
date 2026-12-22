import { messageM_zVUp } from "../ProviderSettings.jsx";
import {
  getProvidedRequiredSettings,
  normalizeDraftSettings,
  splitProviderSettings,
} from "../ProviderCatalog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { translateApiSettingText } from "./handleI18nText.jsx";
import { ProviderSettingsCardEditButtonView } from "./ProviderSettingsCardEditButtonView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function ProvidersProviderSettingsView({
  providers,
  providerSettings,
  onPatchSettings,
  onTestSettings,
  onCompleted,
  showActionsMenu = true,
}) {
  let { i18n, _: _ } = useLingui(),
    [record, setRecord] = React.useState({}),
    [record2, setRecord2] = React.useState({}),
    [record3, setRecord3] = React.useState({}),
    items = React.useMemo(
      () =>
        (providers || []).filter((item) =>
          item.settingDefinitions?.some(
            (settingDefinition) => settingDefinition.required,
          ),
        ),
      [providers],
    ),
    callback = ({ providerID, loading }) => {
      setRecord((previousRecord) => ({
        ...previousRecord,
        [providerID]: loading,
      }));
    },
    callback2 = ({ providerID, error }) => {
      setRecord2((previousRecord2) => ({
        ...previousRecord2,
        [providerID]: error,
      }));
    },
    callback3 = (value) => {
      setRecord3((previousRecord3) => {
        let result = {
          ...previousRecord3,
        };
        delete result[value];
        return result;
      });
    },
    callback4 = ({ provider, settings }) =>
      !!(provider.testModelID || provider.testAPIKeyEndpoint) &&
      Object.values(settings).some(Boolean),
    callback5 = async ({ provider, settings, shouldTest, successMessage }) => {
      if (record[provider.id]) return false;
      callback2({
        providerID: provider.id,
        error: "",
      });
      try {
        callback({
          providerID: provider.id,
          loading: true,
        });
        await onPatchSettings({
          providerID: provider.id,
          settings,
          shouldTest,
        });
        toast.success(successMessage);
        callback3(provider.id);
        return true;
      } catch (error) {
        callback2({
          providerID: provider.id,
          error:
            handleI18nMessage({
              i18n,
              message: error?.message,
            }) || i18n._(messageM_zVUp),
        });
        return false;
      } finally {
        callback({
          providerID: provider.id,
          loading: false,
        });
      }
    },
    callback6 = async ({ event, provider }) => {
      event.preventDefault();
      let record3Entry = record3[provider.id] || {},
        value = getProvidedRequiredSettings({
          provider,
          draftSettings: record3Entry,
        })[0];
      if (value)
        return void callback2({
          providerID: provider.id,
          error: _({
            id: "qz0KKG",
            values: {
              0: translateApiSettingText({
                i18n,
                text: value.label,
              }),
            },
          }),
        });
      let draftSettings = normalizeDraftSettings({
        provider,
        draftSettings: record3Entry,
      });
      Object.keys(draftSettings).length
        ? (await callback5({
            provider,
            settings: draftSettings,
            shouldTest: callback4({
              provider,
              settings: draftSettings,
            }),
            successMessage: _({
              id: "seU89R",
            }),
          })) && onCompleted?.()
        : callback2({
            providerID: provider.id,
            error: _({
              id: "uqMh5_",
            }),
          });
    },
    callback7 = async (value) => {
      if (!record[value.id]) {
        callback2({
          providerID: value.id,
          error: "",
        });
        try {
          callback({
            providerID: value.id,
            loading: true,
          });
          await onTestSettings({
            providerID: value.id,
            settings: normalizeDraftSettings({
              provider: value,
              draftSettings: record3[value.id] || {},
            }),
          });
          toast.success(
            _({
              id: "7U78Tk",
            }),
          );
        } catch (error) {
          callback2({
            providerID: value.id,
            error:
              handleI18nMessage({
                i18n,
                message: error?.message,
              }) || i18n._(messageM_zVUp),
          });
        } finally {
          callback({
            providerID: value.id,
            loading: false,
          });
        }
      }
    };
  return (
    <Stack mt="6" space="3">
      {items.map((item) => {
        let draftSettings = record3[item.id] || {},
          draftSettings2 = normalizeDraftSettings({
            provider: item,
            draftSettings: draftSettings,
          }),
          { optionalSettings, requiredSettings } = splitProviderSettings(item);
        return (
          <ProviderSettingsCardEditButtonView
            provider={item}
            settings={providerSettings?.[item.id]}
            draftSettings={draftSettings}
            requiredSettings={requiredSettings}
            optionalSettings={optionalSettings}
            editing={Object.keys(draftSettings).length > 0}
            loading={!!record[item.id]}
            shouldTest={callback4({
              provider: item,
              settings: draftSettings2,
            })}
            error={record2[item.id]}
            showActionsMenu={showActionsMenu}
            onSettingFieldChange={(event, value2) => {
              (({ providerID, field, value }) => {
                callback2({
                  providerID,
                  error: "",
                });
                setRecord3((previousRecord3) => ({
                  ...previousRecord3,
                  [providerID]: {
                    ...(previousRecord3[providerID] || {}),
                    [field]: value,
                  },
                }));
              })({
                providerID: item.id,
                field: event,
                value: value2,
              });
            }}
            onSubmit={(event) =>
              callback6({
                event: event,
                provider: item,
              })
            }
            onCancel={() => {
              var value;
              callback2({
                providerID: (value = item.id),
                error: "",
              });
              callback3(value);
            }}
            onClearSettings={() => {
              let value;
              value = Object.fromEntries(
                (item.settingDefinitions || []).map((item2) => [
                  item2.name,
                  "",
                ]),
              );
              return void callback5({
                provider: item,
                settings: value,
                shouldTest: false,
                successMessage: _({
                  id: "KESN48",
                }),
              });
            }}
            onTestConnection={
              onTestSettings ? () => callback7(item) : undefined
            }
            key={item.id}
          />
        );
      })}
    </Stack>
  );
}
