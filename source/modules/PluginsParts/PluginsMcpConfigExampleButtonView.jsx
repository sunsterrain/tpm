import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { MCP_CONFIG_EXAMPLE } from "../Plugins.jsx";
import {
  FIELD_LABEL_CLASS,
  MUTED_TEXT_CLASS,
  INLINE_CODE_CLASS,
  LINK_BUTTON_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { tryParseJson, joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.jsx";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
export function PluginsMcpConfigExampleButtonView({
  details: details2 = {},
  setDetails,
  variables,
  disabled,
}) {
  let { _: r } = useLingui(),
    [o, c] = React.useState(
      details2?.serverConfig
        ? JSON.stringify(details2.serverConfig, null, 2)
        : "",
    ),
    u = React.useCallback(
      (e) => {
        let t = JSON.parse(e);
        if ("object" != typeof t)
          throw Error(
            r({
              id: "2fpb_E",
            }),
          );
        if (!t.mcpServers)
          throw Error(
            r({
              id: "R3r8EV",
            }),
          );
        if (1 !== Object.keys(t.mcpServers).length)
          throw Error(
            r({
              id: "zhuEOK",
            }),
          );
        return t;
      },
      [r],
    ),
    x = tryParseJson(o),
    p = React.useMemo(() => {
      try {
        u(o);
        return true;
      } catch (error) {}
    }, [o, u]);
  return (
    <div className="space-y-4 p-4 rounded-xl border border-slate-200 dark:border-white/10">
      <div className="space-y-2">
        <div>
          <label className={FIELD_LABEL_CLASS}>
            <Trans id="o1czPW" />
            {" *"}
          </label>
          <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
            <Trans id="ECF1fC" /> <Trans id="TJCWpw" />
            {":"}{" "}
            {variables.length
              ? variables.map((e) => (
                  <code
                    className={joinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
                    key={e}
                  >{`{${e}}`}</code>
                ))
              : r({
                  id: "DzGwzA",
                })}
          </div>
        </div>
        <button
          data-element-id="plugins-mcp-config-example-button"
          type="button"
          onClick={() => {
            o === MCP_CONFIG_EXAMPLE ||
              ((!o.length ||
                window.confirm(
                  r({
                    id: "d_sOEJ",
                  }),
                )) &&
                c(MCP_CONFIG_EXAMPLE));
          }}
          className={joinClassNames(
            LINK_BUTTON_CLASS,
            "flex items-end ms-auto",
          )}
          disabled={disabled}
        >
          <Trans id="YWycwF" />
        </button>
        <div>
          <StyledTextarea
            data-element-id="plugins-mcp-config-textarea"
            disabled={disabled}
            placeholder={MCP_CONFIG_EXAMPLE}
            className="font-mono h-72"
            autoComplete="off"
            value={o}
            onChange={(e) => c(e.target.value)}
            rows={5}
          />
          <ParserOverridingErrorMessageView value={o} parser={u} />
        </div>
      </div>
      {(0, FastJsonStableStringify.default)(x) !==
      (0, FastJsonStableStringify.default)(details2?.serverConfig || "") ? (
        <div className="flex flex-wrap items-center gap-2">
          <ThemedButton
            data-element-id="plugins-mcp-config-save-button"
            onClick={() => {
              setDetails({
                serverConfig: x,
                id: Object.keys(x.mcpServers)[0],
              });
            }}
            type="submit"
            data-tooltip-id="global"
            data-tooltip-content={
              p
                ? ""
                : r({
                    id: "JuQIKl",
                  })
            }
            disabled={disabled || !p}
            className="!text-sm"
          >
            <CheckIcon className="w-4 h-4" />
            <span>
              <Trans id="tfDRzk" />
            </span>
          </ThemedButton>
          <ThemedButton
            data-element-id="plugins-mcp-config-discard-button"
            theme="light-slate"
            onClick={() => {
              c(
                details2?.serverConfig
                  ? JSON.stringify(details2?.serverConfig, null, 2)
                  : "",
              );
            }}
            disabled={disabled}
            className="!text-sm"
          >
            <CloseIcon className="w-4 h-4" />
            <span>
              <Trans id="3EbjfR" />
            </span>
          </ThemedButton>
        </div>
      ) : null}
    </div>
  );
}
