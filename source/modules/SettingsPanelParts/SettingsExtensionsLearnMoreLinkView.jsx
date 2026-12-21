import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useExtensionURLs } from "../SettingsPanel.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { SettingsExtensionsLearnMoreLink } from "../components/links/SettingsExtensionsLearnMoreLink.jsx";
import { SettingsExtensionsUrlInput } from "../components/forms/SettingsExtensionsUrlInput.jsx";
import { PrimaryButtonSmall } from "../components/buttons/PrimaryButtons.jsx";
import { SettingsExtensionsRestartButton } from "../components/buttons/SettingsExtensionsRestartButton.jsx";
import { SettingsExtensionsItem } from "../components/layout/SettingsExtensionsItem.jsx";
export function SettingsExtensionsLearnMoreLinkView() {
  let [extensionURLs, setExtensionURLs] = useExtensionURLs([]),
    [value, setValue] = React.useState(""),
    [text, setText] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag, setFlag] = React.useState(false);
  return (
    <div className={""}>
      <div className="text-xs">
        <Trans id="K8lalb" />
        <SettingsExtensionsLearnMoreLink
          href="https://docs.typingmind.com/typingmind-extensions"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Trans id="8RknI_" />
        </SettingsExtensionsLearnMoreLink>
      </div>
      <div className="text-xs text-orange-500">
        <Trans id="2T68PV" />
      </div>
      <div className="flex items-stretch justify-center gap-2 my-2">
        <SettingsExtensionsUrlInput
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={i18n._({
            id: "rcyeIO",
          })}
        />
        <PrimaryButtonSmall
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
          disabled={isDisabled}
        >
          {isDisabled ? <LoadingSpinner /> : null}
          <span>
            <Trans id="TKQ7K-" />
          </span>
        </PrimaryButtonSmall>
      </div>
      {flag ? (
        <div className="text-xs text-orange-500">
          <Trans id="ZbQrfp" />{" "}
          <SettingsExtensionsRestartButton
            onClick={() => {
              window.location.reload();
            }}
          >
            <Trans id="u6QeR6" />
          </SettingsExtensionsRestartButton>
        </div>
      ) : null}
      {text && <p className="text-red-500 text-xs mt-2">{text}</p>}
      <div className="my-2">
        {extensionURLs.map((extensionURL, index) => (
          <SettingsExtensionsItem
            data-element-key={extensionURL}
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
          </SettingsExtensionsItem>
        ))}
      </div>
    </div>
  );
}
