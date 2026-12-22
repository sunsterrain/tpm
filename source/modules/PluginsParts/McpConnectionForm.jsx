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
import * as React from "react";
import "react/jsx-runtime";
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
  let { _: _10 } = useLingui(),
    isMissing = !!connection,
    [value, setValue] = React.useState(""),
    [value2, setValue2] = React.useState(""),
    [value3, setValue3] = React.useState(""),
    [src, setSrc] = React.useState(""),
    [flag, setFlag] = React.useState(false),
    [enabled, setEnabled] = React.useState(false),
    [enabled2, setEnabled2] = React.useState(false),
    [items, setItems] = React.useState([
      {
        id: uuidv4(),
        key: "",
        value: "",
      },
    ]),
    [value4, setValue4] = React.useState(""),
    [value5, setValue5] = React.useState(""),
    [locked, setLocked] = React.useState(false),
    [text, setText] = React.useState("");
  React.useEffect(() => {
    if (connection) {
      setValue(connection.url || "");
      setValue2(connection.name || "");
      setValue3(connection.description || "");
      setSrc(connection.iconURL || "");
      let entries = Object.entries(connection.userHeaders || {});
      if (entries.length > 0) {
        setItems(
          entries.map(([value6, value7]) => ({
            id: value6,
            key: value6,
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
      let userOauthClient = connection.userOauthClient || {};
      if (userOauthClient.clientID || userOauthClient.clientSecret) {
        setValue4(userOauthClient.clientID || "");
        setValue5(userOauthClient.clientSecret || "");
        setEnabled2(true);
        setFlag(true);
      }
    }
  }, [connection]);
  let callback = (value6, value7, value8) => {
      let items2 = [...items];
      items2[value6][value7] = value8;
      setItems(items2);
    },
    handleSubmit = async (event) => {
      let options;
      event.preventDefault();
      setText("");
      if (!value.trim())
        return void setText(
          _10({
            id: "HtrFfw",
          }),
        );
      try {
        new URL(value);
      } catch (error) {
        setText(
          _10({
            id: "dQP_IT",
          }),
        );
        return;
      }
      let options2 =
          enabled2 && (value4.trim() || value5.trim())
            ? {
                clientID: value4.trim() || undefined,
                clientSecret: value5.trim() || undefined,
              }
            : undefined,
        options3 = {
          url: value.trim(),
          userHeaders:
            ((options = {}),
            items.forEach((item) => {
              item.key.trim() && (options[item.key.trim()] = item.value.trim());
            }),
            options),
          userOauthClient: options2,
          name: value2.trim() || value.trim() || undefined,
          description: value3.trim() || undefined,
          iconURL: src || undefined,
        };
      isMissing && connection?.id && (options3.id = connection.id);
      if (onSubmit) {
        setLocked(true);
        try {
          await onSubmit(options3);
        } catch (error) {
          setText(
            error.message ||
              _10({
                id: "ub2JFW",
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
              id: "d_pX-f",
            })
          : _10({
              id: "V57Qz9",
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
                  id: "pt2SOV",
                })}
                className="w-14 h-14 rounded-lg object-cover border border-slate-900/20 dark:border-white/20"
              />
            ) : (
              <div className="p-4 text-sm text-slate-600 dark:text-slate-400 border border-slate-900/20 dark:border-white/20 rounded-lg border-dashed">
                <Trans id="wwu18a" />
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
                <Trans id="t_YqKh" />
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
            <Trans id="9rG25a" />
            {" *"}
          </FieldLabel>
          <Field
            data-element-id="mcp-new-url-input"
            dir="ltr"
            id="mcp-url"
            type="url"
            value={value}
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
            <Trans id="JEoqaL" />
          </FieldLabel>
          <Field
            data-element-id="mcp-new-name-input"
            id="mcp-name"
            type="text"
            value={value2}
            onChange={(event) => setValue2(event.target.value)}
            placeholder={_10({
              id: "JEoqaL",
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
            <Trans id="m1x-M6" />
          </FieldLabel>
          <TextAreaField
            data-element-id="mcp-new-description-textarea"
            id="mcp-description"
            value={value3}
            onChange={(event) => setValue3(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                let element = event.target.closest("form");
                element && element.requestSubmit();
              }
            }}
            placeholder={_10({
              id: "wDLneH",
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
            onClick={() => setFlag(!flag)}
            layout="row"
            gap="2"
            scale="sm"
            className="focus:outline-none"
          >
            {flag ? (
              <ChevronDownIcon className="w-3 h-3" />
            ) : (
              <ChevronRightIcon className="w-3 h-3" />
            )}
            <span>
              <Trans id="x4BdSX" />
            </span>
          </Button>
          {flag && (
            <Stack mt="3" space="6" className="ps-7">
              <Stack space="3">
                <ConfigurableToggleSwitch
                  data-element-id="mcp-new-headers-toggle"
                  enabled={enabled}
                  setEnabled={setEnabled}
                  label={_10({
                    id: "rH18EA",
                  })}
                  description={_10({
                    id: "OxTGZu",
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
                            callback(index, "key", event.target.value)
                          }
                          placeholder={_10({
                            id: "HUk3sK",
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
                          onChange={(event) => callback(index, "value", event)}
                          placeholder={_10({
                            id: "odaos8",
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
                            <Trans id="t_YqKh" />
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
                      <Trans id="zB4Ej1" />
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
                    id: "UBjp3P",
                  })}
                  description={_10({
                    id: "kSDYjO",
                  })}
                  locked={locked}
                  labelOrder="last"
                />
                {enabled2 && (
                  <Stack space="3">
                    {callbackURL ? (
                      <>
                        <Paragraph scale="sm" tone="body">
                          <Trans id="QXR8CD" />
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
                        <Trans id="FHJMtd" />
                      </FieldLabel>
                      <Field
                        data-element-id="mcp-new-oauth-client-id-input"
                        id="oauth-client-id"
                        type="text"
                        value={value4}
                        onChange={(event) => setValue4(event.target.value)}
                        placeholder={_10({
                          id: "b9Y4up",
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
                        <Trans id="EAEmSC" />
                      </FieldLabel>
                      <SecretInput
                        data-element-id="mcp-new-oauth-client-secret-input"
                        id="oauth-client-secret"
                        value={value5}
                        onChange={setValue5}
                        placeholder={_10({
                          id: "Bdj4LI",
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
            <Trans id="dEgA5A" />
          </ThemedButton>
          <ThemedButton
            data-element-id="mcp-new-submit-button"
            type="submit"
            disabled={locked}
            theme="blue"
          >
            {locked ? (
              isMissing ? (
                <Trans id="RXbEvi" />
              ) : (
                <Trans id="HM56Bx" />
              )
            ) : isMissing ? (
              <Trans id="O42pv9" />
            ) : (
              <Trans id="O7sXbf" />
            )}
          </ThemedButton>
        </Row>
      </Stack>
    </Stack>
  );
}
