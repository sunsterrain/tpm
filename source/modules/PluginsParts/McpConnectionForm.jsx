import { ThemedButton } from "../ui/ThemedButton.jsx";
import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Plugins.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { McpNewConnectionForm } from "../components/forms/McpNewConnectionForm.jsx";
import { McpNewIconRemoveButton } from "../components/buttons/McpNewIconRemoveButton.jsx";
import { BlockFieldLabel } from "../components/forms/Labels.jsx";
import { FilledTextInput } from "../components/forms/Inputs.jsx";
import { McpNewDescriptionTextarea } from "../components/forms/McpNewDescriptionTextarea.jsx";
import { McpNewAdvancedToggleButton } from "../components/buttons/McpNewAdvancedToggleButton.jsx";
import { Stack2, Stack3 } from "../components/layout/Stack.jsx";
import { McpNewHeaderItem } from "../components/layout/McpNewHeaderItem.jsx";
import { McpNewHeaderRemoveButton } from "../components/buttons/McpNewHeaderRemoveButton.jsx";
import { McpNewHeaderAddButton } from "../components/buttons/McpNewHeaderAddButton.jsx";
import { Row2 } from "../components/layout/Row.jsx";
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
                clientID: value4.trim() || void 0,
                clientSecret: value5.trim() || void 0,
              }
            : void 0,
        options3 = {
          url: value.trim(),
          userHeaders:
            ((options = {}),
            items.forEach((item) => {
              item.key.trim() && (options[item.key.trim()] = item.value.trim());
            }),
            options),
          userOauthClient: options2,
          name: value2.trim() || value.trim() || void 0,
          description: value3.trim() || void 0,
          iconURL: src || void 0,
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
    <div className="space-y-4 w-full max-w-xl mx-auto">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        {isMissing
          ? _10({
              id: "d_pX-f",
            })
          : _10({
              id: "V57Qz9",
            })}
      </h3>
      {text ? (
        <p className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">
          {text}
        </p>
      ) : null}
      <McpNewConnectionForm onSubmit={handleSubmit}>
        <div className="flex flex-row gap-2 items-center">
          <div className="flex items-center gap-4">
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
              <McpNewIconRemoveButton
                type="button"
                onClick={() => setSrc("")}
                disabled={locked}
              >
                <Trans id="t_YqKh" />
              </McpNewIconRemoveButton>
            )}
          </div>
        </div>
        <div>
          <BlockFieldLabel htmlFor="mcp-url">
            <Trans id="9rG25a" />
            {" *"}
          </BlockFieldLabel>
          <FilledTextInput
            data-element-id="mcp-new-url-input"
            dir="ltr"
            id="mcp-url"
            type="url"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="https://example.com/mcp"
            required={true}
            disabled={locked}
          />
        </div>
        <div>
          <BlockFieldLabel htmlFor="mcp-name">
            <Trans id="JEoqaL" />
          </BlockFieldLabel>
          <FilledTextInput
            data-element-id="mcp-new-name-input"
            id="mcp-name"
            type="text"
            value={value2}
            onChange={(event) => setValue2(event.target.value)}
            placeholder={_10({
              id: "JEoqaL",
            })}
            disabled={locked}
          />
        </div>
        <div>
          <BlockFieldLabel htmlFor="mcp-description">
            <Trans id="m1x-M6" />
          </BlockFieldLabel>
          <McpNewDescriptionTextarea
            id="mcp-description"
            value={value3}
            onChange={(event) => setValue3(event.target.value)}
            onKeyDown={(event) => {
              if ("Enter" === event.key && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                let element = event.target.closest("form");
                element && element.requestSubmit();
              }
            }}
            placeholder={_10({
              id: "wDLneH",
            })}
            rows={4}
            disabled={locked}
          />
        </div>
        <div>
          <McpNewAdvancedToggleButton
            type="button"
            onClick={() => setFlag(!flag)}
          >
            {flag ? (
              <ChevronDownIcon className="w-3 h-3" />
            ) : (
              <ChevronRightIcon className="w-3 h-3" />
            )}
            <span>
              <Trans id="x4BdSX" />
            </span>
          </McpNewAdvancedToggleButton>
          {flag && (
            <div className="mt-3 space-y-6 ps-7">
              <Stack3>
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
                  <Stack2>
                    {items.map((item, index) => (
                      <McpNewHeaderItem
                        data-element-key={item.id}
                        key={item.id}
                      >
                        <FilledTextInput
                          data-element-id="mcp-new-header-name-input"
                          type="text"
                          value={item.key}
                          onChange={(event) =>
                            callback(index, "key", event.target.value)
                          }
                          placeholder={_10({
                            id: "HUk3sK",
                          })}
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
                          <McpNewHeaderRemoveButton
                            type="button"
                            onClick={() => {
                              setItems(
                                items.filter(
                                  (item2, index2) => index2 !== index,
                                ),
                              );
                            }}
                            disabled={locked}
                          >
                            <Trans id="t_YqKh" />
                          </McpNewHeaderRemoveButton>
                        )}
                      </McpNewHeaderItem>
                    ))}
                    <McpNewHeaderAddButton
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
                      disabled={locked}
                    >
                      <Trans id="zB4Ej1" />
                    </McpNewHeaderAddButton>
                  </Stack2>
                )}
              </Stack3>
              <Stack3>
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
                  <Stack3>
                    {callbackURL ? (
                      <ReactJsxRuntime.Fragment>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          <Trans id="QXR8CD" />
                        </p>
                        <Row2>
                          <span className="font-mono text-xs bg-gray-100 dark:bg-gray-700 dark:text-gray-200 px-3 py-2 rounded-md break-all flex-1">
                            {callbackURL}
                          </span>
                          <CopyContentButton content={callbackURL} />
                        </Row2>
                      </ReactJsxRuntime.Fragment>
                    ) : null}
                    <div>
                      <BlockFieldLabel htmlFor="oauth-client-id">
                        <Trans id="FHJMtd" />
                      </BlockFieldLabel>
                      <FilledTextInput
                        data-element-id="mcp-new-oauth-client-id-input"
                        id="oauth-client-id"
                        type="text"
                        value={value4}
                        onChange={(event) => setValue4(event.target.value)}
                        placeholder={_10({
                          id: "b9Y4up",
                        })}
                        disabled={locked}
                        data-1p-ignore={true}
                        data-lpignore="true"
                        autoComplete="new-password"
                      />
                    </div>
                    <div>
                      <BlockFieldLabel htmlFor="oauth-client-secret">
                        <Trans id="EAEmSC" />
                      </BlockFieldLabel>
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
                  </Stack3>
                )}
              </Stack3>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3 pt-4">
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
        </div>
      </McpNewConnectionForm>
    </div>
  );
}
