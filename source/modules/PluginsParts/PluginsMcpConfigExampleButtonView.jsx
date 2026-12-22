import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { MCP_CONFIG_EXAMPLE } from "../Plugins.jsx";
import { INLINE_CODE_CLASS } from "../ui/AccountFormStyles.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { tryParseJson, joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.jsx";
import stableStringify from "fast-json-stable-stringify";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { FieldHeading } from "../components/common/FieldHeading.jsx";
export function PluginsMcpConfigExampleButtonView({
  details: details2 = {},
  setDetails,
  variables,
  disabled,
}) {
  let { _: _ } = useLingui(),
    [value, setValue] = React.useState(
      details2?.serverConfig
        ? JSON.stringify(details2.serverConfig, null, 2)
        : "",
    ),
    parser = React.useCallback(
      (json) => {
        let parsed = JSON.parse(json);
        if (typeof parsed != "object")
          throw Error(
            _({
              id: "2fpb_E",
            }),
          );
        if (!parsed.mcpServers)
          throw Error(
            _({
              id: "R3r8EV",
            }),
          );
        if (Object.keys(parsed.mcpServers).length !== 1)
          throw Error(
            _({
              id: "zhuEOK",
            }),
          );
        return parsed;
      },
      [_],
    ),
    tryParseJsonResult = tryParseJson(value),
    value2 = React.useMemo(() => {
      try {
        parser(value);
        return true;
      } catch (error) {}
    }, [value, parser]);
  return (
    <Stack
      space="4"
      padding="4"
      rounded="xl"
      bordered
      className="border-slate-200 dark:border-white/10"
    >
      <Stack space="2">
        <FieldHeading
          label={
            <>
              <Trans id="o1czPW" />
              {" *"}
            </>
          }
          hint={
            <>
              <Trans id="ECF1fC" /> <Trans id="TJCWpw" />
              {":"}{" "}
              {variables.length
                ? variables.map((variable) => (
                    <code
                      className={joinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
                      key={variable}
                    >{`{${variable}}`}</code>
                  ))
                : _({
                    id: "DzGwzA",
                  })}
            </>
          }
        />
        <TextLinkButton
          data-element-id="plugins-mcp-config-example-button"
          type="button"
          onClick={() => {
            value === MCP_CONFIG_EXAMPLE ||
              ((!value.length ||
                window.confirm(
                  _({
                    id: "d_sOEJ",
                  }),
                )) &&
                setValue(MCP_CONFIG_EXAMPLE));
          }}
          className="flex items-end ms-auto"
          disabled={disabled}
        >
          <Trans id="YWycwF" />
        </TextLinkButton>
        <div>
          <StyledTextarea
            data-element-id="plugins-mcp-config-textarea"
            disabled={disabled}
            placeholder={MCP_CONFIG_EXAMPLE}
            className="font-mono h-72"
            autoComplete="off"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            rows={5}
          />
          <ParserOverridingErrorMessageView value={value} parser={parser} />
        </div>
      </Stack>
      {stableStringify(tryParseJsonResult) !==
      stableStringify(details2?.serverConfig || "") ? (
        <WrappingRow align="center" gap="2">
          <ThemedButton
            data-element-id="plugins-mcp-config-save-button"
            onClick={() => {
              setDetails({
                serverConfig: tryParseJsonResult,
                id: Object.keys(tryParseJsonResult.mcpServers)[0],
              });
            }}
            type="submit"
            data-tooltip-id="global"
            data-tooltip-content={
              value2
                ? ""
                : _({
                    id: "JuQIKl",
                  })
            }
            disabled={disabled || !value2}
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
              setValue(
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
        </WrappingRow>
      ) : null}
    </Stack>
  );
}
