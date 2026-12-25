import { NanoIdAndIcon } from "../icons/NanoIdAndIcon.jsx";
import { McpSetupLearnMoreLink } from "./McpSetupPanelViews/McpSetupLearnMoreLink.jsx";
import "../ui/ConfirmationButton.jsx";
import "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import "../icons/LoadingSpinner.jsx";
import { useEffect, useRef, useState } from "react";
import "../ui/ThemedButton.jsx";
import "../ui/PrefixedSelect.jsx";
import "../ui/StyledTextInput.jsx";
import "../icons/CheckIcon.jsx";
import { createPersistedState } from "../LocalState.jsx";
import "../ui/CopyContentButton.jsx";
import { DateTimeFormatting } from "../i18n/DateTimeFormatting.jsx";
import { useMcpConnector } from "./McpConnectorProvider.jsx";
const useLastConnectorChecked = createPersistedState("useLastConnectorChecked");
const items = [50880, 50881];
const ALLOWED_URL_SCHEMES = ["http", "https"];
const handleConnectorURLAuthToken = ({ connectorURL, authToken }) => {
  const uRL = new URL(connectorURL);
  let text = "";
  if (uRL.protocol === "https:") {
    text += "CERTFILE=cert_file_path KEYFILE=key_file_path ";
  }
  if (uRL.port) {
    text += `PORT=${uRL.port} `;
  }
  return (text += `npx @typingmind/mcp ${authToken}`);
};
function McpSetupPanel({ onDoneClick }) {
  const { i18n, _: translate } = useLingui();
  const [selectedConnectorType, setSelectedConnectorType] = useState(false);
  const [lastConnectorChecked, setLastConnectorChecked] =
    useLastConnectorChecked();
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectorType, setConnectorType] = useState("");
  const [_, changeServerURL] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("waiting");
  const [errorMessage, setErrorMessage] = useState("");
  const [connectorURL, setConnectorURL] = useState("");
  const [connectorURL2, setConnectorURL2] = useState("");
  const [connectorCheckError, setConnectorCheckError] = useState("");
  const { savedMCPConnectorDetails, setSavedMCPConnectorDetails } =
    useMcpConnector();
  const ref = useRef(null);
  useEffect(
    () => () => {
      stopPolling();
    },
    [],
  );
  const handleThemedButtonClick = () => {
    setSavedMCPConnectorDetails({
      url: connectorURL2,
      token: _,
      lastSetupServerMode: connectorType,
    });
    connectToServer({
      connectorURL: connectorURL2,
      authToken: _,
    });
  };
  const connectToServer = async ({ connectorURL, authToken }) => {
    try {
      setConnectorCheckError("");
      setIsConnecting(true);
      await new Promise((resolve) =>
        setTimeout(resolve, 500 + 1500 * Math.random()),
      );
      const response = await fetch(connectorURL + "/ping", {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
        signal: AbortSignal.timeout(1e3),
      });
      if (!response.ok) {
        const status = response.status;
        const responseText = (await response.text()).substring(0, 100);
        setConnectorCheckError(
          translate({
            id: "HwILdj" /* Server returned status: {status} - {text} */,
            values: {
              status,
              text: responseText,
            },
          }),
        );
        return;
      }
      setLastConnectorChecked(new Date());
      return true;
    } catch (error) {
      setConnectorCheckError(error.message);
    } finally {
      setIsConnecting(false);
    }
  };
  const stopPolling = () => {
    if (ref.current) {
      clearInterval(ref.current);
      ref.current = null;
    }
  };
  const updateText = (connectorURL) => {
    setConnectorURL2(connectorURL);
  };
  const updateText2 = async () => {
    if (!connectorURL) {
      setErrorMessage(
        translate({
          id: "uNn7c1" /* Please enter a server URL */,
        }),
      );
      setConnectionStatus("error");
      return;
    }
    try {
      new URL(connectorURL);
    } catch (error) {
      setErrorMessage(
        translate({
          id: "dQP_IT" /* Invalid URL format */,
        }),
      );
      setConnectionStatus("error");
      return;
    }
    setConnectionStatus("waiting");
    await new Promise((resolve) =>
      setTimeout(resolve, 3e3 * Math.random() + 2e3),
    );
    try {
      const url = connectorURL.endsWith("/")
        ? `${connectorURL}ping`
        : `${connectorURL}/ping`;
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${_}`,
        },
        signal: AbortSignal.timeout(5e3),
      });
      if (response.ok) {
        setConnectionStatus("connected");
        updateText(connectorURL);
      } else {
        const { status } = response;
        setErrorMessage(
          translate({
            id: "stPAUx" /* Server returned status: {status} */,
            values: {
              status,
            },
          }),
        );
        setConnectionStatus("error");
      }
    } catch (error) {
      const { message } = error;
      setErrorMessage(
        translate({
          id: "w0zKT8" /* Connection failed: {message} */,
          values: {
            message,
          },
        }),
      );
      setConnectionStatus("error");
    }
  };
  const selectConnectorType = (selectedType) => {
    const NanoIdAndIconResult = NanoIdAndIcon();
    setConnectorType(selectedType);
    stopPolling();
    changeServerURL("");
    if (selectedType === "local") {
      changeServerURL(NanoIdAndIconResult);
      setConnectionStatus("waiting");
      setErrorMessage("");
      ref.current = setInterval(async () => {
        for (const item of items) {
          for (const scheme of ALLOWED_URL_SCHEMES) {
            const connectorURL = `${scheme}://localhost:${item}`;
            if (
              await connectToServer({
                connectorURL,
                authToken: NanoIdAndIconResult,
              })
            ) {
              setConnectionStatus("connected");
              updateText(connectorURL);
              stopPolling();
              break;
            }
          }
        }
      }, 3e3);
    } else if (selectedType === "remote") {
      changeServerURL(NanoIdAndIconResult);
      setConnectionStatus("input");
      setErrorMessage("");
    }
  };
  const DateTimeFormattingResult = lastConnectorChecked
    ? DateTimeFormatting(lastConnectorChecked, {
        locale: i18n.locale,
      })
    : "";
  const npxCommand = `npx @typingmind/mcp ${_}`;
  const npxCommandWithPort = `PORT=8080 npx @typingmind/mcp ${_}`;
  return (
    <McpSetupLearnMoreLink
      savedMCPConnectorDetails={savedMCPConnectorDetails}
      handleConnectorURLAuthToken={handleConnectorURLAuthToken}
      isConnecting={isConnecting}
      connectToServer={connectToServer}
      lastConnectorChecked={lastConnectorChecked}
      connectorCheckError={connectorCheckError}
      lastCheckedTimeAgo={DateTimeFormattingResult}
      setSavedMCPConnectorDetails={setSavedMCPConnectorDetails}
      setText={setConnectorType}
      changeServerURL={changeServerURL}
      setConnectionStatus={setConnectionStatus}
      setErrorMessage={setErrorMessage}
      stopPolling={stopPolling}
      onDoneClick={onDoneClick}
      connectorType={connectorType}
      translate={translate}
      y={selectedConnectorType}
      setSelectedConnectorType={setSelectedConnectorType}
      selectConnectorType={selectConnectorType}
      updateText={updateText2}
      content={npxCommandWithPort}
      connectorURL={connectorURL}
      setConnectorURL={setConnectorURL}
      serverURL={_}
      connectionStatus={connectionStatus}
      handleThemedButtonClick={handleThemedButtonClick}
      errorMessage={errorMessage}
      npxCommand={npxCommand}
      connectorURL2={connectorURL2}
    />
  );
}
export { McpSetupPanel };
