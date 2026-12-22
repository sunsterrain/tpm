import { NanoIdAndIcon } from "../icons/NanoIdAndIcon.jsx";
import { McpSetupLearnMoreLink } from "./McpSetupPanelViews/McpSetupLearnMoreLink.jsx";
import "react/jsx-runtime";
import "../ui/ConfirmationButton.jsx";
import "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import "../icons/LoadingSpinner.jsx";
import * as React from "react";
import "../ui/ThemedButton.jsx";
import { PrefixedSelectApi as PrefixedSelectApiImport } from "../ui/PrefixedSelect.jsx";
import "../ui/StyledTextInput.jsx";
import "../icons/CheckIcon.jsx";
import { LocalState } from "../LocalState.jsx";
import "../ui/CopyContentButton.jsx";
import { DateTimeFormatting } from "../i18n/DateTimeFormatting.jsx";
import { useMcpConnector } from "./McpConnectorProvider.jsx";
PrefixedSelectApiImport;
let useLastConnectorChecked = LocalState("useLastConnectorChecked");
let items = [50880, 50881];
let items2 = ["http", "https"];
let handleConnectorURLAuthToken = ({ connectorURL, authToken }) => {
  let uRL = new URL(connectorURL),
    text = "";
  uRL.protocol === "https:" &&
    (text += "CERTFILE=cert_file_path KEYFILE=key_file_path ");
  uRL.port && (text += `PORT=${uRL.port} `);
  return (text += `npx @typingmind/mcp ${authToken}`);
};
function McpSetupPanel({ onDoneClick }) {
  let { i18n, _: _10 } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [lastConnectorChecked, setLastConnectorChecked] = useLastConnectorChecked(),
    [flag2, setFlag2] = React.useState(false),
    [text, setText] = React.useState(""),
    [_, callback] = React.useState(""),
    [text2, setText2] = React.useState("waiting"),
    [text3, setText3] = React.useState(""),
    [text4, setText4] = React.useState(""),
    [text5, setText5] = React.useState(""),
    [text6, setText6] = React.useState(""),
    { savedMCPConnectorDetails, setSavedMCPConnectorDetails } =
      useMcpConnector(),
    ref = React.useRef(null);
  React.useEffect(
    () => () => {
      callback3();
    },
    [],
  );
  let helper = () => {
      setSavedMCPConnectorDetails({
        url: text5,
        token: _,
        lastSetupServerMode: text,
      });
      callback2({
        connectorURL: text5,
        authToken: _,
      });
    },
    callback2 = async ({ connectorURL, authToken }) => {
      try {
        setText6("");
        setFlag2(true);
        await new Promise((resolve) =>
          setTimeout(resolve, 500 + 1500 * Math.random()),
        );
        let response = await fetch(connectorURL + "/ping", {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
          signal: AbortSignal.timeout(1e3),
        });
        if (!response.ok) {
          let status = response.status,
            value = (await response.text()).substring(0, 100);
          setText6(
            _10({
              id: "HwILdj",
              values: {
                status,
                text: value,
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
    },
    callback3 = () => {
      if (ref.current) {
        clearInterval(ref.current);
        ref.current = null;
      }
    },
    callback4 = (text52) => {
      setText5(text52);
    },
    helper2 = async () => {
      if (!text4) {
        setText3(
          _10({
            id: "uNn7c1",
          }),
        );
        setText2("error");
        return;
      }
      try {
        new URL(text4);
      } catch (error) {
        setText3(
          _10({
            id: "dQP_IT",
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
        let url = text4.endsWith("/") ? `${text4}ping` : `${text4}/ping`,
          response = await fetch(url, {
            headers: {
              Authorization: `Bearer ${_}`,
            },
            signal: AbortSignal.timeout(5e3),
          });
        if (response.ok) {
          setText2("connected");
          callback4(text4);
        } else {
          let { status } = response;
          setText3(
            _10({
              id: "stPAUx",
              values: {
                status,
              },
            }),
          );
          setText2("error");
        }
      } catch (error) {
        let { message } = error;
        setText3(
          _10({
            id: "w0zKT8",
            values: {
              message,
            },
          }),
        );
        setText2("error");
      }
    },
    helper3 = (text7) => {
      let NanoIdAndIconResult = NanoIdAndIcon();
      setText(text7);
      callback3();
      callback("");
      if (text7 === "local") {
        callback(NanoIdAndIconResult);
        setText2("waiting");
        setText3("");
        ref.current = setInterval(async () => {
          for (let item of items)
            for (let item2 of items2) {
              let text52 = `${item2}://localhost:${item}`;
              if (
                await callback2({
                  connectorURL: text52,
                  authToken: NanoIdAndIconResult,
                })
              ) {
                setText2("connected");
                callback4(text52);
                callback3();
                break;
              }
            }
        }, 3e3);
      } else if (text7 === "remote") {
        callback(NanoIdAndIconResult);
        setText2("input");
        setText3("");
      }
    },
    DateTimeFormattingResult = lastConnectorChecked
      ? DateTimeFormatting(lastConnectorChecked, {
          locale: i18n.locale,
        })
      : "",
    text8 = `npx @typingmind/mcp ${_}`,
    text9 = `PORT=8080 npx @typingmind/mcp ${_}`;
  return (
    <McpSetupLearnMoreLink
      savedMCPConnectorDetails={savedMCPConnectorDetails}
      handleConnectorURLAuthToken={handleConnectorURLAuthToken}
      N={flag2}
      W={callback2}
      lastConnectorChecked={lastConnectorChecked}
      P={text6}
      X={DateTimeFormattingResult}
      setSavedMCPConnectorDetails={setSavedMCPConnectorDetails}
      C={setText}
      L={callback}
      $={setText2}
      M={setText3}
      I={callback3}
      onDoneClick={onDoneClick}
      S={text}
      b={_10}
      y={flag}
      v={setFlag}
      V={helper3}
      H={helper2}
      Y={text9}
      D={text4}
      R={setText4}
      _={_}
      T={text2}
      J={helper}
      E={text3}
      K={text8}
      z={text5}
    />
  );
}
export { McpSetupPanel };
