import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.jsx";
import { MCP_CONFIG_EXAMPLE } from "./pluginsHelpers.js";
import { INLINE_CODE_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";
import { tryParseJson } from "../../shared/utils/data.js";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useMemo, useState } from "react";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.jsx";
import stableStringify from "fast-json-stable-stringify";
import { Stack } from "../../shared/ui/Stack.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { OutlinedFormGroup } from "../../shared/ui/layout/OutlinedFormGroup.jsx";

export function PluginsMcpConfigExampleButton({
  details = {},
  setDetails,
  variables,
  disabled,
}) {
  const { _ } = useLingui();
  const [json, setJson] = useState(
    details?.serverConfig ? JSON.stringify(details.serverConfig, null, 2) : "",
  );
  const parser = useCallback(
    (json) => {
      const parsed = JSON.parse(json);
      if (typeof parsed != "object")
        throw Error(
          _({
            id: "2fpb_E" /* Invalid MCP server configuration: value must be an object with mcpServers key */,
          }),
        );
      if (!parsed.mcpServers)
        throw Error(
          _({
            id: "R3r8EV" /* Invalid MCP server configuration: missing mcpServers key */,
          }),
        );
      if (Object.keys(parsed.mcpServers).length !== 1)
        throw Error(
          _({
            id: "zhuEOK" /* Invalid MCP server configuration: mcpServers must contains exactly one server configuratio... */,
          }),
        );
      return parsed;
    },
    [_],
  );
  const tryParseJsonResult = tryParseJson(json);
  const handleParser = useMemo(() => {
    try {
      parser(json);
      return true;
    } catch (error) {}
  }, [json, parser]);
  return (
    <OutlinedFormGroup>
      <Stack space="2">
        <FieldHeading
          label={
            <>
              <Trans id="o1czPW" /* MCP Server Config */ />
              {" *"}
            </>
          }
          hint={
            <>
              <Trans
                id="ECF1fC" /* Must contains exactly one server configuration. */
              />{" "}
              <Trans id="TJCWpw" /* Available variables */ />
              {":"}{" "}
              {variables.length
                ? variables.map((variable) => (
                    <code
                      className={joinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
                      key={variable}
                    >{`{${variable}}`}</code>
                  ))
                : _({
                    id: "DzGwzA" /* (No variables) */,
                  })}
            </>
          }
        />
        <TextLinkButton
          data-element-id="plugins-mcp-config-example-button"
          type="button"
          onClick={() => {
            if (
              json !== MCP_CONFIG_EXAMPLE &&
              (!json.length ||
                window.confirm(
                  _({
                    id: "d_sOEJ" /* Are you sure you want to fill the example configuration? Your current changes will be lost... */,
                  }),
                ))
            ) {
              setJson(MCP_CONFIG_EXAMPLE);
            }
          }}
          className="flex items-end ms-auto"
          disabled={disabled}
        >
          <Trans id="YWycwF" /* Fill example configuration */ />
        </TextLinkButton>
        <div>
          <StyledTextarea
            data-element-id="plugins-mcp-config-textarea"
            disabled={disabled}
            placeholder={MCP_CONFIG_EXAMPLE}
            className="font-mono h-72"
            autoComplete="off"
            value={json}
            onChange={(event) => setJson(event.target.value)}
            rows={5}
          />
          <ParserOverridingErrorMessageView json={json} parser={parser} />
        </div>
      </Stack>
      {stableStringify(tryParseJsonResult) !==
      stableStringify(details?.serverConfig || "") ? (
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
              handleParser
                ? ""
                : _({
                    id: "JuQIKl" /* Invalid MCP server config */,
                  })
            }
            disabled={disabled || !handleParser}
            text="sm"
          >
            <CheckIcon className="w-4 h-4" />
            <span>
              <Trans id="tfDRzk" /* Save */ />
            </span>
          </ThemedButton>
          <ThemedButton
            data-element-id="plugins-mcp-config-discard-button"
            theme="light-slate"
            onClick={() => {
              setJson(
                details?.serverConfig
                  ? JSON.stringify(details?.serverConfig, null, 2)
                  : "",
              );
            }}
            disabled={disabled}
            text="sm"
          >
            <CloseIcon className="w-4 h-4" />
            <span>
              <Trans id="3EbjfR" /* Discard changes */ />
            </span>
          </ThemedButton>
        </WrappingRow>
      ) : null}
    </OutlinedFormGroup>
  );
}
