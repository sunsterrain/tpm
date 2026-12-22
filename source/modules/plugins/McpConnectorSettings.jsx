import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { GrayCaption } from "../components/common/GrayCaption.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Field } from "../components/ui/Field.jsx";
import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { Button } from "../components/ui/Button.jsx";
function McpConnectorSettings({ type }) {
  return (
    <div className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white">
      {type === "mcp" || type === "mcp_http" ? (
        <HammerIcon className="w-4 h-4" />
      ) : type === "javascript" ? (
        <CodeFileIcon className="w-4 h-4" />
      ) : type === "http" ? (
        <GlobeIcon className="w-4 h-4" />
      ) : (
        <Text
          className="text-[10px]"
          weight="semibold"
          extraClassName="bg-blue-100 text-blue-800"
          px="1.5"
          py="0.5"
          rounded="full"
        >
          {type?.substring(0, 2).toUpperCase() || "?"}
        </Text>
      )}
    </div>
  );
}
function McpConnectorCredentialsForm({
  credentials = {},
  setCredentials,
  disabled,
  connectionTestFunction,
}) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [value, setValue] = React.useState(credentials?.connectorURL || ""),
    [value2, setValue2] = React.useState(credentials?.connectorAuthToken || ""),
    [state, setState] = React.useState(!connectionTestFunction),
    handleClick = async () => {
      setFlag(true);
      setText("");
      try {
        await connectionTestFunction?.({
          url: value,
          authToken: value2,
        });
        setState(true);
      } catch (error) {
        console.error("Error testing connection:", error);
        let { message } = error;
        setText(
          _({
            id: "WeMceQ",
            values: {
              message,
            },
          }),
        );
        setState(false);
      } finally {
        setFlag(false);
      }
    },
    callback = () =>
      value !== (credentials?.connectorURL || "") ||
      value2 !== (credentials?.connectorAuthToken || "");
  return (
    <Stack space="2">
      <Stack space="1">
        <Stack weight="medium">
          <Trans id="FDKbTp" />
        </Stack>
        <GrayCaption>
          <Trans
            id="syvk9G"
            components={{
              0: (
                <TextLink
                  data-element-id="plugins-mcp-connector-learn-more-link"
                  variant="link"
                  weight="semibold"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                />
              ),
            }}
          />
        </GrayCaption>
      </Stack>
      <div
        className={joinClassNames(
          "text-sm space-y-4 p-4 rounded-lg border border-gray-300 dark:border-gray-500 bg-white dark:bg-zinc-800 shadow-md",
          callback() ? "outline outline-2 outline-orange-500" : "",
        )}
      >
        <Stack fullWidth>
          <FieldLabel weight="semibold">
            <Trans id="drkIWs" />*
          </FieldLabel>
          <Stack fullWidth my="1">
            <Field
              data-element-id="plugins-mcp-connector-url-input"
              disabled={disabled || flag}
              type="text"
              placeholder={_({
                id: "SAMK08",
              })}
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              className="dark:border-gray-500 dark:focus:border-blue-500"
              autoComplete="off"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
          </Stack>
        </Stack>
        <Stack fullWidth>
          <FieldLabel weight="semibold">
            <Trans id="qk_EkE" />*
          </FieldLabel>
          <Stack fullWidth my="1">
            <SecretInput
              data-element-id="plugins-mcp-connector-token-input"
              disabled={disabled || flag}
              placeholder={_({
                id: "WIY4Wi",
              })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
              value={value2}
              onChange={setValue2}
            />
          </Stack>
        </Stack>
        {connectionTestFunction && state ? (
          <GreenSmallBlock>
            <Trans id="_8WJU7" />
          </GreenSmallBlock>
        ) : null}
        {text ? (
          <div className="text-red-500 text-sm line-clamp-3">{text}</div>
        ) : null}
        {callback() ? (
          <Stack layout="row" align="center" justify="between" gap="2" my="4">
            <Stack layout="row" align="center" justify="start" gap="2">
              {connectionTestFunction ? (
                <Button
                  data-element-id="plugins-mcp-connector-test-button"
                  onClick={handleClick}
                  type="submit"
                  data-tooltip-id="global"
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="2"
                  focusRing
                  scale="sm"
                  padding="compact"
                  disabled={disabled || flag}
                >
                  {flag ? <LoadingSpinner /> : null}
                  <span>
                    <Trans id="s7uMvM" />
                  </span>
                </Button>
              ) : null}
              <Button
                data-element-id="plugins-mcp-connector-save-button"
                onClick={() => {
                  setCredentials({
                    connectorURL: value,
                    connectorAuthToken: value2,
                  });
                  setState(!connectionTestFunction);
                }}
                type="submit"
                variant="success"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="sm"
                padding="compact"
                disabled={disabled || !state || flag}
              >
                <span>
                  <Trans id="tfDRzk" />
                </span>
              </Button>
            </Stack>
            <Button
              data-element-id="plugins-mcp-connector-discard-button"
              onClick={() => {
                setState(!connectionTestFunction);
                setValue(credentials?.connectorURL || "");
                setValue2(credentials?.connectorAuthToken || "");
              }}
              type="submit"
              variant="danger"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="sm"
              padding="compact"
              disabled={disabled || flag}
            >
              <span>
                <Trans id="9C6X7Q" />
              </span>
            </Button>
          </Stack>
        ) : null}
      </div>
    </Stack>
  );
}
export { McpConnectorSettings };
export { McpConnectorCredentialsForm };
