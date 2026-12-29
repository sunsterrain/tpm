import { nanoid } from "nanoid";
import { useLingui } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { DateTimeFormatting } from "../../i18n/DateTimeFormatting.ts";
import { useMcpConnector } from "./McpConnectorProvider.tsx";
import { useLastConnectorChecked } from "./pluginPreferences.ts";

export const DEFAULT_PORTS = [50880, 50881];

export const ALLOWED_URL_SCHEMES = ["http", "https"];

export const buildConnectorCommand = ({
  connectorURL,
  authToken,
}: {
  connectorURL?: any;
  authToken?: string;
}) => {
  const parsedURL = new URL(connectorURL);
  let environmentText = "";
  if (parsedURL.protocol === "https:") {
    environmentText += "CERTFILE=cert_file_path KEYFILE=key_file_path ";
  }
  if (parsedURL.port) {
    environmentText += `PORT=${parsedURL.port} `;
  }
  return `${environmentText}npx @typingmind/mcp ${authToken}`;
};

export function useMcpConnectorSetup() {
  const { i18n, _: translate } = useLingui();
  const [selectedConnectorType, setSelectedConnectorType] = useState("");
  const [lastConnectorChecked, setLastConnectorChecked] = useLastConnectorChecked();
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectorType, setConnectorType] = useState("");
  const [connectorAuthToken, setConnectorAuthToken] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("waiting");
  const [errorMessage, setErrorMessage] = useState("");
  const [connectorURL, setConnectorURL] = useState("");
  const [checkedConnectorURL, setCheckedConnectorURL] = useState("");
  const [connectorCheckError, setConnectorCheckError] = useState("");
  const { savedMCPConnectorDetails, setSavedMCPConnectorDetails } = useMcpConnector();
  const pollIntervalRef = useRef<number | null>(null);
  useEffect(
    () => () => {
      stopPolling();
    },
    [],
  );
  const saveAndConnect = () => {
    setSavedMCPConnectorDetails({
      url: checkedConnectorURL,
      token: connectorAuthToken,
      lastSetupServerMode: connectorType,
    });
    connectToServer({
      connectorURL: checkedConnectorURL,
      authToken: connectorAuthToken,
    });
  };
  const connectToServer = async ({
    connectorURL,
    authToken,
  }: {
    connectorURL: string;
    authToken: string;
  }) => {
    try {
      setConnectorCheckError("");
      setIsConnecting(true);
      await new Promise((resolve) => setTimeout(resolve, 500 + 1500 * Math.random()));
      const response = await fetch(connectorURL + "/ping", {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
        signal: AbortSignal.timeout(1000),
      });
      if (!response.ok) {
        const status = response.status;
        const responseText = (await response.text()).substring(0, 100);
        setConnectorCheckError(
          translate("Server returned status: {status} - {text}", {
            status,
            text: responseText,
          }),
        );
        return;
      }
      setLastConnectorChecked(new Date());
      return true;
    } catch (error: any) {
      setConnectorCheckError(error.message);
    } finally {
      setIsConnecting(false);
    }
  };
  const stopPolling = () => {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
  };
  const changeConnectorURL = (connectorURL: string) => {
    setCheckedConnectorURL(connectorURL);
  };
  const checkConnectorURL = async () => {
    if (!connectorURL) {
      setErrorMessage(translate("Please enter a server URL"));
      setConnectionStatus("error");
      return;
    }
    try {
      new URL(connectorURL);
    } catch (error) {
      setErrorMessage(translate("Invalid URL format"));
      setConnectionStatus("error");
      return;
    }
    setConnectionStatus("waiting");
    await new Promise((resolve) => setTimeout(resolve, 3000 * Math.random() + 2000));
    try {
      const url = connectorURL.endsWith("/") ? `${connectorURL}ping` : `${connectorURL}/ping`;
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${connectorAuthToken}`,
        },
        signal: AbortSignal.timeout(5000),
      });
      if (response.ok) {
        setConnectionStatus("connected");
        changeConnectorURL(connectorURL);
      } else {
        const { status } = response;
        setErrorMessage(
          translate("Server returned status: {status}", {
            status,
          }),
        );
        setConnectionStatus("error");
      }
    } catch (error: any) {
      const { message } = error;
      setErrorMessage(
        translate("Connection failed: {message}", {
          message,
        }),
      );
      setConnectionStatus("error");
    }
  };
  const selectConnectorType = (selectedType: string) => {
    const newAuthToken = nanoid();
    setConnectorType(selectedType);
    stopPolling();
    setConnectorAuthToken("");
    if (selectedType === "local") {
      setConnectorAuthToken(newAuthToken);
      setConnectionStatus("waiting");
      setErrorMessage("");
      pollIntervalRef.current = setInterval(async () => {
        for (const item of DEFAULT_PORTS) {
          for (const scheme of ALLOWED_URL_SCHEMES) {
            const connectorURL = `${scheme}://localhost:${item}`;
            if (
              await connectToServer({
                connectorURL,
                authToken: newAuthToken,
              })
            ) {
              setConnectionStatus("connected");
              changeConnectorURL(connectorURL);
              stopPolling();
              break;
            }
          }
        }
      }, 3000);
    } else if (selectedType === "remote") {
      setConnectorAuthToken(newAuthToken);
      setConnectionStatus("input");
      setErrorMessage("");
    }
  };
  const DateTimeFormattingResult = lastConnectorChecked
    ? DateTimeFormatting(lastConnectorChecked, {
        locale: i18n.locale,
      })
    : "";
  const npxCommand = `npx @typingmind/mcp ${connectorAuthToken}`;
  const npxCommandWithPort = `PORT=8080 npx @typingmind/mcp ${connectorAuthToken}`;
  return {
    savedMCPConnectorDetails,
    buildConnectorCommand,
    isConnecting,
    connectToServer,
    lastConnectorChecked,
    connectorCheckError,
    lastCheckedTimeAgo: DateTimeFormattingResult,
    setSavedMCPConnectorDetails,
    setConnectorType,
    setConnectorAuthToken,
    setConnectionStatus,
    setErrorMessage,
    stopPolling,
    connectorType,
    translate,
    selectedConnectorType,
    setSelectedConnectorType,
    selectConnectorType,
    checkConnectorURL,
    npxCommandWithPort,
    connectorURL,
    setConnectorURL,
    connectorAuthToken,
    connectionStatus,
    saveAndConnect,
    errorMessage,
    npxCommand,
    checkedConnectorURL,
  };
}
