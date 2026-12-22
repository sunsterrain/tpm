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
  const { i18n, _: _10 } = useLingui();
  const [flag, setFlag] = useState(false);
  const [lastConnectorChecked, setLastConnectorChecked] =
    useLastConnectorChecked();
  const [flag2, setFlag2] = useState(false);
  const [text, setText] = useState("");
  const [_, callback] = useState("");
  const [text2, setText2] = useState("waiting");
  const [errorMessage, setText3] = useState("");
  const [connectorURL, setText4] = useState("");
  const [connectorURL2, setText5] = useState("");
  const [connectorCheckError, setText6] = useState("");
  const { savedMCPConnectorDetails, setSavedMCPConnectorDetails } =
    useMcpConnector();
  const ref = useRef(null);
  useEffect(
    () => () => {
      callback3();
    },
    [],
  );
  const handleThemedButtonClick = () => {
    setSavedMCPConnectorDetails({
      url: connectorURL2,
      token: _,
      lastSetupServerMode: text,
    });
    callback2({
      connectorURL: connectorURL2,
      authToken: _,
    });
  };
  const callback2 = async ({ connectorURL, authToken }) => {
    try {
      setText6("");
      setFlag2(true);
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
        setText6(
          _10({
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
      setText6(error.message);
    } finally {
      setFlag2(false);
    }
  };
  const callback3 = () => {
    if (ref.current) {
      clearInterval(ref.current);
      ref.current = null;
    }
  };
  const updateText = (connectorURL) => {
    setText5(connectorURL);
  };
  const updateText2 = async () => {
    if (!connectorURL) {
      setText3(
        _10({
          id: "uNn7c1" /* Please enter a server URL */,
        }),
      );
      setText2("error");
      return;
    }
    try {
      new URL(connectorURL);
    } catch (error) {
      setText3(
        _10({
          id: "dQP_IT" /* Invalid URL format */,
        }),
      );
      setText2("error");
      return;
    }
    setText2("waiting");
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
        setText2("connected");
        updateText(connectorURL);
      } else {
        const { status } = response;
        setText3(
          _10({
            id: "stPAUx" /* Server returned status: {status} */,
            values: {
              status,
            },
          }),
        );
        setText2("error");
      }
    } catch (error) {
      const { message } = error;
      setText3(
        _10({
          id: "w0zKT8" /* Connection failed: {message} */,
          values: {
            message,
          },
        }),
      );
      setText2("error");
    }
  };
  const helper3 = (text7) => {
    const NanoIdAndIconResult = NanoIdAndIcon();
    setText(text7);
    callback3();
    callback("");
    if (text7 === "local") {
      callback(NanoIdAndIconResult);
      setText2("waiting");
      setText3("");
      ref.current = setInterval(async () => {
        for (const item of items) {
          for (const item2 of ALLOWED_URL_SCHEMES) {
            const connectorURL = `${item2}://localhost:${item}`;
            if (
              await callback2({
                connectorURL,
                authToken: NanoIdAndIconResult,
              })
            ) {
              setText2("connected");
              updateText(connectorURL);
              callback3();
              break;
            }
          }
        }
      }, 3e3);
    } else if (text7 === "remote") {
      callback(NanoIdAndIconResult);
      setText2("input");
      setText3("");
    }
  };
  const DateTimeFormattingResult = lastConnectorChecked
    ? DateTimeFormatting(lastConnectorChecked, {
        locale: i18n.locale,
      })
    : "";
  const content = `npx @typingmind/mcp ${_}`;
  const content2 = `PORT=8080 npx @typingmind/mcp ${_}`;
  return (
    <McpSetupLearnMoreLink
      savedMCPConnectorDetails={savedMCPConnectorDetails}
      handleConnectorURLAuthToken={handleConnectorURLAuthToken}
      N10={flag2}
      W10={callback2}
      lastConnectorChecked={lastConnectorChecked}
      connectorCheckError={connectorCheckError}
      lastCheckedTimeAgo={DateTimeFormattingResult}
      setSavedMCPConnectorDetails={setSavedMCPConnectorDetails}
      setText={setText}
      L10={callback}
      setText2={setText2}
      setText3={setText3}
      I10={callback3}
      onDoneClick={onDoneClick}
      S10={text}
      callback={_10}
      y={flag}
      setFlag={setFlag}
      V10={helper3}
      updateText={updateText2}
      content={content2}
      connectorURL={connectorURL}
      setText4={setText4}
      _={_}
      T10={text2}
      handleThemedButtonClick={handleThemedButtonClick}
      errorMessage={errorMessage}
      content2={content}
      connectorURL2={connectorURL2}
    />
  );
}
export { McpSetupPanel };
