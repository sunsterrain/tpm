import { Text } from "../../shared/ui/Text.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { MCP_CONFIG_EXAMPLE } from "./pluginsHelpers.ts";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { tryParseJson } from "../../shared/utils/data.ts";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useMemo, useState } from "react";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.tsx";
import stableStringify from "fast-json-stable-stringify";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";
import { OutlinedFormGroup } from "./ui/OutlinedFormGroup.tsx";

interface McpServerConfigFieldProps {
  details?: Record<string, any> | null;
  setDetails: (value: { serverConfig: any; id: string }) => void;
  variables: any[];
  disabled: boolean;
}

export function McpServerConfigField({
  details = {},
  setDetails,
  variables,
  disabled,
}: McpServerConfigFieldProps) {
  const { _ } = useLingui();
  const [json, setJson] = useState(
    details?.serverConfig ? JSON.stringify(details.serverConfig, null, 2) : "",
  );
  const parser = useCallback(
    (json: string) => {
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
  const parsedJson = tryParseJson(json);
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
              <Trans id="ECF1fC" /* Must contains exactly one server configuration. */ />{" "}
              <Trans id="TJCWpw" /* Available variables */ />
              {":"}{" "}
              {variables.length
                ? variables.map((variable) => (
                    <Text
                      as="code"
                      look="inlineCode"
                      mx="0.5"
                      key={variable}
                    >{`{${variable}}`}</Text>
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
          layout="plainRow"
          align="end"
          ms="auto"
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
      {stableStringify(parsedJson) !== stableStringify(details?.serverConfig || "") ? (
        <WrappingRow align="center" gap="2">
          <ThemedButton
            icon={<CheckIcon size="4" />}
            data-element-id="plugins-mcp-config-save-button"
            onClick={() => {
              setDetails({
                serverConfig: parsedJson,
                id: Object.keys(parsedJson.mcpServers)[0],
              });
            }}
            type="submit"
            {...tooltip(
              handleParser
                ? ""
                : _({
                    id: "JuQIKl" /* Invalid MCP server config */,
                  }),
            )}
            disabled={disabled || !handleParser}
            text="sm"
          >
            <Trans id="tfDRzk" /* Save */ />
          </ThemedButton>
          <ThemedButton
            icon={<CloseIcon size="4" />}
            data-element-id="plugins-mcp-config-discard-button"
            theme="light-slate"
            onClick={() => {
              setJson(details?.serverConfig ? JSON.stringify(details?.serverConfig, null, 2) : "");
            }}
            disabled={disabled}
            text="sm"
          >
            <Trans id="3EbjfR" /* Discard changes */ />
          </ThemedButton>
        </WrappingRow>
      ) : null}
    </OutlinedFormGroup>
  );
}
