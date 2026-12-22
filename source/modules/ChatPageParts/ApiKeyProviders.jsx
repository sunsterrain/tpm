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
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
import { ProviderFormField } from "./ProviderFormField.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export const ApiKeyProviders = ({ providerID, onCompleted }) => {
  let { getProviderInfoByID, getProviderSettingsByID } = useProviders(),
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
    <>
      {flag ? (
        <CenteredRow>
          <Stack
            className="text-green-500"
            textSize="sm"
            weight="semibold"
            my="2"
          >
            <Trans id="f0rbKh" />
          </Stack>
          <ConfettiExplosion />
        </CenteredRow>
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
          <Heading
            className="text-center"
            scale="xl"
            weight="bold"
            layout="row"
            extraClassName="justify-center"
            gap="2"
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
          </Heading>
          <Stack mt="8">
            <Trans
              id="7Ejg2r"
              values={{
                0: providerInfoByID.title,
              }}
            />
          </Stack>
          <Stack mt="4">
            <Trans id="yX4ZJX" />
          </Stack>
          {providerInfoByID.guideURL ? (
            <Stack mt="4">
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
            </Stack>
          ) : null}
          <Stack mt="8" space="2">
            <ProviderFormField
              provider={providerInfoByID}
              settings={providerSettings[providerID] || {}}
              draftSettings={draftSettings}
              onSettingFieldChange={(event, value) => {
                value === null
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
          </Stack>
          {text ? (
            <div className="mt-4 text-sm text-red-500 break-all">{text}</div>
          ) : null}
          <CenteredActions mt="4" spaceX="2">
            <ActionButton
              data-element-id="api-keys-provider-save-button"
              disabled={isDisabled}
              gap="space1"
            >
              {isDisabled ? (
                <LoadingSpinner />
              ) : (
                <CheckIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="S7g7Xb" />
              </span>
            </ActionButton>
            <Button
              data-element-id="api-keys-provider-cancel-button"
              type="button"
              disabled={isDisabled}
              onClick={helper}
              layout="inlineRow"
              padding="md"
              scale="sm"
              weight="medium"
              rounded="md"
              className="text-gray-500"
              focusRing
              extraClassName="focus:ring-blue-500"
              gap="space1"
            >
              <span>
                <Trans id="dEgA5A" />
              </span>
            </Button>
          </CenteredActions>
          <Stack mt="4" textSize="xs" textAlign="center">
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
    </>
  ) : null;
};
