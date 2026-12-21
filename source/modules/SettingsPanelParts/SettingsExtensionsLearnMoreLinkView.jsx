import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useExtensionURLs } from "../SettingsPanel.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
export function SettingsExtensionsLearnMoreLinkView() {
  let [extensionURLs, setExtensionURLs] = useExtensionURLs([]),
    [value, setValue] = React.useState(""),
    [text, setText] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag, setFlag] = React.useState(false);
  return (
    <div className={""}>
      <Stack textSize="xs">
        <Trans id="K8lalb" />
        <a
          data-element-id="settings-extensions-learn-more-link"
          href="https://docs.typingmind.com/typingmind-extensions"
          className="text-blue-500 font-semibold text-blue-500 text-xs hover:underline ms-1"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Trans id="8RknI_" />
        </a>
      </Stack>
      <div className="text-xs text-orange-500">
        <Trans id="2T68PV" />
      </div>
      <Stack
        layout="row"
        align="stretch"
        justify="center"
        gap="2"
        className="my-2"
      >
        <input
          data-element-id="settings-extensions-url-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={i18n._({
            id: "rcyeIO",
          })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700  disabled:text-gray-500 w-full"
        />
        <Button
          data-element-id="settings-extensions-install-button"
          onClick={function () {
            let value2;
            if ("" === value.trim())
              setText(
                i18n._({
                  id: "9Rz3G_",
                }),
              );
            else if (extensionURLs.includes(value))
              setText(
                i18n._({
                  id: "Mwh_zr",
                }),
              );
            else {
              setIsDisabled(true);
              (value2 = document.createElement("script")).setAttribute(
                "type",
                "text/javascript",
              );
              value2.src = value;
              value2.onload = () => {
                setExtensionURLs([...extensionURLs, value]);
                setFlag(true);
                setValue("");
                setIsDisabled(false);
                setText("");
                document.head.removeChild(value2);
                value2.onload = () => {};
              };
              value2.onerror = (value3) => {
                console.error(`Failed to load extension: ${value}`);
                setText(
                  i18n._({
                    id: "0aIV5B",
                    values: {
                      url: value,
                    },
                  }),
                );
                setIsDisabled(false);
                document.head.removeChild(value2);
                value2.onerror = () => {};
              };
              document.head.appendChild(value2);
            }
          }}
          variant="primary"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="2"
          focusRing
          scale="sm"
          padding="compact"
          disabled={isDisabled}
        >
          {isDisabled ? <LoadingSpinner /> : null}
          <span>
            <Trans id="TKQ7K-" />
          </span>
        </Button>
      </Stack>
      {flag ? (
        <div className="text-xs text-orange-500">
          <Trans id="ZbQrfp" />{" "}
          <Button
            data-element-id="settings-extensions-restart-button"
            variant="link"
            weight="semibold"
            scale="xs"
            onClick={() => {
              window.location.reload();
            }}
          >
            <Trans id="u6QeR6" />
          </Button>
        </div>
      ) : null}
      {text && (
        <Text as="p" tone="error" scale="xs" className="mt-2">
          {text}
        </Text>
      )}
      <div className="my-2">
        {extensionURLs.map((extensionURL, index) => (
          <Stack
            data-element-id="settings-extensions-item"
            data-element-key={extensionURL}
            layout="row"
            align="center"
            justify="center"
            gap="2"
            fullWidth
            padding="2"
            className="mt-1 bg-gray-100 dark:bg-zinc-800 rounded-md"
            key={extensionURL}
          >
            <div className="w-full break-all">{extensionURL}</div>
            <ConfirmationButton
              data-element-id="settings-extensions-uninstall-button"
              onConfirmed={() => {
                setExtensionURLs(
                  extensionURLs.filter(
                    (extensionURL2) => extensionURL2 !== extensionURL,
                  ),
                );
                setFlag(true);
              }}
              className="text-red-500 font-semibold hover:underline"
            >
              <Trans id="fo0VXg" />
            </ConfirmationButton>
          </Stack>
        ))}
      </div>
    </div>
  );
}
