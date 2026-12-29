import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type ComponentProps, useState } from "react";
import { SecretInput } from "../../shared/ui/SecretInput.tsx";

import { GlobeIcon } from "../../shared/icons/GlobeIcon.tsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.tsx";
import { HammerIcon } from "../../shared/icons/HammerIcon.tsx";
import { useLingui, Trans } from "@lingui/react";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";

import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";

import type { PluginImplementation } from "../../shared/types";

function PluginTypeIcon({ type }: { type: string }) {
  if (type === "mcp" || type === "mcp_http") return <HammerIcon className="w-4 h-4" />;
  if (type === "javascript") return <CodeFileIcon className="w-4 h-4" />;
  if (type === "http") return <GlobeIcon className="w-4 h-4" />;
  return (
    <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full">
      {type?.substring(0, 2).toUpperCase() || "?"}
    </span>
  );
}

export function McpConnectorSettings({ type }: { type: string | PluginImplementation }) {
  return (
    <McpTypeTile>
      <PluginTypeIcon type={type} />
    </McpTypeTile>
  );
}

interface McpConnectorCredentialsFormProps {
  credentials?: any;
  setCredentials: (credentials: { connectorURL: string; connectorAuthToken: any }) => void;
  disabled?: boolean;
  connectionTestFunction?: (value: { url: string; authToken: string }) => void;
}

export function McpConnectorCredentialsForm({
  credentials = {},
  setCredentials,
  disabled,
  connectionTestFunction,
}: McpConnectorCredentialsFormProps) {
  const { _: translate } = useLingui();
  const [isTesting, setIsTesting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [connectorURL, setConnectorURL] = useState(credentials?.connectorURL || "");
  const [connectorAuthToken, setConnectorAuthToken] = useState(
    credentials?.connectorAuthToken || "",
  );
  const [hasNoConnectionTestFunction, setHasNoConnectionTestFunction] =
    useState(!connectionTestFunction);
  const testAndSaveConnection = async () => {
    setIsTesting(true);
    setErrorMessage("");
    try {
      await connectionTestFunction?.({
        url: connectorURL,
        authToken: connectorAuthToken,
      });
      setHasNoConnectionTestFunction(true);
    } catch (error: any) {
      console.error("Error testing connection:", error);
      const { message } = error;
      setErrorMessage(
        translate("Connection test failed: {message}", {
          message,
        }),
      );
      setHasNoConnectionTestFunction(false);
    } finally {
      setIsTesting(false);
    }
  };
  const hasUnsavedChanges = () =>
    connectorURL !== (credentials?.connectorURL || "") ||
    connectorAuthToken !== (credentials?.connectorAuthToken || "");
  return (
    <div className="space-y-2">
      <div className="space-y-1">
        <div className="font-medium">
          <Trans id="MCP Connector Config" />
        </div>
        <div className="text-xs text-gray-500">
          <Trans
            id="Learn more about <0>how to use MCP Connector</0>"
            components={{
              0: (
                <a
                  data-element-id="plugins-mcp-connector-learn-more-link"
                  className="hover:underline text-blue-500 font-semibold"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                />
              ),
            }}
          />
        </div>
      </div>
      <ConnectorUrlCard unsaved={hasUnsavedChanges()}>
        <div className="w-full">
          <label className="font-semibold">
            <Trans id="Connector URL" />*
          </label>
          <div className="w-full my-1">
            <RaisedTextField
              data-element-id="plugins-mcp-connector-url-input"
              disabled={disabled || isTesting}
              type="text"
              placeholder={translate("http://mcp.yourcompany.com:12345")}
              className="dark:focus:border-blue-500 dark:border-gray-500"
              autoComplete="off"
              value={connectorURL}
              onChange={(event) => setConnectorURL(event.target.value)}
            />
          </div>
        </div>
        <div className="w-full">
          <label className="font-semibold">
            <Trans id="Auth Token" />*
          </label>
          <div className="w-full my-1">
            <PluginsMcpConnectorTokenSecretField
              data-element-id="plugins-mcp-connector-token-input"
              disabled={disabled || isTesting}
              placeholder={translate("Authentication token for MCP Connector")}
              value={connectorAuthToken}
              onChange={setConnectorAuthToken}
            />
          </div>
        </div>
        {connectionTestFunction && hasNoConnectionTestFunction ? (
          <div className="text-sm text-green-500">
            <Trans id="MCP servers tested successfully!" />
          </div>
        ) : null}
        {errorMessage ? (
          <div className="text-sm text-red-500 line-clamp-3">{errorMessage}</div>
        ) : null}
        {hasUnsavedChanges() ? (
          <div className="flex justify-between items-center gap-2 my-4">
            <div className="flex items-center justify-start gap-2">
              {connectionTestFunction ? (
                <ActionButton
                  loading={isTesting}
                  data-element-id="plugins-mcp-connector-test-button"
                  onClick={testAndSaveConnection}
                  type="submit"
                  data-tooltip-id="global"
                  className="gap-2"
                  padding="compact"
                  disabled={disabled || isTesting}
                >
                  <Trans id="Test Connection" />
                </ActionButton>
              ) : null}
              <ActionButton
                data-element-id="plugins-mcp-connector-save-button"
                onClick={() => {
                  setCredentials({
                    connectorURL,
                    connectorAuthToken,
                  });
                  setHasNoConnectionTestFunction(!connectionTestFunction);
                }}
                type="submit"
                variant="success"
                className="gap-2"
                padding="compact"
                disabled={disabled || !hasNoConnectionTestFunction || isTesting}
              >
                <span>
                  <Trans id="Save" />
                </span>
              </ActionButton>
            </div>
            <ActionButton
              data-element-id="plugins-mcp-connector-discard-button"
              onClick={() => {
                setHasNoConnectionTestFunction(!connectionTestFunction);
                setConnectorURL(credentials?.connectorURL || "");
                setConnectorAuthToken(credentials?.connectorAuthToken || "");
              }}
              type="submit"
              variant="danger"
              className="gap-2"
              padding="compact"
              disabled={disabled || isTesting}
            >
              <span>
                <Trans id="Discard Changes" />
              </span>
            </ActionButton>
          </div>
        ) : null}
      </ConnectorUrlCard>
    </div>
  );
}

function McpTypeTile(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-slate-100 dark:bg-white/10 h-8 w-8 flex items-center justify-center shrink-0 rounded-full text-slate-700 dark:text-white"
      {...props}
    />
  );
}

function ConnectorUrlCard({
  unsaved,
  ...props
}: Omit<ComponentProps<"div">, "unsaved"> & { unsaved: boolean }) {
  return (
    <div
      className={`bg-white dark:bg-zinc-800 space-y-4 p-4 rounded-lg text-sm border border-gray-300 shadow-md ${joinClassNames(
        "dark:border-gray-500",
        unsaved ? "outline outline-2 outline-orange-500" : "",
      )}`}
      {...props}
    />
  );
}

function PluginsMcpConnectorTokenSecretField(
  props: WithDefaults<ComponentProps<typeof SecretInput>, "className">,
) {
  return (
    <SecretInput
      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
      {...props}
    />
  );
}
