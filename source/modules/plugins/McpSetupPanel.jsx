import { NanoIdAndIcon } from "../icons/NanoIdAndIcon.jsx";
import { renderMcpSetupLearnMoreLink } from "./McpSetupPanelViews/McpSetupLearnMoreLink.jsx";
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
import { LocalState_f } from "../LocalState.jsx";
import "../ui/CopyContentButton.jsx";
import { DateTimeFormatting_f } from "../i18n/DateTimeFormatting.jsx";
import { McpConnectorProvider_x } from "./McpConnectorProvider.jsx";
PrefixedSelectApiImport;
let useLastConnectorChecked = LocalState_f("useLastConnectorChecked");
let p = [50880, 50881];
let j = ["http", "https"];
let handleConnectorURLAuthToken = ({
  connectorURL,
  authToken
}) => {
  let uRL = new URL(connectorURL),
    n = "";
  return "https:" === uRL.protocol && (n += "CERTFILE=cert_file_path KEYFILE=key_file_path "), uRL.port && (n += `PORT=${uRL.port} `), n += `npx @typingmind/mcp ${authToken}`;
};
function McpSetupPanel_f({
  onDoneClick
}) {
  let {
      i18n,
      _: b
    } = useLingui(),
    [y, v] = React.useState(false),
    [lastConnectorChecked, setLastConnectorChecked] = useLastConnectorChecked(),
    [N, O] = React.useState(false),
    [S, C] = React.useState(""),
    [_, L] = React.useState(""),
    [T, $] = React.useState("waiting"),
    [E, M] = React.useState(""),
    [D, R] = React.useState(""),
    [z, A] = React.useState(""),
    [P, B] = React.useState(""),
    {
      savedMCPConnectorDetails,
      setSavedMCPConnectorDetails
    } = McpConnectorProvider_x(),
    F = React.useRef(null);
  React.useEffect(() => () => {
    I();
  }, []);
  let J = () => {
      setSavedMCPConnectorDetails({
        url: z,
        token: _,
        lastSetupServerMode: S
      }), W({
        connectorURL: z,
        authToken: _
      });
    },
    W = async ({
      connectorURL,
      authToken
    }) => {
      try {
        B(""), O(true), await new Promise(e => setTimeout(e, 500 + 1500 * Math.random()));
        let s = await fetch(connectorURL + "/ping", {
          headers: {
            Authorization: `Bearer ${authToken}`
          },
          signal: AbortSignal.timeout(1e3)
        });
        if (!s.ok) {
          let status = s.status,
            t = (await s.text()).substring(0, 100);
          B(b({
            id: "HwILdj",
            values: {
              status,
              text: t
            }
          }));
          return;
        }
        return setLastConnectorChecked(new Date()), true;
      } catch (error) {
        B(error.message);
      } finally {
        O(false);
      }
    },
    I = () => {
      F.current && (clearInterval(F.current), F.current = null);
    },
    q = e => {
      A(e);
    },
    H = async () => {
      if (!D) {
        M(b({
          id: "uNn7c1"
        })), $("error");
        return;
      }
      try {
        new URL(D);
      } catch (error) {
        M(b({
          id: "dQP_IT"
        })), $("error");
        return;
      }
      $("waiting"), await new Promise(e => setTimeout(e, 3e3 * Math.random() + 2e3));
      try {
        let e = D.endsWith("/") ? `${D}ping` : `${D}/ping`,
          t = await fetch(e, {
            headers: {
              Authorization: `Bearer ${_}`
            },
            signal: AbortSignal.timeout(5e3)
          });
        if (t.ok) $("connected"), q(D);else {
          let {
            status
          } = t;
          M(b({
            id: "stPAUx",
            values: {
              status
            }
          })), $("error");
        }
      } catch (error) {
        let {
          message
        } = error;
        M(b({
          id: "w0zKT8",
          values: {
            message
          }
        })), $("error");
      }
    },
    V = e => {
      let t = NanoIdAndIcon();
      if (C(e), I(), L(""), "local" === e) L(t), $("waiting"), M(""), F.current = setInterval(async () => {
        for (let e of p) for (let s of j) {
          let n = `${s}://localhost:${e}`;
          if (await W({
            connectorURL: n,
            authToken: t
          })) {
            $("connected"), q(n), I();
            break;
          }
        }
      }, 3e3);else "remote" === e && (L(t), $("input"), M(""));
    },
    X = lastConnectorChecked ? DateTimeFormatting_f(lastConnectorChecked, {
      locale: i18n.locale
    }) : "",
    K = `npx @typingmind/mcp ${_}`,
    Y = `PORT=8080 npx @typingmind/mcp ${_}`;
  return renderMcpSetupLearnMoreLink({
    savedMCPConnectorDetails,
    handleConnectorURLAuthToken,
    N,
    W,
    lastConnectorChecked,
    P,
    X,
    setSavedMCPConnectorDetails,
    C,
    L,
    $,
    M,
    I,
    onDoneClick,
    S,
    b,
    y,
    v,
    V,
    H,
    Y,
    D,
    R,
    _,
    T,
    J,
    E,
    K,
    z
  });
}
export { McpSetupPanel_f };
