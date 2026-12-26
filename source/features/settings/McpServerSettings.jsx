import { tooltip } from "../../shared/ui/tooltip.ts";
import { ActiveMcpServers } from "./ActiveMcpServers.jsx";

import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { WifiIcon } from "../../shared/icons/WifiIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useDraftMCPServersJSON } from "../plugins/pluginPreferences.ts";
import { mcpServersConfigExample } from "./settingsPanelHelpers.ts";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.jsx";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";
import { tryParseJson } from "../../shared/utils/data.ts";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import {
  McpServersFormatJsonButton,
  McpServersJsonText,
  SetupConnectorColumn,
} from "./McpServerSettingsElements.jsx";

export function McpServerSettings({ onSetupConnector, onPluginShortcutClick }) {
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
    () => mcpServers.filter((mcpServer) => mcpServerKeySet.has(mcpServer.id)),
    [mcpServers, mcpServerKeySet],
  );
  useMountEffect(() => {
    saveAndStartServers();
  });
  const saveAndStartServers = async (draftMCPServersJSON) => {
    setIsSaving(true);
    setErrorMessage("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await startServers(draftMCPServersJSON);
      loadServers();
    } catch (error) {
      console.error(error);
      const { message } = error;
      setErrorMessage(
        i18n._({
          id: "Ma08jC" /* Unable to connect to MCP servers: {message} */,
          values: {
            message,
          },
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
      } catch (error) {
        console.error("save server error", error);
        setErrorMessage(error.message);
      }
    } catch (error) {
      console.log(error.message);
      const { message } = error;
      setErrorMessage(
        i18n._({
          id: "-8_yEM" /* Invalid JSON format: {message} */,
          values: {
            message,
          },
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
    <SetupConnectorColumn>
      {isEditing ? (
        <SplitRow gap="2" fullWidth>
          <div>
            <ThemedButton
              data-element-id="mcp-servers-setup-connector-button"
              theme="slate"
              disabled={isSaving}
              onClick={onSetupConnector}
            >
              <WifiIcon className="w-4 h-4" />
              <Trans id="cJN_mG" /* Setup Connector */ />
            </ThemedButton>
          </div>
          <Row justify="end" gap="2">
            <ThemedButton
              data-element-id="mcp-servers-cancel-button"
              theme="red"
              disabled={isSaving}
              onClick={discardChanges}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="mcp-servers-save-button"
              disabled={isSaving}
              onClick={saveServers}
            >
              {isSaving ? <LoadingSpinner /> : <CheckIcon className="w-4 h-4" />}
              <Trans id="IUwGEM" /* Save Changes */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      ) : (
        <SplitRow gap="2" fullWidth>
          <Stack shrinkNone>
            {errorMessage ? (
              <ThemedButton
                data-element-id="mcp-servers-setup-connector-button"
                theme="slate"
                disabled={isSaving}
                onClick={onSetupConnector}
              >
                <WifiIcon className="w-4 h-4 text-red-500" />
                <Trans id="cJN_mG" /* Setup Connector */ />
              </ThemedButton>
            ) : null}
          </Stack>
          <Row justify="end" gap="2" fullWidth>
            <ThemedButton
              data-element-id="mcp-servers-refresh-button"
              disabled={isSaving}
              onClick={() => saveAndStartServers()}
              theme="slate"
            >
              <RefreshIcon className={joinClassNames("w-4 h-4", isSaving && "animate-spin")} />
              <Trans id="lCF0wC" /* Refresh */ />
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
              <Trans id="OxG7d7" /* Edit Servers */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      )}
      {!initialServersJSON && isEditing ? (
        <LinkButton
          data-element-id="mcp-servers-example-button"
          onClick={() => {
            setDraftMCPServersJSON(mcpServersConfigExample);
          }}
          weight="semibold"
        >
          <Trans id="rBufMP" /* Use an example server list */ />
        </LinkButton>
      ) : null}
      {errorMessage ? (
        <Stack tone="error" textSize="sm" fullWidth>
          {errorMessage}
        </Stack>
      ) : null}
      {isEditing ? (
        <Stack position="relative" fullWidth fullHeight>
          <McpServersFormatJsonButton
            data-element-id="mcp-servers-format-json-button"
            {...tooltip(
              i18n._({
                id: "7NUdYt" /* Format JSON */,
              }),
            )}
            onClick={() => {
              try {
                const parsed = JSON.parse(draftMCPServersJSON);
                const json = JSON.stringify(parsed, null, 2);
                setDraftMCPServersJSON(json);
                setErrorMessage("");
              } catch (error) {
                const { message } = error;
                setErrorMessage(
                  i18n._({
                    id: "-8_yEM" /* Invalid JSON format: {message} */,
                    values: {
                      message,
                    },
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
            className={joinClassNames(
              "dark:placeholder:text-slate-400 grow py-4 disabled:text-slate-500",
              errorMessage ? "text-red-500" : "text-slate-900 dark:text-white",
            )}
            placeholder={mcpServersConfigExample}
            value={draftMCPServersJSON}
            onChange={(event) => {
              setDraftMCPServersJSON(event.target.value);
              setErrorMessage("");
            }}
          />
        </Stack>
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
    </SetupConnectorColumn>
  );
}
