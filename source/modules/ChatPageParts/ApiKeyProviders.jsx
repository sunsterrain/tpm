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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
export const ApiKeyProviders = ({ providerID, onCompleted }) => {
  let { getProviderInfoByID, getProviderSettingsByID } = ProviderSettingsHook(),
    [autoFocus, setAutoFocus] = React.useState(false),
    [text, setText] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    [draftSettings, setDraftSettings] = React.useState({}),
    { createGenerator } = useGenerator(),
    providerInfoByID = getProviderInfoByID(providerID),
    handleClick = async () => {
      setDraftSettings({});
      setText("");
      setAutoFocus(true);
    },
    [providerSettings, setProviderSettings] = useProviderSettings({}),
    callback = async () => {
      setText("");
      setIsDisabled(true);
      try {
        let providerEndpoints = resolveProviderEndpoints({
            providerInfo: providerInfoByID,
            settingValues: getDefaultProviderSettings({
              settingDefinitions: providerInfoByID.settingDefinitions,
              settingsValues: {
                ...(getProviderSettingsByID(providerID) || {}),
                ...draftSettings,
              },
            }),
          }),
          generator = createGenerator({
            getProviderWithSettingsByID: (value) => {
              let value2 =
                value === providerID
                  ? providerInfoByID
                  : getProviderInfoByID(value);
              if (!value2) return null;
              if (value === providerID) return providerEndpoints;
              let providerSettingsByID = getProviderSettingsByID(value) || {};
              return resolveProviderEndpoints({
                providerInfo: value2,
                settingValues: providerSettingsByID,
              });
            },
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
        setIsDisabled(false);
        return true;
      } catch (error) {
        setText(
          error.message ||
            i18n._({
              id: "MLMCnb",
            }),
        );
        console.error(error);
        setIsDisabled(false);
        return false;
      }
    },
    handleSubmit = async (event) => {
      event.preventDefault();
      if (await callback()) {
        setProviderSettings((previousProviderSettings = {}) => ({
          ...previousProviderSettings,
          [providerID]: {
            ...previousProviderSettings[providerID],
            ...draftSettings,
          },
        }));
        setAutoFocus(false);
        setFlag(true);
        setTimeout(() => {
          setFlag(false);
        }, 5e3);
        onCompleted && onCompleted();
      }
    },
    helper = () => {
      setDraftSettings({});
      setAutoFocus(false);
      setText("");
    };
  return providerInfoByID ? (
    <ReactJsxRuntime.Fragment>
      {flag ? (
        <Stack layout="row" align="center" justify="center">
          <div className="text-green-500 text-sm font-semibold my-2">
            <Trans id="f0rbKh" />
          </div>
          <ConfettiExplosion />
        </Stack>
      ) : null}
      <button
        data-element-id="api-keys-provider-open-button"
        id="enter-api-key-btn"
        className="hidden"
        onClick={handleClick}
      />
      <AppDialog
        data-element-id="api-keys-provider-dialog"
        open={autoFocus}
        setOpen={helper}
        showCloseButton={false}
      >
        <form data-element-id="api-keys-provider-form" onSubmit={handleSubmit}>
          <Text
            as="h2"
            scale="xl"
            weight="bold"
            layout="row"
            gap="2"
            className="text-center justify-center"
          >
            <ModelAndProviderIcons defaultURL={providerInfoByID.iconURL} />{" "}
            <span>
              <Trans
                id="GdTaUb"
                values={{
                  0: providerInfoByID.title,
                }}
              />
              :
            </span>
          </Text>
          <div className="mt-8">
            <Trans
              id="7Ejg2r"
              values={{
                0: providerInfoByID.title,
              }}
            />
          </div>
          <div className="mt-4">
            <Trans id="yX4ZJX" />
          </div>
          {providerInfoByID.guideURL ? (
            <div className="mt-4">
              <TextLink
                data-element-id="api-keys-provider-get-key-link"
                variant="link"
                className="text-sm"
                target="_blank"
                rel="noopener noreferrer"
                href={providerInfoByID.guideURL}
              >
                {"→ "}
                <Trans id="MTb8vU" />
              </TextLink>
            </div>
          ) : null}
          <div className="mt-8 space-y-2">
            <ProviderFormField
              provider={providerInfoByID}
              settings={providerSettings[providerID] || {}}
              draftSettings={draftSettings}
              onSettingFieldChange={(event, value) => {
                null === value
                  ? setDraftSettings((previousDraftSettings) => {
                      let result = {
                        ...previousDraftSettings,
                      };
                      delete result[event];
                      return result;
                    })
                  : setDraftSettings((previousDraftSettings) => ({
                      ...previousDraftSettings,
                      [event]: value,
                    }));
              }}
              disabled={isDisabled}
              showCancelEditButton={false}
              autoFocus={autoFocus}
            />
          </div>
          {text ? (
            <div className="mt-4 text-sm text-red-500 break-all">{text}</div>
          ) : null}
          <Stack
            layout="row"
            align="center"
            justify="center"
            textAlign="center"
            className="mt-4 space-x-2"
          >
            <Button
              data-element-id="api-keys-provider-save-button"
              disabled={isDisabled}
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="space1"
              focusRing
              scale="sm"
              padding="md"
            >
              {isDisabled ? (
                <LoadingSpinner />
              ) : (
                <CheckIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="S7g7Xb" />
              </span>
            </Button>
            <Button
              data-element-id="api-keys-provider-cancel-button"
              type="button"
              disabled={isDisabled}
              onClick={helper}
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="space1"
              focusRing
              scale="sm"
              padding="md"
              className="text-gray-500 focus:ring-blue-500"
            >
              <span>
                <Trans id="dEgA5A" />
              </span>
            </Button>
          </Stack>
          <Stack textSize="xs" textAlign="center" className="mt-4">
            <Trans
              id="KpxJap"
              values={{
                0: providerInfoByID.title,
              }}
              components={{
                0: <br />,
              }}
            />
          </Stack>
        </form>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  ) : null;
};
