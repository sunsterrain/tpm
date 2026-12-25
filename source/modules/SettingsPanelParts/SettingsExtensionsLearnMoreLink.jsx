import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useExtensionURLs } from "../SettingsPanel.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { OrangeNote } from "../components/common/OrangeNote.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { ErrorMessage } from "../components/ui/ErrorMessage.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Field } from "../components/ui/Field.jsx";
export function SettingsExtensionsLearnMoreLink() {
  const [extensionURLs, setExtensionURLs] = useExtensionURLs([]);
  const [extensionURL, setExtensionURL] = useState("");
  const [text, setText] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [showOrangeNote, setShowOrangeNote] = useState(false);
  return (
    <div className={""}>
      <Stack textSize="xs">
        <Trans
          id="K8lalb" /* Extensions allow you to load custom JavaScript into the application. This can be useful fo... */
        />
        <Anchor
          data-element-id="settings-extensions-learn-more-link"
          href="https://docs.typingmind.com/typingmind-extensions"
          tone="accentLight"
          scale="xs"
          weight="semibold"
          ms="1"
          underlineOnHover
          target="_blank"
          rel="noreferrer noopener"
        >
          <Trans id="8RknI_" /* (Learn More) */ />
        </Anchor>
      </Stack>
      <OrangeNote>
        <Trans
          id="2T68PV" /* Note: Extensions have full access to the application and can read and modify any data. Onl... */
        />
      </OrangeNote>
      <Row align="stretch" justify="center" gap="2" my="2">
        <Field
          data-element-id="settings-extensions-url-input"
          type="text"
          value={extensionURL}
          onChange={(event) => setExtensionURL(event.target.value)}
          placeholder={i18n._({
            id: "rcyeIO" /* Enter extension URL */,
          })}
          variant="raisedLight"
          scale="field"
          rounded="md"
          layout="none"
          focusLineDark="blue"
          disabledTone="gray"
          className="dark:border-gray-500"
        />
        <ActionButton
          data-element-id="settings-extensions-install-button"
          onClick={function () {
            let script;
            if (extensionURL.trim() === "")
              setText(
                i18n._({
                  id: "9Rz3G_" /* URL cannot be empty */,
                }),
              );
            else if (extensionURLs.includes(extensionURL))
              setText(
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
                setText("");
                document.head.removeChild(script);
                script.onload = () => {};
              };
              script.onerror = (loadError) => {
                console.error(`Failed to load extension: ${extensionURL}`);
                setText(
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
      </Row>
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
      {text && (
        <ErrorMessage scale="xs" mt="2">
          {text}
        </ErrorMessage>
      )}
      <Stack my="2">
        {extensionURLs.map((extensionURL, index) => (
          <CenteredRow
            data-element-id="settings-extensions-item"
            data-element-key={extensionURL}
            mt="1"
            fullWidth
            padding="2"
            fill="grayZinc"
            rounded="md"
            gap="2"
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
          </CenteredRow>
        ))}
      </Stack>
    </div>
  );
}
