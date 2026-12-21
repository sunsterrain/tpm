import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack1, Stack2 } from "../components/layout/Stack.jsx";
import { GrayCaption } from "../components/text/Muted.jsx";
import { PluginsMcpConnectorLearnMoreLink } from "../components/links/PluginsMcpConnectorLearnMoreLink.jsx";
import { PluginsMcpConnectorUrlInput } from "../components/forms/PluginsMcpConnectorUrlInput.jsx";
import { RowStart2 } from "../components/layout/Row.jsx";
import { PrimaryButtonSmall } from "../components/buttons/PrimaryButtons.jsx";
import { PluginsMcpConnectorSaveButton } from "../components/buttons/PluginsMcpConnectorSaveButton.jsx";
import { PluginsMcpConnectorDiscardButton } from "../components/buttons/PluginsMcpConnectorDiscardButton.jsx";
function McpConnectorSettings({ type }) {
  return (
    <div className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white">
      {"mcp" === type || "mcp_http" === type ? (
        <HammerIcon className="w-4 h-4" />
      ) : "javascript" === type ? (
        <CodeFileIcon className="w-4 h-4" />
      ) : "http" === type ? (
        <GlobeIcon className="w-4 h-4" />
      ) : (
        <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full">
          {type?.substring(0, 2).toUpperCase() || "?"}
        </span>
      )}
    </div>
  );
}
function McpConnectorCredentialsForm({
  credentials = {},
  setCredentials,
  disabled,
  connectionTestFunction,
}) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [value, setValue] = React.useState(credentials?.connectorURL || ""),
    [value2, setValue2] = React.useState(credentials?.connectorAuthToken || ""),
    [state, setState] = React.useState(!connectionTestFunction),
    handleClick = async () => {
      setFlag(true);
      setText("");
      try {
        await connectionTestFunction?.({
          url: value,
          authToken: value2,
        });
        setState(true);
      } catch (error) {
        console.error("Error testing connection:", error);
        let { message } = error;
        setText(
          _({
            id: "WeMceQ",
            values: {
              message,
            },
          }),
        );
        setState(false);
      } finally {
        setFlag(false);
      }
    },
    callback = () =>
      value !== (credentials?.connectorURL || "") ||
      value2 !== (credentials?.connectorAuthToken || "");
  return (
    <Stack2>
      <Stack1>
        <div className="font-medium">
          <Trans id="FDKbTp" />
        </div>
        <GrayCaption>
          <Trans
            id="syvk9G"
            components={{
              0: (
                <PluginsMcpConnectorLearnMoreLink
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                />
              ),
            }}
          />
        </GrayCaption>
      </Stack1>
      <div
        className={joinClassNames(
          "text-sm space-y-4 p-4 rounded-lg border border-gray-300 dark:border-gray-500 bg-white dark:bg-zinc-800 shadow-md",
          callback() ? "outline outline-2 outline-orange-500" : "",
        )}
      >
        <div className="w-full">
          <label className="font-semibold">
            <Trans id="drkIWs" />*
          </label>
          <div className="w-full my-1">
            <PluginsMcpConnectorUrlInput
              disabled={disabled || flag}
              type="text"
              placeholder={_({
                id: "SAMK08",
              })}
              autoComplete="off"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
          </div>
        </div>
        <div className="w-full">
          <label className="font-semibold">
            <Trans id="qk_EkE" />*
          </label>
          <div className="w-full my-1">
            <SecretInput
              data-element-id="plugins-mcp-connector-token-input"
              disabled={disabled || flag}
              placeholder={_({
                id: "WIY4Wi",
              })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
              value={value2}
              onChange={setValue2}
            />
          </div>
        </div>
        {connectionTestFunction && state ? (
          <div className="text-green-500 text-sm">
            <Trans id="_8WJU7" />
          </div>
        ) : null}
        {text ? (
          <div className="text-red-500 text-sm line-clamp-3">{text}</div>
        ) : null}
        {callback() ? (
          <div className="flex items-center justify-between gap-2 my-4">
            <RowStart2>
              {connectionTestFunction ? (
                <PrimaryButtonSmall
                  data-element-id="plugins-mcp-connector-test-button"
                  onClick={handleClick}
                  type="submit"
                  data-tooltip-id="global"
                  disabled={disabled || flag}
                >
                  {flag ? <LoadingSpinner /> : null}
                  <span>
                    <Trans id="s7uMvM" />
                  </span>
                </PrimaryButtonSmall>
              ) : null}
              <PluginsMcpConnectorSaveButton
                onClick={() => {
                  setCredentials({
                    connectorURL: value,
                    connectorAuthToken: value2,
                  });
                  setState(!connectionTestFunction);
                }}
                type="submit"
                disabled={disabled || !state || flag}
              >
                <span>
                  <Trans id="tfDRzk" />
                </span>
              </PluginsMcpConnectorSaveButton>
            </RowStart2>
            <PluginsMcpConnectorDiscardButton
              onClick={() => {
                setState(!connectionTestFunction);
                setValue(credentials?.connectorURL || "");
                setValue2(credentials?.connectorAuthToken || "");
              }}
              type="submit"
              disabled={disabled || flag}
            >
              <span>
                <Trans id="9C6X7Q" />
              </span>
            </PluginsMcpConnectorDiscardButton>
          </div>
        ) : null}
      </div>
    </Stack2>
  );
}
export { McpConnectorSettings };
export { McpConnectorCredentialsForm };
