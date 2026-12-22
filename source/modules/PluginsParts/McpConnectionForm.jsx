import { ThemedButton } from "../ui/ThemedButton.jsx";
import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Plugins.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Field } from "../components/ui/Field.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
export function McpConnectionForm({
  onClose,
  onSubmit,
  connection,
  callbackURL,
}) {
  const { _: _10 } = useLingui();
  const isMissing = !!connection;
  const [url, setValue] = useState("");
  const [connectionName, setValue2] = useState("");
  const [connectionDescription, setValue3] = useState("");
  const [src, setSrc] = useState("");
  const [showChevronDownIcon, setFlag] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [enabled2, setEnabled2] = useState(false);
  const [items, setItems] = useState([
    {
      id: uuidv4(),
      key: "",
      value: "",
    },
  ]);
  const [clientID, setValue4] = useState("");
  const [clientSecret, setValue5] = useState("");
  const [locked, setLocked] = useState(false);
  const [text, setText] = useState("");
  useEffect(() => {
    if (connection) {
      setValue(connection.url || "");
      setValue2(connection.name || "");
      setValue3(connection.description || "");
      setSrc(connection.iconURL || "");
      const entries = Object.entries(connection.userHeaders || {});
      if (entries.length > 0) {
        setItems(
          entries.map(([key, value7]) => ({
            id: key,
            key,
            value: value7,
          })),
        );
        setEnabled(true);
        setFlag(true);
      } else
        setItems([
          {
            id: uuidv4(),
            key: "",
            value: "",
          },
        ]);
      const userOauthClient = connection.userOauthClient || {};
      if (userOauthClient.clientID || userOauthClient.clientSecret) {
        setValue4(userOauthClient.clientID || "");
        setValue5(userOauthClient.clientSecret || "");
        setEnabled2(true);
        setFlag(true);
      }
    }
  }, [connection]);
  const updateItems = (index, value7, inputValue) => {
    const items2 = [...items];
    items2[index][value7] = inputValue;
    setItems(items2);
  };
  const handleSubmit = async (event) => {
    let options;
    event.preventDefault();
    setText("");
    if (!url.trim()) {
      setText(
        _10({
          id: "HtrFfw" /* URL is required */,
        }),
      );
      return;
    }
    try {
      new URL(url);
    } catch (error) {
      setText(
        _10({
          id: "dQP_IT" /* Invalid URL format */,
        }),
      );
      return;
    }
    const userOauthClient =
      enabled2 && (clientID.trim() || clientSecret.trim())
        ? {
            clientID: clientID.trim() || undefined,
            clientSecret: clientSecret.trim() || undefined,
          }
        : undefined;
    const options3 = {
      url: url.trim(),
      userHeaders:
        ((options = {}),
        items.forEach((item) => {
          if (item.key.trim()) {
            options[item.key.trim()] = item.value.trim();
          }
        }),
        options),
      userOauthClient,
      name: connectionName.trim() || url.trim() || undefined,
      description: connectionDescription.trim() || undefined,
      iconURL: src || undefined,
    };
    if (isMissing && connection?.id) {
      options3.id = connection.id;
    }
    if (onSubmit) {
      setLocked(true);
      try {
        await onSubmit(options3);
      } catch (error) {
        setText(
          error.message ||
            _10({
              id: "ub2JFW" /* Failed to submit connection */,
            }),
        );
      } finally {
        setLocked(false);
      }
    }
  };
  return (
    <Stack space="4" fullWidth className="max-w-xl" mx="auto">
      <Heading
        level={3}
        scale="lg"
        weight="semibold"
        className="text-gray-900 dark:text-gray-100"
        mb="4"
      >
        {isMissing
          ? _10({
              id: "d_pX-f" /* Edit MCP Connection */,
            })
          : _10({
              id: "V57Qz9" /* Add Custom MCP Server URL */,
            })}
      </Heading>
      {text ? (
        <p className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">
          {text}
        </p>
      ) : null}
      <Stack
        as="form"
        data-element-id="mcp-new-connection-form"
        onSubmit={handleSubmit}
        space="4"
      >
        <Row className="flex-row" gap="2">
          <Row gap="4">
            {src ? (
              <img
                src={src}
                alt={_10({
                  id: "pt2SOV" /* Connection icon */,
                })}
                className="w-14 h-14 rounded-lg object-cover border border-slate-900/20 dark:border-white/20"
              />
            ) : (
              <div className="p-4 text-sm text-slate-600 dark:text-slate-400 border border-slate-900/20 dark:border-white/20 rounded-lg border-dashed">
                <Trans id="wwu18a" /* Icon */ />
              </div>
            )}
            <ImageUploader
              onUploaded={(event) => setSrc(event)}
              onLoadingStateChanged={(event) => {}}
            />
            {src && (
              <button
                data-element-id="mcp-new-icon-remove-button"
                type="button"
                onClick={() => setSrc("")}
                className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 focus:outline-none"
                disabled={locked}
              >
                <Trans id="t_YqKh" /* Remove */ />
              </button>
            )}
          </Row>
        </Row>
        <div>
          <FieldLabel
            htmlFor="mcp-url"
            layout="block"
            scale="sm"
            weight="medium"
            className="mb-1"
          >
            <Trans id="9rG25a" /* Server URL */ />
            {" *"}
          </FieldLabel>
          <Field
            data-element-id="mcp-new-url-input"
            dir="ltr"
            id="mcp-url"
            type="url"
            value={url}
            onChange={(event) => setValue(event.target.value)}
            placeholder="https://example.com/mcp"
            variant="inset"
            scale="tall"
            rounded="lg"
            layout="plain"
            required={true}
            disabled={locked}
          />
        </div>
        <div>
          <FieldLabel
            htmlFor="mcp-name"
            layout="block"
            scale="sm"
            weight="medium"
            className="mb-1"
          >
            <Trans id="JEoqaL" /* Connection name */ />
          </FieldLabel>
          <Field
            data-element-id="mcp-new-name-input"
            id="mcp-name"
            type="text"
            value={connectionName}
            onChange={(event) => setValue2(event.target.value)}
            placeholder={_10({
              id: "JEoqaL" /* Connection name */,
            })}
            variant="inset"
            scale="tall"
            rounded="lg"
            layout="plain"
            disabled={locked}
          />
        </div>
        <div>
          <FieldLabel
            htmlFor="mcp-description"
            layout="block"
            scale="sm"
            weight="medium"
            className="mb-1"
          >
            <Trans id="m1x-M6" /* Description (Markdown supported) */ />
          </FieldLabel>
          <TextAreaField
            data-element-id="mcp-new-description-textarea"
            id="mcp-description"
            value={connectionDescription}
            onChange={(event) => setValue3(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                const element = event.target.closest("form");
                if (element) {
                  element.requestSubmit();
                }
              }
            }}
            placeholder={_10({
              id: "wDLneH" /* Enter a detailed description for this MCP connection... */,
            })}
            rows={4}
            variant="inset"
            scale="tall"
            rounded="lg"
            layout="plain"
            className="resize-y"
            disabled={locked}
          />
        </div>
        <div>
          <Button
            data-element-id="mcp-new-advanced-toggle-button"
            type="button"
            onClick={() => setFlag(!showChevronDownIcon)}
            layout="row"
            gap="2"
            scale="sm"
            className="focus:outline-none"
          >
            {showChevronDownIcon ? (
              <ChevronDownIcon className="w-3 h-3" />
            ) : (
              <ChevronRightIcon className="w-3 h-3" />
            )}
            <span>
              <Trans id="x4BdSX" /* Advanced options */ />
            </span>
          </Button>
          {showChevronDownIcon && (
            <Stack mt="3" space="6" className="ps-7">
              <Stack space="3">
                <ConfigurableToggleSwitch
                  data-element-id="mcp-new-headers-toggle"
                  enabled={enabled}
                  setEnabled={setEnabled}
                  label={_10({
                    id: "rH18EA" /* Custom HTTP headers */,
                  })}
                  description={_10({
                    id: "OxTGZu" /* Add custom HTTP headers to send with requests to the MCP server. */,
                  })}
                  locked={locked}
                  labelOrder="last"
                />
                {enabled && (
                  <Stack space="2">
                    {items.map((item, index) => (
                      <Column
                        data-element-id="mcp-new-header-item"
                        data-element-key={item.id}
                        responsiveRow
                        gap="2"
                        className="sm:items-center"
                        key={item.id}
                      >
                        <Field
                          data-element-id="mcp-new-header-name-input"
                          type="text"
                          value={item.key}
                          onChange={(event) =>
                            updateItems(index, "key", event.target.value)
                          }
                          placeholder={_10({
                            id: "HUk3sK" /* Header name */,
                          })}
                          variant="inset"
                          scale="tall"
                          rounded="lg"
                          layout="plain"
                          disabled={locked}
                        />
                        <SecretInput
                          data-element-id="mcp-new-header-value-input"
                          type="text"
                          value={item.value}
                          onChange={(event) =>
                            updateItems(index, "value", event)
                          }
                          placeholder={_10({
                            id: "odaos8" /* Header value */,
                          })}
                          className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
                          disabled={locked}
                        />
                        {items.length > 1 && (
                          <button
                            data-element-id="mcp-new-header-remove-button"
                            type="button"
                            onClick={() => {
                              setItems(
                                items.filter(
                                  (item2, index2) => index2 !== index,
                                ),
                              );
                            }}
                            className="self-start sm:self-auto px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 focus:outline-none"
                            disabled={locked}
                          >
                            <Trans id="t_YqKh" /* Remove */ />
                          </button>
                        )}
                      </Column>
                    ))}
                    <LinkButton
                      data-element-id="mcp-new-header-add-button"
                      type="button"
                      onClick={() => {
                        setItems([
                          ...items,
                          {
                            id: uuidv4(),
                            key: "",
                            value: "",
                          },
                        ]);
                      }}
                      variant="linkHover"
                      scale="sm"
                      className="dark:hover:text-blue-300 focus:outline-none"
                      disabled={locked}
                    >
                      <Trans id="zB4Ej1" /* + Add header */ />
                    </LinkButton>
                  </Stack>
                )}
              </Stack>
              <Stack space="3">
                <ConfigurableToggleSwitch
                  data-element-id="mcp-new-oauth-toggle"
                  enabled={enabled2}
                  setEnabled={setEnabled2}
                  label={_10({
                    id: "UBjp3P" /* OAuth Client */,
                  })}
                  description={_10({
                    id: "kSDYjO" /* Some MCP connections require OAuth client credentials to connect. */,
                  })}
                  locked={locked}
                  labelOrder="last"
                />
                {enabled2 && (
                  <Stack space="3">
                    {callbackURL ? (
                      <>
                        <Paragraph scale="sm" tone="body">
                          <Trans
                            id="QXR8CD" /* To use a custom oauth client, enter your oauth client id/secret here. Here is your workspa... */
                          />
                        </Paragraph>
                        <Row gap="2">
                          <Text
                            scale="xs"
                            rounded="md"
                            px="3"
                            py="2"
                            grow
                            className="font-mono bg-gray-100 dark:bg-gray-700 dark:text-gray-200 break-all"
                          >
                            {callbackURL}
                          </Text>
                          <CopyContentButton content={callbackURL} />
                        </Row>
                      </>
                    ) : null}
                    <div>
                      <FieldLabel
                        htmlFor="oauth-client-id"
                        layout="block"
                        scale="sm"
                        weight="medium"
                        className="mb-1"
                      >
                        <Trans id="FHJMtd" /* OAuth Client ID */ />
                      </FieldLabel>
                      <Field
                        data-element-id="mcp-new-oauth-client-id-input"
                        id="oauth-client-id"
                        type="text"
                        value={clientID}
                        onChange={(event) => setValue4(event.target.value)}
                        placeholder={_10({
                          id: "b9Y4up" /* Client ID */,
                        })}
                        variant="inset"
                        scale="tall"
                        rounded="lg"
                        layout="plain"
                        disabled={locked}
                        data-1p-ignore={true}
                        data-lpignore="true"
                        autoComplete="new-password"
                      />
                    </div>
                    <div>
                      <FieldLabel
                        htmlFor="oauth-client-secret"
                        layout="block"
                        scale="sm"
                        weight="medium"
                        className="mb-1"
                      >
                        <Trans id="EAEmSC" /* OAuth Client Secret */ />
                      </FieldLabel>
                      <SecretInput
                        data-element-id="mcp-new-oauth-client-secret-input"
                        id="oauth-client-secret"
                        value={clientSecret}
                        onChange={setValue5}
                        placeholder={_10({
                          id: "Bdj4LI" /* Client Secret */,
                        })}
                        className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
                        disabled={locked}
                      />
                    </div>
                  </Stack>
                )}
              </Stack>
            </Stack>
          )}
        </div>
        <Row justify="end" gap="3" pt="4" align="none">
          <ThemedButton
            data-element-id="mcp-new-cancel-button"
            type="button"
            onClick={onClose}
            disabled={locked}
            theme="transparent"
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
          <ThemedButton
            data-element-id="mcp-new-submit-button"
            type="submit"
            disabled={locked}
            theme="blue"
          >
            {locked ? (
              isMissing ? (
                <Trans id="RXbEvi" /* Updating... */ />
              ) : (
                <Trans id="HM56Bx" /* Creating... */ />
              )
            ) : isMissing ? (
              <Trans id="O42pv9" /* Update connection */ />
            ) : (
              <Trans id="O7sXbf" /* Create connection */ />
            )}
          </ThemedButton>
        </Row>
      </Stack>
    </Stack>
  );
}
