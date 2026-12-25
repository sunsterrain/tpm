import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useExtensionURLs } from "./appPreferences.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { OrangeNote } from "../../shared/ui/common/OrangeNote.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { GrayableTextField } from "../../shared/ui/fields/GrayableTextField.jsx";
import {
  EnterExtensionUrlRow,
  SettingsExtensionsItem,
  SettingsExtensionsLearnMoreLinkFrame,
} from "./SettingsExtensionsLearnMoreLinkElements.jsx";

export function SettingsExtensionsLearnMoreLink() {
  const [extensionURLs, setExtensionURLs] = useExtensionURLs([]);
  const [extensionURL, setExtensionURL] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [showOrangeNote, setShowOrangeNote] = useState(false);
  return (
    <div className={""}>
      <Stack textSize="xs">
        <Trans
          id="K8lalb" /* Extensions allow you to load custom JavaScript into the application. This can be useful fo... */
        />
        <SettingsExtensionsLearnMoreLinkFrame
          data-element-id="settings-extensions-learn-more-link"
          href="https://docs.typingmind.com/typingmind-extensions"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Trans id="8RknI_" /* (Learn More) */ />
        </SettingsExtensionsLearnMoreLinkFrame>
      </Stack>
      <OrangeNote>
        <Trans
          id="2T68PV" /* Note: Extensions have full access to the application and can read and modify any data. Onl... */
        />
      </OrangeNote>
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
          className="dark:border-gray-500"
        />
        <ActionButton
          data-element-id="settings-extensions-install-button"
          onClick={function () {
            let script;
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
              setIsDisabled(true);
              script = document.createElement("script");
              script.setAttribute("type", "text/javascript");
              script.src = extensionURL;
              script.onload = () => {
                setExtensionURLs([...extensionURLs, extensionURL]);
                setShowOrangeNote(true);
                setExtensionURL("");
                setIsDisabled(false);
                setErrorMessage("");
                document.head.removeChild(script);
                script.onload = () => {};
              };
              script.onerror = (loadError) => {
                console.error(`Failed to load extension: ${extensionURL}`);
                setErrorMessage(
                  i18n._({
                    id: "0aIV5B" /* Failed to load extension: {url} */,
                    values: {
                      url: extensionURL,
                    },
                  }),
                );
                setIsDisabled(false);
                document.head.removeChild(script);
                script.onerror = () => {};
              };
              document.head.appendChild(script);
            }
          }}
          gap="2"
          padding="compact"
          disabled={isDisabled}
        >
          {isDisabled ? <LoadingSpinner /> : null}
          <span>
            <Trans id="TKQ7K-" /* Install */ />
          </span>
        </ActionButton>
      </EnterExtensionUrlRow>
      {showOrangeNote ? (
        <OrangeNote>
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
        </OrangeNote>
      ) : null}
      {errorMessage && (
        <ErrorMessage scale="xs" mt="2">
          {errorMessage}
        </ErrorMessage>
      )}
      <Stack my="2">
        {extensionURLs.map((extensionURL, index) => (
          <SettingsExtensionsItem
            data-element-id="settings-extensions-item"
            data-element-key={extensionURL}
            key={extensionURL}
          >
            <Box fullWidth breakAll>
              {extensionURL}
            </Box>
            <ConfirmationButton
              data-element-id="settings-extensions-uninstall-button"
              onConfirmed={() => {
                setExtensionURLs(
                  extensionURLs.filter(
                    (extensionURL2) => extensionURL2 !== extensionURL,
                  ),
                );
                setShowOrangeNote(true);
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
