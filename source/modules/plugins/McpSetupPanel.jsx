import { NanoIdAndIcon } from "../icons/NanoIdAndIcon.jsx";
import { renderMcpSetupLearnMoreLink } from "./McpSetupPanelViews/McpSetupLearnMoreLink.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "../ui/ConfirmationButton.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { NanoIdAndIconApi as NanoIdAndIconApiImport } from "../icons/NanoIdAndIcon.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { PrefixedSelectApi as PrefixedSelectApiImport } from "../ui/PrefixedSelect.jsx";
import { StyledTextInputApi as StyledTextInputApiImport } from "../ui/StyledTextInput.jsx";
import { CheckIconApi as CheckIconApiImport } from "../icons/CheckIcon.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { CopyContentButtonApi as CopyContentButtonApiImport } from "../ui/CopyContentButton.jsx";
import { DateTimeFormattingApi as DateTimeFormattingApiImport } from "../i18n/DateTimeFormatting.jsx";
import { McpConnectorProviderApi as McpConnectorProviderApiImport } from "./McpConnectorProvider.jsx";
let McpSetupPanelApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var NanoIdAndIconApi = NanoIdAndIconApiImport;
var React = ReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
PrefixedSelectApiImport;
var StyledTextInputApi = StyledTextInputApiImport;
var CheckIconApi = CheckIconApiImport;
var LocalStateApi = LocalStateApiImport;
var CopyContentButtonApi = CopyContentButtonApiImport;
var DateTimeFormattingApi = DateTimeFormattingApiImport;
var McpConnectorProviderApi = McpConnectorProviderApiImport;
let useLastConnectorChecked = (0, LocalStateApi.f)("useLastConnectorChecked");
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
McpSetupPanelApi = {
  f: function ({
    onDoneClick
  }) {
    let {
        i18n,
        _: b
      } = (0, LinguiReact.z)(),
      [y, v] = (0, React.useState)(false),
      [lastConnectorChecked, setLastConnectorChecked] = useLastConnectorChecked(),
      [N, O] = (0, React.useState)(false),
      [S, C] = (0, React.useState)(""),
      [_, L] = (0, React.useState)(""),
      [T, $] = (0, React.useState)("waiting"),
      [E, M] = (0, React.useState)(""),
      [D, R] = (0, React.useState)(""),
      [z, A] = (0, React.useState)(""),
      [P, B] = (0, React.useState)(""),
      {
        savedMCPConnectorDetails,
        setSavedMCPConnectorDetails
      } = (0, McpConnectorProviderApi.x)(),
      F = (0, React.useRef)(null);
    (0, React.useEffect)(() => () => {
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
        let t = (0, NanoIdAndIcon)();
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
      X = lastConnectorChecked ? (0, DateTimeFormattingApi.f)(lastConnectorChecked, {
        locale: i18n.locale
      }) : "",
      K = `npx @typingmind/mcp ${_}`,
      Y = `PORT=8080 npx @typingmind/mcp ${_}`;
    return renderMcpSetupLearnMoreLink({
      LinguiReact,
      savedMCPConnectorDetails,
      handleConnectorURLAuthToken,
      CopyContentButtonApi,
      N,
      W,
      LoadingSpinnerApi,
      lastConnectorChecked,
      P,
      X,
      ConfirmationButtonApi,
      setSavedMCPConnectorDetails,
      C,
      L,
      $,
      M,
      I,
      ThemedButtonApi,
      onDoneClick,
      S,
      b,
      ChatUtilitiesApi,
      y,
      v,
      CheckIconApi,
      V,
      H,
      Y,
      StyledTextInputApi,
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
};
export { McpSetupPanelApi };
