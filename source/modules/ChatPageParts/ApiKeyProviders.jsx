import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useProviderSettings, ConfettiExplosion } from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { AppDialog } from "../Dialog.jsx";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "../ProviderCatalog.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProviderFormField } from "./ProviderFormField.jsx";
export const ApiKeyProviders = ({ providerID, onCompleted }) => {
  let { getProviderInfoByID, getProviderSettingsByID } = ProviderSettingsHook(),
    [autoFocus, setAutoFocus] = React.useState(false),
    [r, l] = React.useState(""),
    [o, d] = React.useState(false),
    [c, u] = React.useState(false),
    [draftSettings, setDraftSettings] = React.useState({}),
    { createGenerator } = useGenerator(),
    b = getProviderInfoByID(providerID),
    j = async () => {
      setDraftSettings({});
      l("");
      setAutoFocus(true);
    },
    [providerSettings, setProviderSettings] = useProviderSettings({}),
    y = async () => {
      l("");
      d(true);
      try {
        let t = resolveProviderEndpoints({
            providerInfo: b,
            settingValues: getDefaultProviderSettings({
              settingDefinitions: b.settingDefinitions,
              settingsValues: {
                ...(getProviderSettingsByID(providerID) || {}),
                ...draftSettings,
              },
            }),
          }),
          n = createGenerator({
            getProviderWithSettingsByID: (n) => {
              let i = n === providerID ? b : getProviderInfoByID(n);
              if (!i) return null;
              if (n === providerID) return t;
              let r = getProviderSettingsByID(n) || {};
              return resolveProviderEndpoints({
                providerInfo: i,
                settingValues: r,
              });
            },
          });
        await handleProviderInfoWithSettingsTestModel({
          providerInfoWithSettings: t,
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
        d(false);
        return true;
      } catch (error) {
        l(
          error.message ||
            i18n._({
              id: "MLMCnb",
            }),
        );
        console.error(error);
        d(false);
        return false;
      }
    },
    k = async (s) => {
      s.preventDefault();
      if (await y()) {
        setProviderSettings((t = {}) => ({
          ...t,
          [providerID]: {
            ...t[providerID],
            ...draftSettings,
          },
        }));
        setAutoFocus(false);
        u(true);
        setTimeout(() => {
          u(false);
        }, 5e3);
        onCompleted && onCompleted();
      }
    },
    N = () => {
      setDraftSettings({});
      setAutoFocus(false);
      l("");
    };
  return b ? (
    <ReactJsxRuntime.Fragment>
      {c ? (
        <div className="flex items-center justify-center ">
          <div className="text-green-500 text-sm font-semibold my-2">
            <Trans id="f0rbKh" />
          </div>
          <ConfettiExplosion />
        </div>
      ) : null}
      <button
        data-element-id="api-keys-provider-open-button"
        id="enter-api-key-btn"
        className="hidden"
        onClick={j}
      />
      <AppDialog
        data-element-id="api-keys-provider-dialog"
        open={autoFocus}
        setOpen={N}
        showCloseButton={false}
      >
        <form data-element-id="api-keys-provider-form" onSubmit={k}>
          <h2 className="text-center text-xl font-bold flex items-center justify-center gap-2">
            <ModelAndProviderIcons defaultURL={b.iconURL} />{" "}
            <span>
              <Trans
                id="GdTaUb"
                values={{
                  0: b.title,
                }}
              />
              :
            </span>
          </h2>
          <div className="mt-8">
            <Trans
              id="7Ejg2r"
              values={{
                0: b.title,
              }}
            />
          </div>
          <div className="mt-4">
            <Trans id="yX4ZJX" />
          </div>
          {b.guideURL ? (
            <div className="mt-4">
              <a
                data-element-id="api-keys-provider-get-key-link"
                className="text-blue-500 text-sm hover:underline"
                target="_blank"
                rel="noopener noreferrer"
                href={b.guideURL}
              >
                {"→ "}
                <Trans id="MTb8vU" />
              </a>
            </div>
          ) : null}
          <div className="mt-8 space-y-2">
            <ProviderFormField
              provider={b}
              settings={providerSettings[providerID] || {}}
              draftSettings={draftSettings}
              onSettingFieldChange={(e, t) => {
                null === t
                  ? setDraftSettings((t) => {
                      let s = {
                        ...t,
                      };
                      delete s[e];
                      return s;
                    })
                  : setDraftSettings((s) => ({
                      ...s,
                      [e]: t,
                    }));
              }}
              disabled={o}
              showCancelEditButton={false}
              autoFocus={autoFocus}
            />
          </div>
          {r ? (
            <div className="mt-4 text-sm text-red-500 break-all">{r}</div>
          ) : null}
          <div className="mt-4 text-center space-x-2 flex items-center justify-center">
            <button
              data-element-id="api-keys-provider-save-button"
              disabled={o}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
            >
              {o ? <LoadingSpinner /> : <CheckIcon className="w-4 h-4" />}
              <span>
                <Trans id="S7g7Xb" />
              </span>
            </button>
            <button
              data-element-id="api-keys-provider-cancel-button"
              type="button"
              disabled={o}
              onClick={N}
              className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1"
            >
              <span>
                <Trans id="dEgA5A" />
              </span>
            </button>
          </div>
          <div className="mt-4 text-xs text-center">
            <Trans
              id="KpxJap"
              values={{
                0: b.title,
              }}
              components={{
                0: <br />,
              }}
            />
          </div>
        </form>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  ) : null;
};
