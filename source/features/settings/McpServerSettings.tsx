import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import type { McpStoreServer } from "../../shared/types";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ActiveMcpServers } from "./ActiveMcpServers.tsx";

import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { WifiIcon } from "../../shared/icons/WifiIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useDraftMCPServersJSON } from "../plugins/pluginPreferences.ts";
import { mcpServersConfigExample } from "./settingsPanelHelpers.ts";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.tsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { tryParseJson } from "../../shared/utils/data.ts";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { useMcpConnector } from "../plugins/McpConnectorProvider.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState, type MouseEvent, type MouseEventHandler } from "react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

interface McpServerSettingsProps {
  onSetupConnector: (event: MouseEvent<any>) => void;
  onPluginShortcutClick: MouseEventHandler<HTMLButtonElement>;
}

export function McpServerSettings({
  onSetupConnector,
  onPluginShortcutClick,
}: McpServerSettingsProps) {
  const {
    savedMCPServersJSON,
    setSavedMCPServersJSON,
    startServers,
    loadServers,
    mcpServers,
    stopServer,
    mcpAsPlugins,
    savedMCPConnectorDetails,
  } = useMcpConnector();
  const [draftMCPServersJSON, setDraftMCPServersJSON] = useDraftMCPServersJSON(savedMCPServersJSON);
  const { allPlugins } = useAvailablePlugins();
  const [initialServersJSON] = useState(savedMCPServersJSON);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const mcpServerKeySet = useMemo(
    () => new Set(Object.keys(tryParseJson(savedMCPServersJSON)?.mcpServers || {})),
    [savedMCPServersJSON],
  );
  const connectedServers = useMemo(
    () => mcpServers.filter((mcpServer: McpStoreServer) => mcpServerKeySet.has(mcpServer.id)),
    [mcpServers, mcpServerKeySet],
  );
  useMountEffect(() => {
    saveAndStartServers();
  });
  const saveAndStartServers = async (draftMCPServersJSON?: string) => {
    setIsSaving(true);
    setErrorMessage("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await startServers(draftMCPServersJSON);
      loadServers();
    } catch (error: any) {
      console.error(error);
      const { message } = error;
      setErrorMessage(
        i18n._("Unable to connect to MCP servers: {message}", {
          message,
        }),
      );
    } finally {
      setIsSaving(false);
    }
  };
  const saveServers = async () => {
    if (!draftMCPServersJSON) {
      setSavedMCPServersJSON(draftMCPServersJSON);
      setIsEditing(false);
      saveAndStartServers();
      return;
    }
    setIsSaving(true);
    setErrorMessage("");
    try {
      JSON.parse(draftMCPServersJSON);
      try {
        const savedServers = tryParseJson(savedMCPServersJSON)?.mcpServers || {};
        const draftServers = tryParseJson(draftMCPServersJSON)?.mcpServers || {};
        const removedServerKeys = Object.keys(savedServers).filter(
          (mcpServerKey) => !Object.keys(draftServers).includes(mcpServerKey),
        );
        try {
          await Promise.all(removedServerKeys.map((item) => stopServer(item)));
        } catch (error) {}
        await saveAndStartServers(draftMCPServersJSON);
        setSavedMCPServersJSON(draftMCPServersJSON);
        setIsEditing(false);
      } catch (error: any) {
        console.error("save server error", error);
        setErrorMessage(error.message);
      }
    } catch (error: any) {
      console.log(error.message);
      const { message } = error;
      setErrorMessage(
        i18n._("Invalid JSON format: {message}", {
          message,
        }),
      );
    } finally {
      setIsSaving(false);
    }
  };
  const url = savedMCPConnectorDetails?.url;
  const discardChanges = async () => {
    setIsEditing(false);
    setErrorMessage("");
    setDraftMCPServersJSON(savedMCPServersJSON);
  };
  return (
    <div className="flex flex-col items-start justify-start gap-4 grow">
      {isEditing ? (
        <div className="flex justify-between items-center gap-2 w-full">
          <div>
            <ThemedButton
              data-element-id="mcp-servers-setup-connector-button"
              theme="slate"
              disabled={isSaving}
              onClick={onSetupConnector}
            >
              <WifiIcon className="w-4 h-4" />
              <Trans id="Setup Connector" />
            </ThemedButton>
          </div>
          <div className="flex items-center justify-end gap-2">
            <ThemedButton
              data-element-id="mcp-servers-cancel-button"
              theme="red"
              disabled={isSaving}
              onClick={discardChanges}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="Cancel" />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-save-button"
              disabled={isSaving}
              onClick={saveServers}
            >
              {isSaving ? <LoadingSpinner /> : <CheckIcon className="w-4 h-4" />}
              <Trans id="Save Changes" />
            </ThemedButton>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center gap-2 w-full">
          <div className="flex-shrink-0">
            {errorMessage ? (
              <ThemedButton
                data-element-id="mcp-servers-setup-connector-button"
                theme="slate"
                disabled={isSaving}
                onClick={onSetupConnector}
              >
                <WifiIcon className="w-4 h-4 text-red-500" />
                <Trans id="Setup Connector" />
              </ThemedButton>
            ) : null}
          </div>
          <div className="flex items-center justify-end gap-2 w-full">
            <ThemedButton
              data-element-id="mcp-servers-refresh-button"
              disabled={isSaving}
              onClick={() => saveAndStartServers()}
              theme="slate"
            >
              <RefreshIcon className={`w-4 h-4 ${isSaving ? "animate-spin" : ""}`} />
              <Trans id="Refresh" />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-edit-button"
              disabled={isSaving}
              onClick={() => {
                setIsEditing(true);
              }}
              theme="slate"
            >
              <EditPencilIcon className="w-4 h-4" />
              <Trans id="Edit Servers" />
            </ThemedButton>
          </div>
        </div>
      )}
      {!initialServersJSON && isEditing ? (
        <LinkButton
          data-element-id="mcp-servers-example-button"
          onClick={() => {
            setDraftMCPServersJSON(mcpServersConfigExample);
          }}
          className="font-semibold"
        >
          <Trans id="Use an example server list" />
        </LinkButton>
      ) : null}
      {errorMessage ? <div className="text-red-500 text-sm w-full">{errorMessage}</div> : null}
      {isEditing ? (
        <div className="relative w-full h-full">
          <McpServersFormatJsonButton
            data-element-id="mcp-servers-format-json-button"
            {...tooltip(i18n._("Format JSON"))}
            onClick={() => {
              try {
                const parsed = JSON.parse(draftMCPServersJSON);
                const json = JSON.stringify(parsed, null, 2);
                setDraftMCPServersJSON(json);
                setErrorMessage("");
              } catch (error: any) {
                const { message } = error;
                setErrorMessage(
                  i18n._("Invalid JSON format: {message}", {
                    message,
                  }),
                );
              }
            }}
          >
            <MagicWandIcon className="w-4 h-4" />
          </McpServersFormatJsonButton>
          <McpServersJsonText
            data-element-id="mcp-servers-json-textarea"
            rows={15}
            disabled={isSaving}
            className="py-4 grow"
            errorMessage={errorMessage}
            placeholder={mcpServersConfigExample}
            value={draftMCPServersJSON}
            onChange={(event) => {
              setDraftMCPServersJSON(event.target.value);
              setErrorMessage("");
            }}
          />
        </div>
      ) : (
        <ActiveMcpServers
          isSaving={isSaving}
          connectedServers={connectedServers}
          onPluginShortcutClick={onPluginShortcutClick}
          savedMCPConnectorDetails={savedMCPConnectorDetails}
          url={url}
          allPlugins={allPlugins}
          mcpAsPlugins={mcpAsPlugins}
          stopServer={stopServer}
          saveAndStartServers={saveAndStartServers}
        />
      )}
    </div>
  );
}

function McpServersFormatJsonButton(props: ButtonProps) {
  return (
    <Button
      className="inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md gap-2 text-sm p-2 absolute ms-2 focus:ring-blue-500 top-2 end-2 text-slate-800 dark:text-white shadow active:bg-slate-200 dark:active:bg-slate-700"
      {...props}
    />
  );
}

function McpServersJsonText({
  errorMessage,
  ...props
}: Omit<FieldProps, "errorMessage"> & { errorMessage: string }) {
  return (
    <TextAreaField
      layout="filled"
      {...props}
      className={joinClassNames(
        "bg-slate-100 dark:bg-white/10 rounded-xl px-4 w-full text-sm placeholder:text-slate-400 h-full font-mono dark:placeholder:text-slate-400 disabled:text-slate-500",
        errorMessage ? "text-red-500" : "text-slate-900 dark:text-white",
        props.className,
      )}
    />
  );
}
