import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { useExtensionURLs } from "./appPreferences.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState, type Key } from "react";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";

import { GrayableTextField } from "../../shared/ui/fields/GrayableTextField.tsx";

export function ExtensionSettings() {
  const [extensionURLs, setExtensionURLs] = useExtensionURLs([]);
  const [extensionURL, setExtensionURL] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isInstalling, setIsInstalling] = useState(false);
  const [wasInstalled, setWasInstalled] = useState(false);
  return (
    <div className={""}>
      <div className="text-xs">
        <Trans id="Extensions allow you to load custom JavaScript into the application. This can be useful for adding custom functionality or integrating with other services." />
        <a
          className="text-blue-500 text-xs font-semibold ms-1 hover:underline"
          data-element-id="settings-extensions-learn-more-link"
          href="https://docs.typingmind.com/typingmind-extensions"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Trans id="(Learn More)" />
        </a>
      </div>
      <div className="text-xs text-orange-500">
        <Trans id="Note: Extensions have full access to the application and can read and modify any data. Only install extensions from sources you trust." />
      </div>
      <div className="flex items-stretch justify-center gap-2 my-2">
        <GrayableTextField
          data-element-id="settings-extensions-url-input"
          type="text"
          value={extensionURL}
          onChange={(event) => setExtensionURL(event.target.value)}
          placeholder={i18n._("Enter extension URL")}
          className="dark:focus:border-blue-500 dark:border-gray-500"
        />
        <ActionButton
          loading={isInstalling}
          data-element-id="settings-extensions-install-button"
          onClick={function () {
            let script: any;
            if (extensionURL.trim() === "") setErrorMessage(i18n._("URL cannot be empty"));
            else if (extensionURLs.includes(extensionURL))
              setErrorMessage(i18n._("This extension has already been installed"));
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
                  i18n._("Failed to load extension: {url}", {
                    url: extensionURL,
                  }),
                );
                setIsInstalling(false);
                document.head.removeChild(script);
                script.onerror = () => {};
              };
              document.head.appendChild(script);
            }
          }}
          className="gap-2"
          padding="compact"
          disabled={isInstalling}
        >
          <Trans id="Install" />
        </ActionButton>
      </div>
      {wasInstalled ? (
        <div className="text-xs text-orange-500">
          <Trans id="Extensions changed. Please restart the application to apply changes." />{" "}
          <LinkButton
            data-element-id="settings-extensions-restart-button"
            className="font-semibold text-xs"
            onClick={() => {
              window.location.reload();
            }}
          >
            <Trans id="Restart Now" />
          </LinkButton>
        </div>
      ) : null}
      {errorMessage && (
        <ErrorMessage scale="xs" className="mt-2">
          {errorMessage}
        </ErrorMessage>
      )}
      <div className="my-2">
        {extensionURLs.map((extensionURL: Key, index: number) => (
          <div
            className="flex items-center justify-center mt-1 w-full p-2 bg-gray-100 dark:bg-zinc-800 rounded-md gap-2"
            data-element-id="settings-extensions-item"
            data-element-key={extensionURL}
            key={extensionURL}
          >
            <div className="w-full break-all">{extensionURL as any}</div>
            <ConfirmationButton
              data-element-id="settings-extensions-uninstall-button"
              onConfirmed={() => {
                setExtensionURLs(extensionURLs.filter((url: string) => url !== extensionURL));
                setWasInstalled(true);
              }}
              className="font-semibold text-red-500 hover:underline"
            >
              <Trans id="Uninstall" />
            </ConfirmationButton>
          </div>
        ))}
      </div>
    </div>
  );
}
