import { Text } from "../../shared/ui/Text.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { useExtensionURLs } from "./appPreferences.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { GrayableTextField } from "../../shared/ui/fields/GrayableTextField.tsx";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { Key, ComponentProps } from "react";

function ExtensionSettingsFrame(props: TextProps) {
  return (
    <Anchor tone="accentLight" scale="xs" weight="semibold" ms="1" underlineOnHover {...props} />
  );
}

function EnterExtensionUrlRow(props: ComponentProps<typeof Row>) {
  return <Row align="stretch" justify="center" gap="2" my="2" {...props} />;
}

function SettingsExtensionsItem(props: StackProps) {
  return (
    <CenteredRow mt="1" fullWidth padding="2" fill="grayZinc" rounded="md" gap="2" {...props} />
  );
}

export function ExtensionSettings() {
  const [extensionURLs, setExtensionURLs] = useExtensionURLs([]);
  const [extensionURL, setExtensionURL] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isInstalling, setIsInstalling] = useState(false);
  const [wasInstalled, setWasInstalled] = useState(false);
  return (
    <div className={""}>
      <Stack textSize="xs">
        <Trans
          id="K8lalb" /* Extensions allow you to load custom JavaScript into the application. This can be useful fo... */
        />
        <ExtensionSettingsFrame
          data-element-id="settings-extensions-learn-more-link"
          href="https://docs.typingmind.com/typingmind-extensions"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Trans id="8RknI_" /* (Learn More) */ />
        </ExtensionSettingsFrame>
      </Stack>
      <Text as="div" scale="xs" tone="warning">
        <Trans
          id="2T68PV" /* Note: Extensions have full access to the application and can read and modify any data. Onl... */
        />
      </Text>
      <EnterExtensionUrlRow>
        <GrayableTextField
          data-element-id="settings-extensions-url-input"
          type="text"
          value={extensionURL}
          onChange={(event) => setExtensionURL(event.target.value)}
          placeholder={i18n._({
            id: "rcyeIO" /* Enter extension URL */,
          })}
          focusLineDark="blue"
          lineColor="dark gray-500"
        />
        <ActionButton
          loading={isInstalling}
          data-element-id="settings-extensions-install-button"
          onClick={function () {
            let script: any;
            if (extensionURL.trim() === "")
              setErrorMessage(
                i18n._({
                  id: "9Rz3G_" /* URL cannot be empty */,
                }),
              );
            else if (extensionURLs.includes(extensionURL))
              setErrorMessage(
                i18n._({
                  id: "Mwh_zr" /* This extension has already been installed */,
                }),
              );
            else {
              setIsInstalling(true);
              script = document.createElement("script");
              script.setAttribute("type", "text/javascript");
              script.src = extensionURL;
              script.onload = () => {
                setExtensionURLs([...extensionURLs, extensionURL]);
                setWasInstalled(true);
                setExtensionURL("");
                setIsInstalling(false);
                setErrorMessage("");
                document.head.removeChild(script);
                script.onload = () => {};
              };
              script.onerror = (loadError: any) => {
                console.error(`Failed to load extension: ${extensionURL}`);
                setErrorMessage(
                  i18n._({
                    id: "0aIV5B" /* Failed to load extension: {url} */,
                    values: {
                      url: extensionURL,
                    },
                  }),
                );
                setIsInstalling(false);
                document.head.removeChild(script);
                script.onerror = () => {};
              };
              document.head.appendChild(script);
            }
          }}
          gap="2"
          padding="compact"
          disabled={isInstalling}
        >
          <Trans id="TKQ7K-" /* Install */ />
        </ActionButton>
      </EnterExtensionUrlRow>
      {wasInstalled ? (
        <Text as="div" scale="xs" tone="warning">
          <Trans
            id="ZbQrfp" /* Extensions changed. Please restart the application to apply changes. */
          />{" "}
          <LinkButton
            data-element-id="settings-extensions-restart-button"
            weight="semibold"
            scale="xs"
            onClick={() => {
              window.location.reload();
            }}
          >
            <Trans id="u6QeR6" /* Restart Now */ />
          </LinkButton>
        </Text>
      ) : null}
      {errorMessage && (
        <ErrorMessage scale="xs" mt="2">
          {errorMessage}
        </ErrorMessage>
      )}
      <Stack my="2">
        {extensionURLs.map((extensionURL: Key, index: number) => (
          <SettingsExtensionsItem
            data-element-id="settings-extensions-item"
            data-element-key={extensionURL}
            key={extensionURL}
          >
            <Box fullWidth breakAll>
              {extensionURL as any}
            </Box>
            <ConfirmationButton
              data-element-id="settings-extensions-uninstall-button"
              onConfirmed={() => {
                setExtensionURLs(extensionURLs.filter((url: string) => url !== extensionURL));
                setWasInstalled(true);
              }}
              weight="semibold"
              tone="error"
              underlineOnHover
            >
              <Trans id="fo0VXg" /* Uninstall */ />
            </ConfirmationButton>
          </SettingsExtensionsItem>
        ))}
      </Stack>
    </div>
  );
}
